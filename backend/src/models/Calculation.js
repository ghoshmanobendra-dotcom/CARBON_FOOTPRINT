import mongoose from 'mongoose';

const calculationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  transport: {
    dailyCommuteMiles: { type: Number, default: 0 },
    commuteMode: {
      type: String,
      enum: ['gas_car', 'ev', 'public_transit', 'bike_walk'],
      default: 'gas_car'
    },
    shortFlightsPerYear: { type: Number, default: 0 },
    longFlightsPerYear: { type: Number, default: 0 },
    transportCO2: { type: Number, default: 0 }
  },
  home: {
    electricityKwhPerMonth: { type: Number, default: 0 },
    naturalGasThermsPerMonth: { type: Number, default: 0 },
    numPeople: { type: Number, default: 1 },
    homeCO2: { type: Number, default: 0 }
  },
  food: {
    dietType: {
      type: String,
      enum: ['vegan', 'vegetarian', 'omnivore', 'heavy_meat'],
      default: 'omnivore'
    },
    beefMealsPerWeek: { type: Number, default: 0 },
    foodCO2: { type: Number, default: 0 }
  },
  totalCO2Tons: { type: Number, required: true },
  calculatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('Calculation', calculationSchema);
