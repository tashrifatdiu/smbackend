import express from 'express';
import {
  getAllNotices,
  getPublishedNotices,
  getNotice,
  createNotice,
  updateNotice,
  deleteNotice
} from '../controllers/noticeController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Public routes
router.get('/published', getPublishedNotices);

// Protected routes
router.get('/', protect, getAllNotices);
router.post('/', protect, createNotice);
router.get('/:id', protect, getNotice);
router.put('/:id', protect, updateNotice);
router.delete('/:id', protect, deleteNotice);

export default router;
