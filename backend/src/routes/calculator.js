import express from 'express';
import { calculate, getHistory } from '../controllers/calculatorController.js';
import { protect, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

router.post('/calculate', optionalAuth, calculate);
router.get('/history', protect, getHistory);

export default router;
