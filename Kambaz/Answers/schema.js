import mongoose from "mongoose";
 
const answerSchema = new mongoose.Schema(
  {
    _id: String,
    postId: { type: String, required: true }, // References the post this answer belongs to
    authorId: { type: String, required: true }, // User who wrote the answer
    authorName: { type: String, required: true },
    authorType: {
      type: String,
      enum: ['student', 'instructor'],
      required: true
    },
    text: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
  },
  { collection: "answers" }
);
 
// Indexes for faster queries
answerSchema.index({ postId: 1, createdAt: -1 });
answerSchema.index({ authorId: 1 });
 
export default answerSchema;