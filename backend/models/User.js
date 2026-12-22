
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: {
      type: String,
      required: true,
      select: false
    },

    phone: {
      type: String,
      default: ''
    },

    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user'
    },

    profileImage: {
      type: String,
      default: ''
    },

    // Registration verification
    isVerified: {
      type: Boolean,
      default: false
    },

    // Gmail verification
    emailVerified: {
      type: Boolean,
      default: false
    },

    emailOtp: {
      type: String,
      select: false
    },

    emailOtpExpires: {
      type: Date,
      select: false
    }
  },
  {
    timestamps: true
  }
);

const User = mongoose.model('User', userSchema);

export default User;
