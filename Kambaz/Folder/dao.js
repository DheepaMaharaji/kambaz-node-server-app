import model from "./model.js";
import { v4 as uuidv4 } from "uuid";
 
export default function FoldersDao() {
  // Create a new folder
  const createFolder = (folder) => {
    const newFolder = { ...folder, _id: uuidv4() };
    return model.create(newFolder);
  };
 
  // Find all folders for a specific course
  const findFoldersByCourse = (courseId) =>
    model.find({ courseId }).sort({ order: 1, name: 1 });
 
  // Find a specific folder by ID
  const findFolderById = (folderId) =>
    model.findById(folderId);
 
  // Update a folder
  const updateFolder = (folderId, folderUpdates) =>
    model.updateOne({ _id: folderId }, { $set: folderUpdates });
 
  // Delete a folder
  const deleteFolder = (folderId) =>
    model.findByIdAndDelete(folderId);
 
  // Delete multiple folders
  const deleteFolders = (folderIds) =>
    model.deleteMany({ _id: { $in: folderIds } });
 
  // Check if folder name exists in course
  const findFolderByNameAndCourse = (name, courseId) =>
    model.findOne({ name, courseId });
 
  return {
    createFolder,
    findFoldersByCourse,
    findFolderById,
    updateFolder,
    deleteFolder,
    deleteFolders,
    findFolderByNameAndCourse,
  };
}