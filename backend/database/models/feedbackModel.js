import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  postId: { type: mongoose.Schema.Types.ObjectId, ref: 'Post' },
  feedbackText: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5 },
}, { timestamps: true });

export default mongoose.model('Feedback', feedbackSchema);