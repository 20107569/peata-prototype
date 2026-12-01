import mongoose from 'mongoose';

export async function connectDB() {
  await mongoose.connect(process.env.MONGO_DB);
  console.log(`Connected to MongoDB database: ${mongoose.connection.name}`);
}