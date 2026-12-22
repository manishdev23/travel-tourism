import mongoose from 'mongoose';

const homestaySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    ownerName: {
      type: String,
      required: true
    },
    location: {
      type: String,
      required: true
    },
    destination: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Destination'
    },
    description: {
      type: String,
      required: true
    },
    image: {
      type: String,
      default: ''
    },
    images: [{
      type: String
    }],
    pricePerNight: {
      type: Number,
      required: true,
      min: 0
    },
    facilities: [{
      type: String
    }],
    maxGuests: {
      type: Number,
      default: 2,
      min: 1
    },
    contactNumber: {
      type: String
    },
    isAvailable: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const Homestay = mongoose.model('Homestay', homestaySchema);

export default Homestay;