import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

const discussionSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: () => uuidv4(),
    },
    postId: {
      type: String,
      ref: "PostModel",
      required: true,
    },
    authorId: {
      type: String,
      ref: "UserModel",
      required: true,
    },
    authorName: {
      type: String,
      required: true,
    },
    authorRole: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    isResolved: {
      type: Boolean,
      default: false,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    collection: "discussions",
    versionKey: false,
    timestamps: true,
  }
);

export default discussionSchema;