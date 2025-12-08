import DiscussionsDao from "./dao.js";

export default function DiscussionRoutes(app) {
  const dao = DiscussionsDao();

  // GET /api/posts/:postId/discussions
  const getDiscussionsForPost = async (req, res) => {
    const { postId } = req.params;
    const discussions = await dao.findDiscussionsByPost(postId);
    res.json(discussions);
  };

  // GET /api/discussions/:discussionId
  const getDiscussion = async (req, res) => {
    const { discussionId } = req.params;
    const discussion = await dao.findDiscussionById(discussionId);
    if (!discussion) {
      res.status(404).json({ message: "Discussion not found" });
      return;
    }
    res.json(discussion);
  };

  // POST /api/posts/:postId/discussions
  const createDiscussion = async (req, res) => {
    const { postId } = req.params;
    const { content, authorId, authorName, authorRole } = req.body;

    if (!content || !content.trim()) {
      res.status(400).json({ message: "Discussion content is required" });
      return;
    }

    if (!authorId || !authorName || !authorRole) {
      res.status(400).json({ message: "Author information is required" });
      return;
    }

    const newDiscussion = await dao.createDiscussion({
      postId,
      authorId,
      authorName,
      authorRole,
      content: content.trim(),
    });

    res.json(newDiscussion);
  };

  // PUT /api/discussions/:discussionId
  const updateDiscussion = async (req, res) => {
    const { discussionId } = req.params;
    const { content } = req.body;

    if (!content || !content.trim()) {
      res.status(400).json({ message: "Discussion content is required" });
      return;
    }

    const updatedDiscussion = await dao.updateDiscussion(discussionId, {
      content: content.trim(),
    });

    if (!updatedDiscussion) {
      res.status(404).json({ message: "Discussion not found" });
      return;
    }

    res.json(updatedDiscussion);
  };

  // PATCH /api/discussions/:discussionId/resolve
  const toggleResolvedStatus = async (req, res) => {
    const { discussionId } = req.params;
    const discussion = await dao.toggleResolved(discussionId);
    
    if (!discussion) {
      res.status(404).json({ message: "Discussion not found" });
      return;
    }

    res.json(discussion);
  };

  // DELETE /api/discussions/:discussionId
  const deleteDiscussion = async (req, res) => {
    const { discussionId } = req.params;
    const result = await dao.deleteDiscussion(discussionId);
    res.json(result);
  };

  // Register routes
  app.get("/api/posts/:postId/discussions", getDiscussionsForPost);
  app.get("/api/discussions/:discussionId", getDiscussion);
  app.post("/api/posts/:postId/discussions", createDiscussion);
  app.put("/api/discussions/:discussionId", updateDiscussion);
  app.patch("/api/discussions/:discussionId/resolve", toggleResolvedStatus);
  app.delete("/api/discussions/:discussionId", deleteDiscussion);
}
