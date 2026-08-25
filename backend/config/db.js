import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

let isConnected = false;

export async function connectDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/industrial_sec';

  try {
    mongoose.set('strictQuery', false);
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 2000
    });
    isConnected = true;
    console.log('[DB] MongoDB connected successfully to:', uri);
  } catch (err) {
    isConnected = false;
    console.warn('[DB] MongoDB service not available. Operating seamlessly with In-Memory Industrial Mock Repository.');
  }
}

export function isDbConnected() {
  return isConnected;
}
