
import mongoose from 'mongoose';

const otpChallengeSchema = new mongoose.Schema(
  {
    // User who requested the OTP
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },

    // Purpose of OTP
    purpose: {
      type: String,
      enum: [
        'register',
        'login',
        'forgot-password'
      ],
      required: true
    },

    // Selected OTP delivery method
    channel: {
      type: String,
      enum: ['email', 'phone'],
      required: true
    },

    // Hashed OTP for mobile SMS verification
    otpHash: {
      type: String,
      default: undefined,
      select: false
    },

    // SignOps OTP reference for Gmail verification
    signopsOtpId: {
      type: String,
      default: null
    },

    // OTP expiration time
    expiresAt: {
      type: Date,
      required: true,
      index: {
        expires: 0
      }
    },

    // Number of incorrect SMS OTP attempts
    attempts: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    }
  },
  {
    timestamps: true
  }
);

// Create model
const OtpChallenge = mongoose.model(
  'OtpChallenge',
  otpChallengeSchema
);

export default OtpChallenge;
