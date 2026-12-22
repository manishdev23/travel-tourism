import mongoose from 'mongoose';

const tourPackageSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    destination: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Destination',
      required: true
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
    price: {
      type: Number,
      required: true,
      min: 0
    },
    duration: {
      type: String,
      required: true
    },
    itinerary: [{
      day: Number,
      title: String,
      description: String
    }],
    inclusions: [{
      type: String
    }],
    exclusions: [{
      type: String
    }],
    maxPeople: {
      type: Number,
      default: 10
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

const TourPackage = mongoose.model('TourPackage', tourPackageSchema);

export default TourPackage;