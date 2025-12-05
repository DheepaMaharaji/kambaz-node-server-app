import { v4 as uuidv4 } from "uuid";
import model from "./model.js";
export default function AssignmentsDao() {
    function findAssignmentsForCourse(courseId) {
        return model.find({ course: courseId });
    }
    function createAssignment(assignment) {
        return model.create({
            ...assignment,
            _id: uuidv4()  // use uid as the document ID
        });
    }

    function deleteAssignment(assignmentId) {
        return model.findByIdAndDelete(assignmentId);
    }

    function updateAssignment(assignmentId, assignmentUpdates) {
        return model.findByIdAndUpdate(
            assignmentId,         // _id of the assignment (uid)
            assignmentUpdates,    // object with fields to update
            { new: true }         // return the updated document
        );
    }
    return { findAssignmentsForCourse, createAssignment, deleteAssignment, updateAssignment };
}