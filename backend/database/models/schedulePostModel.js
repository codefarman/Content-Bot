import mongoose from 'mongoose';

const scheduleSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  postId: { type: mongoose.Schema.Types.ObjectId, ref: 'Post' },
  scheduledFor: { type: Date, required: true },
  status: { type: String, enum: ['pending', 'posted', 'cancelled'], default: 'pending' },
  platform: { type: String, enum: ['Instagram', 'Twitter', 'Facebook', 'LinkedIn'] },
}, { timestamps: true });

export default mongoose.model('Schedule', scheduleSchema);