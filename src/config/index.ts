import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

export const config = {
  port: process.env.PORT || 4000,
  mongoUrl: process.env.MONGO_URL || 'mongodb://localhost:27017/shop-server',
};

export const connectDatabase = async () => {
  try {
    await mongoose.connect(config.mongoUrl);
    console.log('📦  MongoDB Connected');
  } catch (err) {
    console.error('❌  MongoDB Connection Error:', err);
    process.exit(1);
  }
};
