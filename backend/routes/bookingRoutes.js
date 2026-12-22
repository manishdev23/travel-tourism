
import express from 'express';

import {
  createBooking,
  getMyBookings,
  getAllBookings,
  getBookingById,
  cancelBooking
} from '../controllers/bookingController.js';

import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = express.Router();

// Create booking
router.post('/', protect, createBooking);

// Get logged-in user's bookings
router.get('/my-bookings', protect, getMyBookings);

// Get all bookings (admin only)
router.get('/', protect, admin, getAllBookings);

// Get booking by ID
router.get('/:id', protect, getBookingById);

// Cancel booking
router.put('/:id/cancel', protect, cancelBooking);

export default router;
