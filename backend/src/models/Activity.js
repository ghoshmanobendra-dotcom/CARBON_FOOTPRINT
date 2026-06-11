const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  category: {
    type: String,
    enum: ['transport', 'energy', 'food', 'goods', 'travel', 'other'],
    required: true
  },
  subCategory: {
    type: String,
    required: true
  },
  value: {
    type: Number,
    required: true
  },
  unit: String,
  co2Kg: {
    type: Number,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  },
  notes: String
}, { timestamps: true });

const Activity = mongoose.model('Activity', activitySchema);
module.exports = Activity;
