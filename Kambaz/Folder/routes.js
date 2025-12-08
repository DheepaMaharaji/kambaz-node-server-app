import FoldersDao from "./dao.js";
 
export default function FolderRoutes(app) {
  const dao = FoldersDao();
 
  // GET /api/courses/:courseId/folders - Get all folders for a course
  const getFoldersForCourse = async (req, res) => {
    try {
      const { courseId } = req.params;
      const folders = await dao.findFoldersByCourse(courseId);
      res.json(folders);
    } catch (error) {
      console.error("Error fetching folders:", error);
      res.status(500).json({ message: error.message });
    }
  };
 
  // POST /api/courses/:courseId/folders - Create a new folder
  const createFolder = async (req, res) => {
    try {
      const { courseId } = req.params;
      //const currentUser = req.session["currentUser"];
      const { name, order } = req.body;
 
      // Check if folder name already exists in this course
      const existingFolder = await dao.findFolderByNameAndCourse(name, courseId);
      if (existingFolder) {
        return res.status(400).json({ message: "Folder name already exists in this course" });
      }
 
      const newFolder = await dao.createFolder({
        name,
        courseId,
        order: order || 0,
      });
 
      res.json(newFolder);
    } catch (error) {
      console.error("Error creating folder:", error);
      res.status(500).json({ message: error.message });
    }
  };
 
  // PUT /api/folders/:folderId - Update a folder
  const updateFolder = async (req, res) => {
    try {
      const { folderId } = req.params;
      const { name, order } = req.body;
 
      // If updating name, check for duplicates in the same course
      if (name) {
        const folder = await dao.findFolderById(folderId);
        if (!folder) {
          return res.status(404).json({ message: "Folder not found" });
        }
 
        const existingFolder = await dao.findFolderByNameAndCourse(name, folder.courseId);
        if (existingFolder && existingFolder._id !== folderId) {
          return res.status(400).json({ message: "Folder name already exists in this course" });
        }
      }
 
      await dao.updateFolder(folderId, { name, order });
      const updatedFolder = await dao.findFolderById(folderId);
      res.json(updatedFolder);
    } catch (error) {
      console.error("Error updating folder:", error);
      res.status(500).json({ message: error.message });
    }
  };
 
  // DELETE /api/folders/:folderId - Delete a single folder
  const deleteFolder = async (req, res) => {
    try {
      const { folderId } = req.params;
      const result = await dao.deleteFolder(folderId);
      
      if (!result) {
        return res.status(404).json({ message: "Folder not found" });
      }
 
      res.json({ message: "Folder deleted successfully" });
    } catch (error) {
      console.error("Error deleting folder:", error);
      res.status(500).json({ message: error.message });
    }
  };
 
  // DELETE /api/courses/:courseId/folders - Delete multiple folders
  const deleteFolders = async (req, res) => {
    try {
      const { folderIds } = req.body; // Array of folder IDs
 
      if (!Array.isArray(folderIds) || folderIds.length === 0) {
        return res.status(400).json({ message: "Invalid folder IDs" });
      }
 
      await dao.deleteFolders(folderIds);
      res.json({ message: `${folderIds.length} folder(s) deleted successfully` });
    } catch (error) {
      console.error("Error deleting folders:", error);
      res.status(500).json({ message: error.message });
    }
  };
 
  // Register routes
  app.get("/api/courses/:courseId/folders", getFoldersForCourse);
  app.post("/api/courses/:courseId/folders",  createFolder);
  app.put("/api/folders/:folderId",  updateFolder);
  app.delete("/api/folders/:folderId",  deleteFolder);
  app.post("/api/courses/:courseId/folders/delete", deleteFolders);
}