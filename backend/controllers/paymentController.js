import Payment from '../models/Payment.js';
import Booking from '../models/Booking.js';

// Create a payment record
export const createPayment = async (req, res) => {
  try {
    const { bookingId, amount, paymentMethod } = req.body;

    if (!bookingId || !amount || !paymentMethod) {
      return res.status(400).json({
        message: 'Booking ID, amount and payment method are required'
      });
    }

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const payment = await Payment.create({
      booking: bookingId,
      user: req.user.id,
      amount,
      paymentMethod,
      status: 'Pending'
    });

    res.status(201).json({
      message: 'Payment record created. Payment is still pending.',
      payment
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get logged-in user's payments
export const getMyPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.user.id })
      .populate('booking');

    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all payments (admin)
export const getAllPayments = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate('user', 'name email')
      .populate('booking');

    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};