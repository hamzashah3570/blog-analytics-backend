import mongoose from 'mongoose';

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    author: { type: String, required: true }, // now string instead of ObjectId
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // optional if user exists
  },
  { timestamps: true }
);

postSchema.index({ title: 'text', content: 'text', author: 'text' });

export default mongoose.model('Post', postSchema);
