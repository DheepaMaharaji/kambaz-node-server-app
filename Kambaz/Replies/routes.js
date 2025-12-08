import RepliesDao from "./dao.js";

export default function ReplyRoutes(app) {
  const dao = RepliesDao();

  // GET /api/discussions/:discussionId/replies
  const getRepliesForDiscussion = async (req, res) => {
    const { discussionId } = req.params;
    const replies = await dao.findRepliesByDiscussion(discussionId);
    res.json(replies);
  };

  // GET /api/replies/:replyId
  const getReply = async (req, res) => {
    const { replyId } = req.params;
    const reply = await dao.findReplyById(replyId);
    if (!reply) {
      res.status(404).json({ message: "Reply not found" });
      return;
    }
    res.json(reply);
  };

  // POST /api/discussions/:discussionId/replies
  const addReply = async (req, res) => {
    const { discussionId } = req.params;
    const { content, authorId, authorName, authorRole, parentReplyId } = req.body;

    if (!content || !content.trim()) {
      res.status(400).json({ message: "Reply content is required" });
      return;
    }

    if (!authorId || !authorName || !authorRole) {
      res.status(400).json({ message: "Author information is required" });
      return;
    }

    const newReply = await dao.createReply({
      discussionId,
      parentReplyId: parentReplyId || null,
      authorId,
      authorName,
      authorRole,
      content: content.trim(),
    });

    res.json(newReply);
  };

  // PUT /api/replies/:replyId
  const updateReply = async (req, res) => {
    const { replyId } = req.params;
    const { content } = req.body;

    if (!content || !content.trim()) {
      res.status(400).json({ message: "Reply content is required" });
      return;
    }

    const updatedReply = await dao.updateReply(replyId, {
      content: content.trim(),
    });

    if (!updatedReply) {
      res.status(404).json({ message: "Reply not found" });
      return;
    }

    res.json(updatedReply);
  };

  // DELETE /api/replies/:replyId
  const deleteReply = async (req, res) => {
    const { replyId } = req.params;
    const result = await dao.deleteReply(replyId);
    res.json(result);
  };

  // Register routes
  app.get("/api/discussions/:discussionId/replies", getRepliesForDiscussion);
  app.get("/api/replies/:replyId", getReply);
  app.post("/api/discussions/:discussionId/replies", addReply);
  app.put("/api/replies/:replyId", updateReply);
  app.delete("/api/replies/:replyId", deleteReply);
}