
import model from "./model.js";



export default function EnrollmentsDao() {
  async function enrollUserInCourse(userId, courseId) {
    const last = await model.findOne()
    .sort({ _id: -1 })
    .collation({ locale: "en", numericOrdering: true }) // Important
    .exec();

  const nextId = last ? String(Number(last._id) + 1) : "1";

  const enrollment = await model.create({
    _id: nextId,
    user: userId,
    course: courseId,
  });
   
  }

  async function unenrollUserFromCourse(userId, courseId) {
    await model.deleteOne({ user: userId, course: courseId });
  } 

  async function findCoursesForUser(userId) {
   const enrollments = await model.find({ user: userId }).populate("course");
   return enrollments.map((enrollment) => enrollment.course);
 }
 async function findUsersForCourse(courseId) {
   const enrollments = await model.find({ course: courseId }).populate("user");
   return enrollments.map((enrollment) => enrollment.user);
 }


  

   function unenrollAllUsersFromCourse(courseId) {
   return model.deleteMany({ course: courseId });
 }

  return { enrollUserInCourse , unenrollUserFromCourse ,findCoursesForUser
  , findUsersForCourse, unenrollAllUsersFromCourse,
  };
}
