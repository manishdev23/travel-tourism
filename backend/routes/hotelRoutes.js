
import express from 'express';

import {
  getHotels,
  getHotelById,
  createHotel,
  updateHotel,
  deleteHotel
} from '../controllers/hotelController.js';

import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = express.Router();

// Get all hotels
router.get('/', getHotels);

// Get hotel by ID
router.get('/:id', getHotelById);

// Create hotel
router.post('/', protect, admin, createHotel);

// Update hotel
router.put('/:id', protect, admin, updateHotel);

// Delete hotel
router.delete('/:id', protect, admin, deleteHotel);

export default router;
