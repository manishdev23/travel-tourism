
import express from 'express';

import {
  getDestinations,
  getDestinationById,
  createDestination,
  updateDestination,
  deleteDestination
} from '../controllers/destinationController.js';

import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = express.Router();

// Get all destinations
router.get('/', getDestinations);

// Get destination by ID
router.get('/:id', getDestinationById);

// Create destination
router.post('/', protect, admin, createDestination);

// Update destination
router.put('/:id', protect, admin, updateDestination);

// Delete destination
router.delete('/:id', protect, admin, deleteDestination);

export default router;
