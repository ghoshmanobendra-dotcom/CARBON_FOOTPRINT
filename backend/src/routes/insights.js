const express = require('express');
const insightsController = require('../controllers/insightsController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.get('/comparison', insightsController.getComparison);
router.get('/trends', insightsController.getTrends);

module.exports = router;
