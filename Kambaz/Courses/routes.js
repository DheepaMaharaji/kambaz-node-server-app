import CoursesDao from "./dao.js";
import EnrollmentsDao from "../Enrollments/dao.js";
import AssignmentsDao from "../Assignments/dao.js";
export default function CourseRoutes(app, db) {
  const dao = CoursesDao(db);
  const enrollmentsDao = EnrollmentsDao(db);
  const assignmentsDao = AssignmentsDao(db);

  const createCourse = (req, res) => {
     const newCourse = dao.createCourse(req.body);
     res.json(newCourse);
    
  };
  
  const deleteCourse = (req, res) => {
    const { courseId } = req.params;
    const status = dao.deleteCourse(courseId);
    res.send(status);
  }
  

  const findAllCourses = (req, res) => {
    const courses = dao.findAllCourses();
    res.send(courses);
  }
  const findCoursesForEnrolledUser = (req, res) => {
    let { userId } = req.params;
    if (userId === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return;
      }
      userId = currentUser._id;
    }
    const courses = dao.findCoursesForEnrolledUser(userId);
    res.json(courses);
  };
  const updateCourse = (req, res) => {
        const { courseId } = req.params;
        const courseUpdates = req.body;
        const status = dao.updateCourse(courseId, courseUpdates);
        res.send(status);
      }

  const fetchAllAssignments = (req, res) => {
    const { courseId } = req.params;
    const assignments = [];
    assignmentsDao.findAssignmentsForCourse(courseId).forEach(assignment => assignments.push(assignment));
    res.json(assignments);
  };
  
  app.get("/api/courses/:courseId/assignments", fetchAllAssignments);    
  app.put("/api/courses/:courseId", updateCourse);   
  app.delete("/api/courses/:courseId", deleteCourse);
  app.post("/api/users/current/courses", createCourse);
  app.get("/api/users/:userId/courses", findCoursesForEnrolledUser);
  app.get("/api/courses", findAllCourses);
}
