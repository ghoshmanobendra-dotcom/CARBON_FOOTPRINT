const { EMISSION_FACTORS } = require('../utils/carbonFactors');

exports.calculateCO2 = (category, subCategory, value) => {
  if (!EMISSION_FACTORS[category] || EMISSION_FACTORS[category][subCategory] === undefined) {
    throw new Error(`Emission factor not found for ${category} -> ${subCategory}`);
  }
  
  const factor = EMISSION_FACTORS[category][subCategory];
  return parseFloat((factor * value).toFixed(2));
};
