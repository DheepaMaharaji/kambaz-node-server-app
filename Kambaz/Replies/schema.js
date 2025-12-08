import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

const replySchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: () => uuidv4(),
    },
    discussionId: {
      type: String,
      ref: "DiscussionModel",
      required: true,
    },
    parentReplyId: {
      type: String,
      ref: "ReplyModel",
      default: null,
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
    collection: "replies",
    versionKey: false,
    timestamps: true,
  }
);

export default replySchema;