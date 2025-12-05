import { v4 as uuidv4 } from "uuid";
import model from "./model.js";
import EnrollmentsDaoConstructor from "../Enrollments/dao.js"; 

// 🔑 2. Get the actual methods object by calling the function once.
const enrollmentsDao = EnrollmentsDaoConstructor();

export default function CoursesDao() {
  function findAllCourses() {
    return model.find({}, { name: 1, description: 1 });
  }

  async function findCoursesForEnrolledUser(userId) {
 
  const enrolledCourses = await enrollmentsDao.findCoursesForUser(userId);
  return enrolledCourses;

  } 
  function createCourse(course) {
  const newCourse = { ...course, _id: uuidv4() };
  return model.create(newCourse);
  }
  async function deleteCourse(courseId) {
    await enrollmentsDao.unenrollAllUsersFromCourse(courseId);
    
    // Deletes the course
    return model.deleteOne({ _id: courseId });
 }
  function updateCourse(courseId, courseUpdates) {
  return model.updateOne({ _id: courseId }, { $set: courseUpdates });
 }


  return { findAllCourses, findCoursesForEnrolledUser,createCourse,deleteCourse,updateCourse  };
}