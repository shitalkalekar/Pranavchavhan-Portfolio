import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { createInquiry } from '../controllers/inquiryController.js';

const router = Router();

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json({
      success: false,
      message: 'Too many inquiry submissions from this IP. Please try again after 15 minutes.',
    });
  },
});

router.post('/', inquiryLimiter, createInquiry);

export default router;
