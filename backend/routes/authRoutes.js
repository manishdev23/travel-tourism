import express from 'express';

import {
  registerUser,
  verifyRegistrationOtp,
  loginUser,
  verifyLoginOtp,
  forgotPassword,
  resetPassword,
  getMyProfile
} from '../controllers/authController.js';

import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Registration
router.post('/register', registerUser);
router.post('/verify-otp', verifyRegistrationOtp);

// Login
router.post('/login', loginUser);
router.post('/verify-login-otp', verifyLoginOtp);

// Forgot password
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

// User profile
router.get('/profile', protect, getMyProfile);

export default router;