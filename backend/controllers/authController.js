
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import User from '../models/User.js';
import OtpChallenge from '../models/OtpChallenge.js';

import sendEmail from '../utils/sendEmail.js';
import sendSMS from '../utils/sendSMS.js';
import verifyEmailOtp from '../utils/verifyEmailOtp.js';

// GENERATE JWT TOKEN
const generateToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is missing in .env');
  }

  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );
};

// NORMALIZE INDIAN MOBILE NUMBERS
const normalizePhone = (phone) => {
  let value = String(phone || '').replace(/[\s()-]/g, '');

  if (/^\d{10}$/.test(value)) {
    value = '+91' + value;
  }

  if (!/^\+[1-9]\d{7,14}$/.test(value)) {
    throw new Error('Enter a valid mobile number with country code.');
  }

  return value;
};

// GENERATE OTP HASH FOR SMS
const hashOtp = (otp) => {
  if (!process.env.OTP_SECRET) {
    throw new Error('OTP_SECRET is missing in .env');
  }

  return crypto
    .createHmac('sha256', process.env.OTP_SECRET)
    .update(otp)
    .digest('hex');
};

// COMPARE SMS OTP SAFELY
const compareOtp = (enteredOtp, savedHash) => {
  if (!savedHash) return false;

  const enteredHash = Buffer.from(hashOtp(enteredOtp), 'hex');
  const savedHashBuffer = Buffer.from(savedHash, 'hex');

  return (
    enteredHash.length === savedHashBuffer.length &&
    crypto.timingSafeEqual(enteredHash, savedHashBuffer)
  );
};

// SEND OTP THROUGH SELECTED CHANNEL
const sendSelectedOtp = async (user, purpose, channel, ip) => {
  if (!['email', 'phone'].includes(channel)) {
    throw new Error('Select Gmail or mobile SMS.');
  }

  if (channel === 'phone' && !user.phone) {
    throw new Error('No registered mobile number is available.');
  }

  await OtpChallenge.deleteMany({
    user: user._id,
    purpose
  });

  const challenge = await OtpChallenge.create({
    user: user._id,
    purpose,
    channel,
    expiresAt: new Date(Date.now() + 5 * 60 * 1000),
    attempts: 0
  });

  try {
    if (channel === 'email') {
      const otpId = await sendEmail({
        email: user.email,
        purpose,
        ip
      });

      challenge.signopsOtpId = otpId;
    } else {
      const otp = crypto.randomInt(100000, 1000000).toString();

      challenge.otpHash = hashOtp(otp);

      await sendSMS({
        phone: user.phone,
        otp,
        purpose
      });
    }

    await challenge.save();

    return challenge._id;
  } catch (error) {
    await OtpChallenge.deleteOne({
      _id: challenge._id
    });

    throw error;
  }
};

// SAFE USER RESPONSE
const userResponse = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
  emailVerified: user.emailVerified,
  phoneVerified: user.phoneVerified,
  isVerified: user.isVerified
});

// COMMON OTP VALIDATION
const validateOtpChallenge = async (challengeId, purpose, otp) => {
  if (!challengeId || !otp) {
    return {
      error: 'Enter your OTP and challenge ID.',
      status: 400
    };
  }

  if (!/^\d{6}$/.test(String(otp))) {
    return {
      error: 'Enter a valid 6-digit OTP.',
      status: 400
    };
  }

  const challenge = await OtpChallenge.findOne({
    _id: challengeId,
    purpose
  }).select('+otpHash');

  if (!challenge) {
    return {
      error: 'OTP request not found or expired. Request a new OTP.',
      status: 400
    };
  }

  if (challenge.expiresAt <= new Date()) {
    await challenge.deleteOne();

    return {
      error: 'OTP expired. Request a new OTP.',
      status: 400
    };
  }

  if (challenge.attempts >= 5) {
    await challenge.deleteOne();

    return {
      error: 'Too many incorrect attempts. Request a new OTP.',
      status: 429
    };
  }

  // GMAIL OTP VERIFICATION THROUGH SIGNOPS
  if (challenge.channel === 'email') {
    if (!challenge.signopsOtpId) {
      await challenge.deleteOne();

      return {
        error: 'Email OTP reference is missing. Request a new OTP.',
        status: 400
      };
    }

    try {
      const valid = await verifyEmailOtp({
        otpId: challenge.signopsOtpId,
        code: String(otp)
      });

      if (!valid) {
        challenge.attempts += 1;
        await challenge.save();

        if (challenge.attempts >= 5) {
          await challenge.deleteOne();

          return {
            error: 'Too many incorrect attempts. Request a new OTP.',
            status: 429
          };
        }

        return {
          error: 'Incorrect OTP. Please check your email and try again.',
          status: 400
        };
      }
    } catch (error) {
      console.error('SignOps verification error:', error.message);

      return {
        error: error.message || 'Unable to verify Gmail OTP.',
        status: 400
      };
    }
  }

  // MOBILE SMS OTP VERIFICATION
  else if (challenge.channel === 'phone') {
    if (!compareOtp(String(otp), challenge.otpHash)) {
      challenge.attempts += 1;
      await challenge.save();

      if (challenge.attempts >= 5) {
        await challenge.deleteOne();

        return {
          error: 'Too many incorrect attempts. Request a new OTP.',
          status: 429
        };
      }

      return {
        error: 'Incorrect OTP. Please try again.',
        status: 400
      };
    }
  }

  return { challenge };
};

