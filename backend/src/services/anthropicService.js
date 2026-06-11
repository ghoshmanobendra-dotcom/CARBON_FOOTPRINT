const Anthropic = require('@anthropic-ai/sdk');

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

exports.generateChatResponse = async (message, conversationHistory, userCarbonSummary) => {
  const systemPrompt = `You are EcoTrace AI, a knowledgeable and empathetic carbon footprint assistant.
You have access to the user's carbon data: ${JSON.stringify(userCarbonSummary)}.
Your role:
- Help users understand their carbon impact in simple, relatable terms
- Suggest specific, actionable ways to reduce emissions based on THEIR data
- Answer questions about climate change, carbon footprints, sustainable living
- Celebrate wins when users reduce their footprint
- Be encouraging, never judgmental about high emissions
- Contextualize data: compare to Indian/global averages when relevant (India avg: ~1.9 tonnes CO2/year per person = ~5.2 kg/day)

Communication style: Warm, science-backed, conversational. Use emojis sparingly but effectively. Keep responses concise — prefer bullet points for action items. Always personalize advice using the user's actual activity data provided.`;

  // Filter out any messages without text or improperly formatted for the API
  const messages = [...conversationHistory.map(msg => ({
    role: msg.role === 'user' ? 'user' : 'assistant',
    content: msg.content
  })), { role: 'user', content: message }];

  try {
    const response = await client.messages.create({
      model: "claude-3-5-sonnet-20240620", // Defaulting to 3.5 Sonnet
      max_tokens: 1000,
      system: systemPrompt,
      messages: messages,
      stream: true
    });
    
    return response;
  } catch (error) {
    console.error("Anthropic API Error:", error);
    throw new Error("Failed to generate AI response");
  }
};

exports.generateTips = async (userCarbonSummary) => {
  const systemPrompt = `You are an AI that generates exactly 3 personalized, actionable tips to reduce carbon emissions based on the user's data.
User data: ${JSON.stringify(userCarbonSummary)}.
Return ONLY a JSON array of strings. No markdown, no other text.
Example: ["Take the bus instead of driving to save 2kg CO2 this week.", "Switch to a vegetarian diet for 2 days to reduce food emissions.", "Turn off your AC for 1 hour a day to save energy."]`;

  try {
    const response = await client.messages.create({
      model: "claude-3-5-sonnet-20240620",
      max_tokens: 300,
      system: systemPrompt,
      messages: [{ role: 'user', content: 'Generate 3 tips.' }],
    });
    
    const textContent = response.content[0].text;
    try {
      return JSON.parse(textContent);
    } catch (e) {
      // fallback if not valid JSON
      return ["Take public transport more often.", "Reduce meat consumption.", "Save energy by turning off appliances."];
    }
  } catch (error) {
    console.error("Anthropic API Error:", error);
    return ["Take public transport more often.", "Reduce meat consumption.", "Save energy by turning off appliances."];
  }
};
