import express from 'express';
import {
  getAllAttendance,
  getMyAttendance,
  markAttendance,
  checkIn,
  checkOut,
  getAttendanceSummary
} from '../controllers/attendanceController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// All routes are protected
router.get('/', protect, getAllAttendance);
router.get('/me', protect, getMyAttendance);
router.post('/mark', protect, markAttendance);
router.post('/checkin', protect, checkIn);
router.post('/checkout', protect, checkOut);
router.get('/summary', protect, getAttendanceSummary);

export default router;
