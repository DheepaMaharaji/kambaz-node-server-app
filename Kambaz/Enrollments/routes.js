import EnrollmentsDao from "./dao.js" ;
export default function EnrollmentsRoutes(app) {
  const dao = EnrollmentsDao();

  const enrollUserInCourse = (req, res) => {
    const { userId, courseId } = req.params;
    dao.enrollUserInCourse(userId, courseId);
    res.sendStatus(204);
  };

  const unenrollUserFromCourse = async(req, res) => {
    const { userId, courseId } = req.params;
    await dao.unenrollUserFromCourse(userId, courseId);
    res.sendStatus(204);
  };
  const findEnrollmentsForUser = (req, res) => {
    const { userId } = req.params;
    const enrollments = dao.findEnrollmentsForUser(userId);
    res.json(enrollments);
  };
  const findCoursesForEnrolledUser = async (req, res) => {
   let { userId } = req.params;
   if (userId === "current") {
     const currentUser = req.session["currentUser"];
     if (!currentUser) {
       res.sendStatus(401);
       return;
     }
     userId = currentUser._id;
   }
   // const courses = await dao.findCoursesForEnrolledUser(userId);
   const courses = await dao.findCoursesForUser(userId);
   res.json(courses);
 };

  const deleteCourse = async (req, res) => {
   const { courseId } = req.params;
   await dao.unenrollAllUsersFromCourse(courseId);
   const status = await dao.deleteCourse(courseId);
   res.send(status);
 };

 const findUsersForCourse = async (req, res) => {
    const { courseId } = req.params;
    const users = await dao.findUsersForCourse(courseId);
    res.json(users);
  };

  app.get("/api/courses/:courseId/users", findUsersForCourse);
  app.delete("/api/courses/:courseId", deleteCourse);
  app.get("/api/users/current/courses", findCoursesForEnrolledUser);
  //app.get("/api/users/:userId/enrollments", findEnrollmentsForUser);
  app.post("/api/users/:userId/courses/:courseId", enrollUserInCourse);
  app.delete("/api/users/:userId/courses/:courseId", unenrollUserFromCourse);
}