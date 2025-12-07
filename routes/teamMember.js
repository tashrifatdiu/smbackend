import express from 'express';
import {
  getAllTeamMembers,
  getTeamMember,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
  teamMemberLogin,
  getMyProfile
} from '../controllers/teamMemberController.js';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';

const router = express.Router();

// Public routes
router.post('/login', teamMemberLogin);

// Protected routes (admin only)
router.get('/', protect, getAllTeamMembers);
router.post('/', protect, createTeamMember);
router.get('/:id', protect, getTeamMember);
router.put('/:id', protect, updateTeamMember);
router.delete('/:id', protect, deleteTeamMember);

// Team member routes
router.get('/me/profile', protect, getMyProfile);

export default router;
