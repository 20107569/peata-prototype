import mongoose from 'mongoose';

const petSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  breed: { type: String, required: true, trim: true },
  weight: { type: Number, required: true, min: 0.01 },
});

export default mongoose.model('Pet', petSchema);