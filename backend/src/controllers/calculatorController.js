import Calculation from '../models/Calculation.js';

const FACTORS = {
  transport: {
    gas_car: 0.404,
    ev: 0.108,
    public_transit: 0.089,
    bike_walk: 0
  },
  flight: {
    short: 0.255,
    long: 0.825
  },
  home: {
    electricity_india: 0.00082,
    natural_gas: 0.0053
  },
  food: {
    vegan: 1.5,
    vegetarian: 1.7,
    omnivore: 2.5,
    heavy_meat: 3.3
  },
  beef_extra: 0.027
};

export const calculate = async (req, res, next) => {
  try {
    const { transport, home, food } = req.body;

    const annualMiles = (transport.dailyCommuteMiles || 0) * 250;
    const commuteFactor = FACTORS.transport[transport.commuteMode] || 0;
    const transportCO2 =
      (annualMiles / 1000) * commuteFactor +
      (transport.shortFlightsPerYear || 0) * FACTORS.flight.short +
      (transport.longFlightsPerYear || 0) * FACTORS.flight.long;

    const homeCO2 =
      ((home.electricityKwhPerMonth || 0) * 12 * FACTORS.home.electricity_india) +
      ((home.naturalGasThermsPerMonth || 0) * 12 * FACTORS.home.natural_gas);

    const foodCO2 =
      FACTORS.food[food.dietType || 'omnivore'] +
      (food.beefMealsPerWeek || 0) * FACTORS.beef_extra;

    const totalCO2Tons = +(transportCO2 + homeCO2 + foodCO2).toFixed(2);

    let saved = null;
    if (req.user) {
      saved = await Calculation.create({
        userId: req.user._id,
        transport: { ...transport, transportCO2: +transportCO2.toFixed(2) },
        home: { ...home, homeCO2: +homeCO2.toFixed(2) },
        food: { ...food, foodCO2: +foodCO2.toFixed(2) },
        totalCO2Tons
      });
    }

    res.status(200).json({
      status: 'success',
      data: {
        transportCO2: +transportCO2.toFixed(2),
        homeCO2: +homeCO2.toFixed(2),
        foodCO2: +foodCO2.toFixed(2),
        totalCO2Tons,
        comparedToIndia: 1.9,
        comparedToGlobal: 4.7,
        savedId: saved?._id
      }
    });
  } catch (err) {
    next(err);
  }
};

export const getHistory = async (req, res, next) => {
  try {
    const calculations = await Calculation
      .find({ userId: req.user._id })
      .sort({ calculatedAt: -1 })
      .limit(12);

    res.status(200).json({ status: 'success', data: { calculations } });
  } catch (err) {
    next(err);
  }
};
