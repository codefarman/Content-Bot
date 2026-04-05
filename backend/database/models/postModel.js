import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  imageUrl: { type: String, required: true },
  captions: { type: String, required: true },
  hashtags: [String],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model('Post', postSchema);