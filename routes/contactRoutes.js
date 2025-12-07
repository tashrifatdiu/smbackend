import express from 'express';
import { createContactMessage, getAllContactMessages } from '../controllers/contactController.js';
import { protect } from '../middlewares/authMiddleware.js';
import { contactLimiter } from '../middlewares/rateLimitMiddleware.js';

const router = express.Router();

router.post('/', contactLimiter, createContactMessage);
router.get('/all', protect, getAllContactMessages);

export default router;
