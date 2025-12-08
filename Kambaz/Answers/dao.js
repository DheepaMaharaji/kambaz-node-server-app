import model from "./model.js";
import { v4 as uuidv4 } from "uuid";
 
export default function AnswersDao() {
  // Create a new answer
  const createAnswer = (answer) => {
    const newAnswer = { ...answer, _id: uuidv4() };
    return model.create(newAnswer);
  };
 
  // Find all answers for a specific post
  const findAnswersByPost = (postId) =>
    model.find({ postId }).sort({ createdAt: 1 }); // Oldest first
 
  // Find all student answers for a post
  const findStudentAnswersByPost = (postId) =>
    model.find({ postId, authorType: 'student' }).sort({ createdAt: 1 });
 
  // Find all instructor answers for a post
  const findInstructorAnswersByPost = (postId) =>
    model.find({ postId, authorType: 'instructor' }).sort({ createdAt: 1 });
 
  // Find a specific answer by ID
  const findAnswerById = (answerId) =>
    model.findById(answerId);
 
  // Update an answer
  const updateAnswer = (answerId, answerUpdates) =>
    model.updateOne(
      { _id: answerId },
      { $set: { ...answerUpdates, updatedAt: new Date() } }
    );
 
  // Delete an answer
  const deleteAnswer = (answerId) =>
    model.findByIdAndDelete(answerId);
 
  return {
    createAnswer,
    findAnswersByPost,
    findStudentAnswersByPost,
    findInstructorAnswersByPost,
    findAnswerById,
    updateAnswer,
    deleteAnswer,
  };
}