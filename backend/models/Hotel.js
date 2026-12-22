import mongoose from 'mongoose';

const hotelSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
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
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    facilities: [{
      type: String
    }],
    totalRooms: {
      type: Number,
      default: 1,
      min: 1
    },
    isAvailable: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const Hotel = mongoose.model('Hotel', hotelSchema);

export default Hotel;