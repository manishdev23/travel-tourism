import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    destination: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Destination'
    },
    hotel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hotel'
    },
    homestay: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Homestay'
    },
    tourPackage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TourPackage'
    },
    bookingType: {
      type: String,
      enum: ['Hotel', 'Homestay', 'TourPackage', 'Destination'],
      required: true
    },
    checkIn: {
      type: Date
    },
    checkOut: {
      type: Date
    },
    travelDate: {
      type: Date
    },
    guests: {
      type: Number,
      required: true,
      min: 1
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0
    },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed'],
      default: 'Pending'
    },
    specialRequests: {
      type: String,
      default: ''
    }
  },
  { timestamps: true }
);

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;