
import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

const postSchema = new mongoose.Schema(
  {
    _id: {
      type: String,
      default: () => uuidv4(),
    },
    title: {
      type: String,
      required: true,
      maxlength: 100,
      trim: true,
    },
    content: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      ref: "UserModel",
      required: true,
    },
    authorRole: {
      type: String,
      enum: ["STUDENT", "FACULTY"],
      required: true,
    },
    course: {
      type: String,
      ref: "CourseModel",
      required: true,
    },
    type: {
      type: String,
      enum: ["note", "question", "poll"],
      required: true,
      default: "question",
    },
    to: {
      type: String,
      enum: ["Entire Class", "Individual Students/Instructors"],
      required: true,
      default: "Entire Class",
    },
    users: [
      {
        type: String,
        ref: "UserModel",
      },
    ],
    folder: [
      {
        type: String,
        ref: "FolderModel",
        required: true,
      },
    ],
    views: {
      type: Number,
      default: 0,
    },
    readByUserIds: [
      {
        type: String,
        ref: "UserModel",
      },
    ],
    studentAnswers: [
      {
        type: String,
        ref: "AnswerModel",
      },
    ],
    instructorAnswers: [
      {
        type: String,
        ref: "AnswerModel",
      },
    ],
    discussions: [
      {
        type: String,
        ref: "DiscussionModel",
      },
    ],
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
    collection: "posts",
    versionKey: false,
    timestamps: true,
  }
);

export default postSchema;

