const Activity = require('../models/Activity');

exports.getComparison = async (req, res, next) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const summary = await Activity.aggregate([
      { $match: { userId: req.user._id, date: { $gte: thirtyDaysAgo } } },
      { $group: { _id: null, totalCO2: { $sum: '$co2Kg' } } }
    ]);

    const userMonthlyCO2 = summary.length > 0 ? summary[0].totalCO2 : 0;
    const userAnnualCO2 = userMonthlyCO2 * 12 / 1000; // tonnes

    res.status(200).json({
      status: 'success',
      data: {
        userAnnualTonnes: parseFloat(userAnnualCO2.toFixed(2)),
        indianAverageTonnes: 1.9,
        globalAverageTonnes: 4.7,
        parisAgreementTargetTonnes: 2.0
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.getTrends = async (req, res, next) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const trends = await Activity.aggregate([
      { $match: { userId: req.user._id, date: { $gte: thirtyDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
          totalCO2: { $sum: '$co2Kg' }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.status(200).json({
      status: 'success',
      data: { trends }
    });
  } catch (error) {
    next(error);
  }
};
