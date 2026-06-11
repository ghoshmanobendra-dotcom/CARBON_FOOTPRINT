import express from 'express';
import { getAdvice } from '../controllers/aiController.js';
import rateLimit from 'express-rate-limit';
import { optionalAuth } from '../middleware/auth.js';

const aiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 });

const router = express.Router();
router.post('/advice', aiLimiter, optionalAuth, getAdvice);

export default router;
