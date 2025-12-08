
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
