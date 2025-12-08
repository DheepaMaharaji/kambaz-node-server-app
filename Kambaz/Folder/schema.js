import mongoose from "mongoose";
 
const folderSchema = new mongoose.Schema(
  {
    _id: String,
    name: { type: String, required: true },
    courseId: { type: String, required: true }, // Which course this folder belongs to
    // User ID who created it
    createdAt: { type: Date, default: Date.now },
    order: { type: Number, default: 0 }, // For ordering folders
    color: { type: String, default: "#3498DB" }
  },
  { collection: "folders" }
);
folderSchema.index({ courseId: 1, name: 1 });
 
export default folderSchema;