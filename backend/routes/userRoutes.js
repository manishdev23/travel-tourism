
import express from 'express';

import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
} from '../controllers/userController.js';

import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = express.Router();

// Get all users
router.get('/', protect, admin, getAllUsers);

// Get user by ID
router.get('/:id', protect, admin, getUserById);

// Update user
router.put('/:id', protect, admin, updateUser);

// Delete user
router.delete('/:id', protect, admin, deleteUser);

export default router;
