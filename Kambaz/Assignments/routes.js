import AssignmentsDao from "./dao.js";

export default function AssignmentsRoute(app,db) {
    const dao = AssignmentsDao(db);

    const findAssignmentsForModule = (req, res) => {
        const moduleId = req.params.moduleId;
        const assignments = dao.findAssignmentsForModule(moduleId);
        res.json(assignments);
    };

    const createAssignment = (req, res) => {
        const assignment = req.body;
        const newAssignment = dao.createAssignment(assignment);
        res.json(newAssignment);
    };

    const deleteAssignment = (req, res) => {
        const assignmentId = req.params.assignmentId;
        dao.deleteAssignment(assignmentId);
        res.sendStatus(204);
    };

    const updateAssignment = (req, res) => {
        const assignmentId = req.params.assignmentId;
        const assignmentUpdates = req.body;
        const updatedAssignment = dao.updateAssignment(assignmentId, assignmentUpdates);
        res.json(updatedAssignment);
    };

    app.get("/api/modules/:moduleId/assignments", findAssignmentsForModule);
    app.post("/api/assignments/:courseId/assignments", createAssignment);
    app.delete("/api/assignments/:assignmentId", deleteAssignment);
    app.put("/api/assignments/:assignmentId", updateAssignment);

  
}