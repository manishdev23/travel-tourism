
import express from 'express';

import {
  createPayment,
  getMyPayments,
  getAllPayments
} from '../controllers/paymentController.js';

import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = express.Router();

// Create payment
router.post('/', protect, createPayment);

// Get logged-in user's payments
router.get('/my-payments', protect, getMyPayments);

// Get all payments (admin only)
router.get('/', protect, admin, getAllPayments);

export default router;