// REGISTER USER - GMAIL OTP ONLY
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please enter your name, Gmail address and password.'
      });
    }

    // Validate name
    if (name.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Name must contain at least 2 characters.'
      });
    }

    // Validate email
    const normalizedEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid Gmail address.'
      });
    }

    // Validate password
    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Password must contain at least 8 characters.'
      });
    }

    // Find existing account
    let user = await User.findOne({
      email: normalizedEmail
    });

    // Reject already verified accounts
    if (user && user.isVerified) {
      return res.status(409).json({
        success: false,
        message: 'This email is already registered. Please login.'
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    if (user) {
      // Update existing unverified account
      user.name = name.trim();
      user.password = hashedPassword;
      user.role = 'user';
      user.emailVerified = false;
      user.phoneVerified = false;
      user.isVerified = false;

      await user.save();

    } else {
      // Create new account without mobile number
      user = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
        role: 'user',
        emailVerified: false,
        phoneVerified: false,
        isVerified: false
      });
    }

    // Always send Gmail OTP during registration
    const challengeId = await sendSelectedOtp(
      user,
      'register',
      'email',
      req.ip
    );

    return res.status(200).json({
      success: true,
      message: 'Gmail verification OTP sent successfully.',
      challengeId
    });

  } catch (error) {
    console.error('Registration error:', error.message);

    return res.status(500).json({
      success: false,
      message: error.message || 'Registration failed.'
    });
  }
};

// VERIFY REGISTRATION OTP
export const verifyRegistrationOtp = async (req, res) => {
  try {
    const result = await validateOtpChallenge(
      req.body.challengeId,
      'register',
      req.body.otp
    );

    if (result.error) {
      return res.status(result.status).json({
        success: false,
        message: result.error
      });
    }

    const { challenge } = result;

    const user = await User.findById(challenge.user);

    if (!user) {
      await challenge.deleteOne();

      return res.status(404).json({
        success: false,
        message: 'User not found.'
      });
    }

    if (challenge.channel !== 'email') {
      await challenge.deleteOne();

      return res.status(400).json({
        success: false,
        message: 'Registration requires Gmail OTP verification.'
      });
    }

    user.emailVerified = true;
    user.isVerified = true;

    await user.save();
    await challenge.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Registration completed successfully.',
      token: generateToken(user._id),
      user: userResponse(user)
    });

  } catch (error) {
    console.error('Registration OTP error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'OTP verification failed.'
    });
  }
};

// LOGIN USER - GMAIL OTP ONLY
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Enter your Gmail address and password.'
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase()
    }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.'
      });
    }

    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.'
      });
    }

    if (!user.isVerified) {
      return res.status(403).json({
        success: false,
        message: 'Please complete registration verification first.'
      });
    }

    if (!user.emailVerified) {
      return res.status(403).json({
        success: false,
        message: 'Your Gmail is not verified. Please verify your Gmail first.'
      });
    }

    const challengeId = await sendSelectedOtp(
      user,
      'login',
      'email',
      req.ip
    );

    return res.status(200).json({
      success: true,
      message: 'Login OTP sent successfully to your Gmail.',
      challengeId
    });

  } catch (error) {
    console.error('Login error:', error.message);

    return res.status(500).json({
      success: false,
      message: error.message || 'Login failed.'
    });
  }
};


 // VERIFY LOGIN OTP - GMAIL ONLY
