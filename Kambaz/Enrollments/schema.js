import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

const enrollmentSchema = new mongoose.Schema(
  {
    _id: {
      type: String, // generates a new UUID for each document
    },
    course: {
      type: String,
      ref: "CourseModel",
      required: true,
    },
    user: {
      type: String,
      ref: "UserModel",
      required: true,
    },
  },
  {
    collection: "enrollments",
    versionKey: false, // removes __v
  }
);


export default enrollmentSchema;