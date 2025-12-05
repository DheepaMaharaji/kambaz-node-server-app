
// import ModulesDao from "../Modules/dao.js";
// import { nanoid } from "nanoid";
// export default function ModulesRoutes(app, db) {
//   const dao = ModulesDao(db);
//   const findModulesForCourse = async(req, res) => {
//     const { courseId } = req.params;
//     const modules = await dao.findModulesForCourse(courseId);
//     res.json(modules);
//   }
//   const createModuleForCourse = async(req, res) => {
//     const { courseId } = req.params;
//     const module = {
//       ...req.body,
//     };
//     const newModule = await dao.createModule( courseId, module);
//     res.send(newModule);
    
//   }
//  const deleteModule = async(req, res) => {
//   const { courseId,moduleId } = req.params;
//   const status = await dao.deleteModule(moduleId,courseId);
//   res.send(status);
// }
// const updateModule = async (req, res) => {
//   const { courseId,moduleId } = req.params;
//   const moduleUpdates = req.body;
//   const status = await dao.updateModule(courseId, moduleId, moduleUpdates);
//   res.send(status);
// }
//   app.put("/api/courses/:courseId/modules/:moduleId", updateModule);
//   app.delete("/api/courses/:courseId/modules/:moduleId", deleteModule);
//   app.post("/api/courses/:courseId/modules", createModuleForCourse);
//   app.get("/api/courses/:courseId/modules", findModulesForCourse);
// }
import ModulesDao from "../Modules/dao.js";

export default function ModulesRoutes(app) {
  const dao = ModulesDao();
  
  app.get("/api/courses/:courseId/modules", async (req, res) => {
    try {
      const modules = await dao.findModulesForCourse(req.params.courseId);
      res.json(modules);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/courses/:courseId/modules", async (req, res) => {
    try {
      
      const newModule = await dao.createModule(req.params.courseId, req.body);
      res.status(201).json(newModule);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put("/api/courses/:courseId/modules/:moduleId", async (req, res) => {
    try {
      const updatedModule = await dao.updateModule(
        req.params.courseId,
        req.params.moduleId,
        req.body
      );
      res.json(updatedModule);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.delete("/api/courses/:courseId/modules/:moduleId", async (req, res) => {
    try {
      const result = await dao.deleteModule(req.params.courseId, req.params.moduleId);
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
}