export const verifyLoginOtp = async (req, res) => {
  try {
    const { challengeId, otp } = req.body;

    // 1. Check required fields
    if (!challengeId || !otp) {
      return res.status(400).json({
        success: false,
        message: 'Challenge ID and OTP are required.'
      });
    }

    // 2. Validate OTP
    const result = await validateOtpChallenge(
      challengeId,
      'login',
      otp
    );

    if (result.error) {
      return res.status(result.status).json({
        success: false,
        message: result.error
      });
    }

    const { challenge } = result;

    // 3. Allow Gmail OTP only
    if (challenge.channel !== 'email') {
      await challenge.deleteOne();

      return res.status(403).json({
        success: false,
        message: 'Login verification must use Gmail OTP.'
      });
    }

    // 4. Find user
    const user = await User.findById(challenge.user);

    if (!user || user.isVerified !== true) {
      await challenge.deleteOne();

      return res.status(401).json({
        success: false,
        message: 'Verified Gmail account is required.'
      });
    }

    // 5. Fix missing emailVerified for older verified accounts
    if (user.emailVerified == null) {
      user.emailVerified = true;
      await user.save();
    }

    // 6. Reject explicitly unverified Gmail accounts
    if (user.emailVerified !== true) {
      await challenge.deleteOne();

      return res.status(401).json({
        success: false,
        message: 'Your Gmail is not verified.'
      });
    }

    // 7. Delete used OTP challenge
    await challenge.deleteOne();

    // 8. Generate login token
    return res.status(200).json({
      success: true,
      message: 'Login successful.',
      token: generateToken(user._id),
      user: userResponse(user)
    });

  } catch (error) {
    console.error('Login OTP error:', error);

    return res.status(500).json({
      success: false,
      message: error.message || 'Login OTP verification failed.'
    });
  }
};


// FORGOT PASSWORD - SEND OTP
export const forgotPassword = async (req, res) => {
  try {
    const { email, phone, channel } = req.body;

    if (!email || !channel) {
      return res.status(400).json({
        success: false,
        message: 'Enter your registered Gmail address and choose an OTP method.'
      });
    }

    if (!['email', 'phone'].includes(channel)) {
      return res.status(400).json({
        success: false,
        message: 'Choose Gmail or mobile SMS.'
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    let user;

    if (channel === 'email') {
      user = await User.findOne({
        email: normalizedEmail
      });
    } else {
      if (!phone) {
        return res.status(400).json({
          success: false,
          message: 'Enter your registered mobile number.'
        });
      }

      const normalizedPhone = normalizePhone(phone);

      user = await User.findOne({
        email: normalizedEmail,
        phone: normalizedPhone
      });
    }

    if (!user || !user.isVerified) {
      return res.status(400).json({
        success: false,
        message: 'Account details do not match a verified account.'
      });
    }

    if (channel === 'email' && !user.emailVerified) {
      return res.status(403).json({
        success: false,
        message: 'Your Gmail is not verified.'
      });
    }

    if (channel === 'phone' && !user.phoneVerified) {
      return res.status(403).json({
        success: false,
        message: 'Your mobile number is not verified.'
      });
    }

    const challengeId = await sendSelectedOtp(
      user,
      'forgot-password',
      channel,
      req.ip
    );

    return res.status(200).json({
      success: true,
      message: `Password reset OTP sent through ${channel === 'email' ? 'Gmail' : 'mobile SMS'}.`,
      challengeId
    });

  } catch (error) {
    console.error('Forgot password error:', error.message);

    return res.status(500).json({
      success: false,
      message: error.message || 'Unable to send reset OTP.'
    });
  }
};

// RESET PASSWORD - VERIFY OTP
export const resetPassword = async (req, res) => {
  try {
    const { challengeId, otp, newPassword } = req.body;

    if (!challengeId || !otp || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Enter OTP and new password.'
      });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Password must contain at least 8 characters.'
      });
    }

    const result = await validateOtpChallenge(
      challengeId,
      'forgot-password',
      otp
    );

    if (result.error) {
      return res.status(result.status).json({
        success: false,
        message: result.error
      });
    }

    const { challenge } = result;

    const user = await User.findById(challenge.user);

    if (!user) {
      await challenge.deleteOne();

      return res.status(404).json({
        success: false,
        message: 'User not found.'
      });
    }

    user.password = await bcrypt.hash(newPassword, 12);

    await user.save();

    // Remove outstanding OTP challenges
    await OtpChallenge.deleteMany({
      user: user._id
    });

    return res.status(200).json({
      success: true,
      message: 'Password changed successfully. Please login again.'
    });

  } catch (error) {
    console.error('Reset password error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to reset password.'
    });
  }
};

// GET LOGGED-IN USER PROFILE
export const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found.'
      });
    }

    return res.status(200).json({
      success: true,
      user: userResponse(user)
    });

  } catch (error) {
    console.error('Profile error:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to fetch profile.'
    });
  }
};
