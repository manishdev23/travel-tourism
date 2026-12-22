import mongoose from 'mongoose';

const destinationSchema = new mongoose.Schema(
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
    country: {
      type: String,
      default: 'India'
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
    category: {
      type: String,
      default: 'Popular'
    },
    price: {
      type: Number,
      default: 0,
      min: 0
    },
    bestTimeToVisit: {
      type: String,
      default: ''
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const Destination = mongoose.model('Destination', destinationSchema);

export default Destination;