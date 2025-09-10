import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
  {
    post: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', required: true },
    commenterId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // optional
    commenter: { type: String, required: true }, // always store name
    text: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('Comment', commentSchema);
