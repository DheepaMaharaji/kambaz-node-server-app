import AssignmentsDao from "./dao.js";

export default function AssignmentsRoute(app) {
    const dao = AssignmentsDao();

    const findAssignmentsForCourse = async (req, res) => {
        const courseId = req.params.courseId;
        const assignments = await dao.findAssignmentsForCourse(courseId);
        res.json(assignments);
    };

    const createAssignment = async (req, res) => {
        const assignment = req.body;
        const newAssignment = await dao.createAssignment(assignment);
        res.json(newAssignment);
    };

    const deleteAssignment = async(req, res) => {
        const assignmentId = req.params.assignmentId;
        await dao.deleteAssignment(assignmentId);
        res.sendStatus(204);
    };

    const updateAssignment = async (req, res) => {
        const assignmentId = req.params.assignmentId;
        const assignmentUpdates = req.body;
        const updatedAssignment = await dao.updateAssignment(assignmentId, assignmentUpdates);
        res.json(updatedAssignment);
    };

    app.get("/api/courses/:courseId/assignments", findAssignmentsForCourse);
    app.post("/api/assignments/:courseId/assignments", createAssignment);
    app.delete("/api/assignments/:assignmentId", deleteAssignment);
    app.put("/api/assignments/:assignmentId", updateAssignment);

  
}