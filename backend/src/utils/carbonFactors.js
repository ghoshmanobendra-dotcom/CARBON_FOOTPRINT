const EMISSION_FACTORS = {
  transport: {
    car_petrol: 0.192,      // kg CO2 per km
    car_diesel: 0.171,
    car_electric: 0.053,
    bus: 0.089,
    train: 0.041,
    flight_domestic: 0.255,
    flight_international: 0.195,
    bike: 0,
    walking: 0
  },
  energy: {
    electricity_india: 0.82, // kg CO2 per kWh (India grid factor)
    natural_gas: 2.04,       // per cubic meter
    lpg: 1.51                // per kg
  },
  food: {
    beef: 27.0,              // kg CO2 per kg food
    lamb: 39.2,
    pork: 12.1,
    chicken: 6.9,
    fish: 6.1,
    dairy: 3.2,
    vegetables: 2.0,
    fruits: 1.1,
    grains: 1.4
  },
  goods: {
    clothing: 10.0,          // per item (avg)
    electronics_phone: 70.0, // per device
    electronics_laptop: 300.0
  }
};

module.exports = { EMISSION_FACTORS };
