import express from 'express';
import {
  createJournal,
  getAllJournals,
  getJournalById,
  updateJournal,
  deleteJournal
} from '../controllers/journalController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/create', protect, createJournal);
router.get('/all', getAllJournals);
router.get('/:id', getJournalById);
router.put('/:id', protect, updateJournal);
router.delete('/:id', protect, deleteJournal);

export default router;
