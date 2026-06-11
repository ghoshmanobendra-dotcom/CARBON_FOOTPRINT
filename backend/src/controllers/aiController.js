import Anthropic from '@anthropic-ai/sdk';
import Calculation from '../models/Calculation.js';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

function extractData(data) {
  return {
    total:         data.totalCO2Tons ?? data.total ?? 0,
    transportCO2:  data.transport?.transportCO2  ?? data.transportCO2  ?? 0,
    homeCO2:       data.home?.homeCO2            ?? data.homeCO2       ?? 0,
    foodCO2:       data.food?.foodCO2            ?? data.foodCO2       ?? 0,
    commuteMode:   data.transport?.commuteMode   ?? 'unknown',
    dailyMiles:    data.transport?.dailyCommuteMiles    ?? 0,
    shortFlights:  data.transport?.shortFlightsPerYear  ?? 0,
    electricityKwh: data.home?.electricityKwhPerMonth   ?? 0,
    dietType:      data.food?.dietType           ?? 'omnivore',
    beefMeals:     data.food?.beefMealsPerWeek   ?? 0,
  };
}

function buildPrompt(d) {
  return `You are EcoTrace AI. Analyse this carbon footprint and give personalised advice.

USER DATA:
- Total: ${d.total} tons CO2/year
- Transport: ${d.transportCO2} tons (${d.commuteMode}, ${d.dailyMiles} miles/day, ${d.shortFlights} short flights/year)
- Home Energy: ${d.homeCO2} tons (${d.electricityKwh} kWh/month)
- Food: ${d.foodCO2} tons (${d.dietType} diet, ${d.beefMeals} beef meals/week)
- India avg: 1.9t | Global avg: 4.7t | Paris target: 2.0t

Respond with ONLY raw JSON — no markdown, no backticks, no text before or after:
{"summary":"string","status":"good|average|high|critical","recommendations":[{"title":"string","category":"transport|home|food|lifestyle","description":"string","difficulty":"easy|medium|hard","savings":"string"}],"motivationalMessage":"string"}

Give exactly 5 recommendations focused on the highest emission category first.`;
}

function parseAdviceJSON(rawText) {
  const clean = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  return JSON.parse(clean);
}

// ── Provider 1: Claude ─────────────────────────────────────────
async function tryClause(prompt) {
  const message = await client.messages.create({
    model: 'claude-3-5-sonnet-20241022',
    max_tokens: 1500,
    messages: [{ role: 'user', content: prompt }],
  });
  return message.content[0].text.trim();
}

// ── Provider 2: Gemini Free Tier ───────────────────────────────
async function tryGemini(prompt) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY not set');

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { maxOutputTokens: 1500, temperature: 0.7 },
      }),
    }
  );
  const json = await res.json();
  if (!res.ok) throw new Error(json.error?.message || 'Gemini request failed');
  const text = json.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Gemini returned empty response');
  return text.trim();
}

