const Activity = require('../models/Activity');
const { calculateCO2 } = require('../services/carbonService');
const { AppError } = require('../middleware/errorHandler');

exports.createActivity = async (req, res, next) => {
  try {
    const { category, subCategory, value, unit, date, notes } = req.body;

    const co2Kg = calculateCO2(category, subCategory, value);

    const activity = await Activity.create({
      userId: req.user.id,
      category,
      subCategory,
      value,
      unit,
      co2Kg,
      date,
      notes
    });

    res.status(201).json({
      status: 'success',
      data: { activity }
    });
  } catch (error) {
    next(error);
  }
};

exports.getActivities = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, category, startDate, endDate } = req.query;
    
    let query = { userId: req.user.id };
    
    if (category) query.category = category;
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const activities = await Activity.find(query)
      .sort('-date')
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Activity.countDocuments(query);

    res.status(200).json({
      status: 'success',
      results: activities.length,
      total,
      data: { activities }
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteActivity = async (req, res, next) => {
  try {
    const activity = await Activity.findOneAndDelete({ _id: req.params.id, userId: req.user.id });

    if (!activity) {
      return next(new AppError('No activity found with that ID', 404));
    }

    res.status(204).json({
      status: 'success',
      data: null
    });
  } catch (error) {
    next(error);
  }
};

exports.getSummary = async (req, res, next) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const summary = await Activity.aggregate([
      { 
        $match: { 
          userId: req.user._id,
          date: { $gte: thirtyDaysAgo }
        }
      },
      {
        $group: {
          _id: '$category',
          totalCO2: { $sum: '$co2Kg' }
        }
      }
    ]);

    res.status(200).json({
      status: 'success',
      data: { summary }
    });
  } catch (error) {
    next(error);
  }
};
