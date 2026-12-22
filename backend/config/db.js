
import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing from backend .env');
    }

    const connection = await mongoose.connect(
      process.env.MONGO_URI,
      {
        serverSelectionTimeoutMS: 20000,
        connectTimeoutMS: 20000,
        socketTimeoutMS: 45000,
        autoSelectFamily: false
      }
    );

    console.log(
      `MongoDB Connected: ${connection.connection.host}`
    );

    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB disconnected. Check your internet connection.');
    });

    mongoose.connection.on('error', (error) => {
      console.error('MongoDB runtime error:', error.message);
    });

  } catch (error) {
    console.error('MongoDB connection failed:', error);
    process.exit(1);
  }
};

export default connectDB;