// ── Provider 3: Rule-Based (always works) ─────────────────────
function buildRuleBasedAdvice(d) {
  const { total, transportCO2, homeCO2, foodCO2, commuteMode, electricityKwh } = d;
  const status = total <= 2 ? 'good' : total <= 3.5 ? 'average' : total <= 6 ? 'high' : 'critical';

  const categories = [
    { name: 'transport', value: transportCO2 },
    { name: 'home',      value: homeCO2 },
    { name: 'food',      value: foodCO2 },
  ].sort((a, b) => b.value - a.value);

  const top = categories[0].name;

  const pool = {
    transport: [
      { title: 'Switch to public transport', category: 'transport', description: `Your ${commuteMode} commute emits ${transportCO2}t/year. Buses and trains emit up to 70% less CO₂ per passenger-km. Even switching 3 days a week makes a real difference.`, difficulty: 'medium', savings: '0.5–1.2 tons/year' },
      { title: 'Carpool or work from home', category: 'transport', description: 'Sharing rides halves per-trip emissions. One WFH day per week cuts annual commute emissions by ~20%.', difficulty: 'easy', savings: '0.2–0.6 tons/year' },
      { title: 'Offset unavoidable flights', category: 'transport', description: 'For flights you cannot avoid, certified carbon offsets (Gold Standard or VCS) neutralise the climate impact cost-effectively.', difficulty: 'easy', savings: '0.2–0.8 tons/year' },
    ],
    home: [
      { title: 'Switch to LED lighting', category: 'home', description: 'LEDs use 75% less electricity than incandescent bulbs and last 25× longer. A full home switch saves 0.1–0.2 tons CO₂/year.', difficulty: 'easy', savings: '0.1–0.2 tons/year' },
      { title: 'Optimise AC temperature', category: 'home', description: `With ${electricityKwh} kWh/month, cooling is likely significant. Setting AC to 24 °C instead of 20 °C cuts cooling energy by ~25% with minimal comfort loss.`, difficulty: 'easy', savings: '0.1–0.3 tons/year' },
      { title: 'Unplug standby devices', category: 'home', description: 'Devices on standby account for 5–10% of home electricity. Smart power strips eliminate this effortlessly and pay for themselves within months.', difficulty: 'easy', savings: '0.05–0.1 tons/year' },
    ],
    food: [
      { title: 'Reduce beef consumption', category: 'food', description: 'Beef produces 27 kg CO₂ per kg — far more than any other food. Replacing it with chicken, lentils, or tofu even twice a week significantly cuts food emissions.', difficulty: 'medium', savings: '0.3–0.8 tons/year' },
      { title: 'Try Meatless Monday', category: 'food', description: 'One fully plant-based day per week reduces annual food emissions by ~7–10%. Indian cuisine makes this natural with dal, sabzi, and paneer dishes.', difficulty: 'easy', savings: '0.1–0.3 tons/year' },
      { title: 'Reduce food waste', category: 'food', description: '~30% of food produced globally is wasted. Planning meals and using leftovers reduces the emissions embodied in wasted food by a meaningful amount.', difficulty: 'easy', savings: '0.1–0.2 tons/year' },
    ],
    lifestyle: [
      { title: 'Buy less, buy better', category: 'lifestyle', description: 'Consumer goods account for ~10% of the average footprint. Choosing quality items that last beats buying cheap and replacing often.', difficulty: 'medium', savings: '0.1–0.3 tons/year' },
      { title: 'Support reforestation', category: 'lifestyle', description: 'Each mature tree sequesters ~21 kg CO₂/year. Supporting verified reforestation projects offsets hard-to-reduce emissions.', difficulty: 'easy', savings: '0.05–0.2 tons/year' },
    ],
  };

  const recs = [
    ...pool[top].slice(0, 2),
    ...pool[categories[1].name].slice(0, 1),
    ...pool[categories[2].name].slice(0, 1),
    ...pool.lifestyle.slice(0, 1),
  ];

  const vsIndia = Math.abs(((total - 1.9) / 1.9) * 100).toFixed(0);
  const rel = total > 1.9 ? 'above' : 'below';

  return {
    summary: `Your footprint of ${total} tons CO₂/year is ${vsIndia}% ${rel} India's national average. Your biggest impact area is ${top}.`,
    status,
    recommendations: recs,
    motivationalMessage: total <= 2
      ? `Excellent! At ${total}t/year you're already near the Paris target. Keep it up — every action counts. 🌿`
      : `At ${total}t/year there's real room to act — and that's exciting! The 5 steps above could cut your footprint by up to ${(total * 0.3).toFixed(1)} tons this year. You've got this! 🌱`,
  };
}

// ── Main Controller ────────────────────────────────────────────
export const getAdvice = async (req, res, next) => {
  try {
    const { calculationData } = req.body;

    let data = calculationData;
    if (!data && req.user) {
      data = await Calculation.findOne({ userId: req.user._id }).sort({ calculatedAt: -1 });
    }
    if (!data) {
      return res.status(400).json({ status: 'fail', message: 'No calculation data found. Please complete the calculator first.' });
    }

    const d = extractData(data);
    const prompt = buildPrompt(d);
    console.log(`🤖 AI advice — ${d.total}t CO2/year`);

    let advice = null;
    let provider = 'rule-based';

    // 1️⃣ Try Claude
    try {
      const raw = await tryClause(prompt);
      advice = parseAdviceJSON(raw);
      provider = 'claude';
      console.log('✅ Claude succeeded');
    } catch (claudeErr) {
      console.log(`⚠️  Claude failed: ${claudeErr.message} — trying Gemini...`);

      // 2️⃣ Try Gemini
      try {
        const raw = await tryGemini(prompt);
        advice = parseAdviceJSON(raw);
        provider = 'gemini';
        console.log('✅ Gemini succeeded');
      } catch (geminiErr) {
        console.log(`⚠️  Gemini failed: ${geminiErr.message} — using rule-based fallback`);
      }
    }

    // 3️⃣ Rule-based fallback (always works)
    if (!advice) {
      advice = buildRuleBasedAdvice(d);
      provider = 'rule-based';
      console.log('✅ Rule-based fallback used');
    }

    res.status(200).json({ status: 'success', data: { advice, provider } });
  } catch (err) {
    console.error('❌ AI Controller error:', err.message);
    next(err);
  }
};
