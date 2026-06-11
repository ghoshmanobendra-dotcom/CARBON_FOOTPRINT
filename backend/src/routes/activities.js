const express = require('express');
const activityController = require('../controllers/activityController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(activityController.getActivities)
  .post(activityController.createActivity);

router.get('/summary', activityController.getSummary);

router.route('/:id')
  .delete(activityController.deleteActivity);

module.exports = router;
