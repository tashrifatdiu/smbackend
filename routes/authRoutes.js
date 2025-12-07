import express from 'express';
import { login, logout } from '../controllers/authController.js';
import { loginLimiter } from '../middlewares/rateLimitMiddleware.js';

const router = express.Router();

router.post('/login', loginLimiter, login);
router.post('/logout', logout);

export default router;
