
import express from 'express';

import {
  getPackages,
  getPackageById,
  createPackage,
  updatePackage,
  deletePackage
} from '../controllers/packageController.js';

import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = express.Router();

// Get all packages
router.get('/', getPackages);

// Get package by ID
router.get('/:id', getPackageById);

// Create package
router.post('/', protect, admin, createPackage);

// Update package
router.put('/:id', protect, admin, updatePackage);

// Delete package
router.delete('/:id', protect, admin, deletePackage);

export default router;
