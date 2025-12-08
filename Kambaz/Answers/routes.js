import AnswersDao from "./dao.js";
 
export default function AnswerRoutes(app) {
  const dao = AnswersDao();
 
 
 
  // GET /api/posts/:postId/answers - Get all answers for a post
  const getAnswersForPost = async (req, res) => {
    try {
      const { postId } = req.params;
      const answers = await dao.findAnswersByPost(postId);
      res.json(answers);
    } catch (error) {
      console.error("Error fetching answers:", error);
      res.status(500).json({ message: error.message });
    }
  };
 
  // GET /api/posts/:postId/answers/student - Get student answers for a post
  const getStudentAnswersForPost = async (req, res) => {
    try {
      const { postId } = req.params;
      const answers = await dao.findStudentAnswersByPost(postId);
      res.json(answers);
    } catch (error) {
      console.error("Error fetching student answers:", error);
      res.status(500).json({ message: error.message });
    }
  };
 
  // GET /api/posts/:postId/answers/instructor - Get instructor answers for a post
  const getInstructorAnswersForPost = async (req, res) => {
    try {
      const { postId } = req.params;
      const answers = await dao.findInstructorAnswersByPost(postId);
      res.json(answers);
    } catch (error) {
      console.error("Error fetching instructor answers:", error);
      res.status(500).json({ message: error.message });
    }
  };
 
  // POST /api/posts/:postId/ans/answers - Create a new answer
  const createAnswer = async (req, res) => {
    try {
      const { postId } = req.params;
      const { text, authorType,authorId,authorName } = req.body;
 
      if (!text || !text.trim()) {
        return res.status(400).json({ message: "Answer text is required" });
      }
 
      if (!authorType || !['student', 'instructor'].includes(authorType)) {
        return res.status(400).json({ message: "Valid authorType (student/instructor) is required" });
      }
 
      const newAnswer = await dao.createAnswer({
        postId,
        authorId: authorId,
        authorName: authorName,
        authorType,
        text: text.trim(),
      });
 
      res.json(newAnswer);
    } catch (error) {
      console.error("Error creating answer:", error);
      res.status(500).json({ message: error.message });
    }
  };
 
  // PUT /api/answers/:answerId - Update an answer
  const updateAnswer = async (req, res) => {
    try {
      const { answerId } = req.params;
      const { text } = req.body;
 
      // Check if answer exists
      const answer = await dao.findAnswerById(answerId);
      if (!answer) {
        return res.status(404).json({ message: "Answer not found" });
      }
 
     
      if (!text || !text.trim()) {
        return res.status(400).json({ message: "Answer text is required" });
      }
 
      await dao.updateAnswer(answerId, { text: text.trim() });
      const updatedAnswer = await dao.findAnswerById(answerId);
      res.json(updatedAnswer);
    } catch (error) {
      console.error("Error updating answer:", error);
      res.status(500).json({ message: error.message });
    }
  };
 
  // DELETE /api/answers/:answerId - Delete an answer
  const deleteAnswer = async (req, res) => {
    try {
      const { answerId } = req.params;
 
      // Check if answer exists
      const answer = await dao.findAnswerById(answerId);
      if (!answer) {
        return res.status(404).json({ message: "Answer not found" });
      }
 
      
 
      await dao.deleteAnswer(answerId);
      res.json({ message: "Answer deleted successfully" });
    } catch (error) {
      console.error("Error deleting answer:", error);
      res.status(500).json({ message: error.message });
    }
  };
 
  // Register routes
  app.get("/api/posts/:postId/answers", getAnswersForPost);
  app.get("/api/posts/:postId/answers/student", getStudentAnswersForPost);
  app.get("/api/posts/:postId/answers/instructor", getInstructorAnswersForPost);
  app.post("/api/posts/:postId/ans/answers",  createAnswer);
  app.put("/api/answers/:answerId",  updateAnswer);
  app.delete("/api/answers/:answerId",  deleteAnswer);
}