import PostsDao from "./dao.js";

export default function PostsRoutes(app) {
  const dao = PostsDao();

  // Get all posts for a course
  app.get("/api/courses/:courseId/posts", async (req, res) => {
    try {
      const posts = await dao.findPostsByCourse(req.params.courseId);
      res.json(posts);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Get posts visible to a specific user
  app.get("/api/courses/:courseId/posts/visible", async (req, res) => {
    try {
      const { userId, userRole } = req.query;
      if (!userId || !userRole) {
        return res.status(400).json({ error: "userId and userRole are required" });
      }
      const posts = await dao.findVisiblePostsForUser(req.params.courseId, userId, userRole);
      res.json(posts);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Get posts with filters
  app.get("/api/courses/:courseId/posts/filter", async (req, res) => {
    try {
      const { userId, userRole, type, folderIds, authorId, searchQuery, limit, skip } = req.query;
      const filters = {
        courseId: req.params.courseId,
        userId,
        userRole,
        type,
        folderIds: folderIds ? folderIds.split(',') : undefined,
        authorId,
        searchQuery,
        limit: limit ? parseInt(limit) : undefined,
        skip: skip ? parseInt(skip) : undefined,
      };
      const posts = await dao.getPostsWithFilters(filters);
      res.json(posts);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Get posts by type
  app.get("/api/courses/:courseId/posts/type/:type", async (req, res) => {
    try {
      const posts = await dao.findPostsByType(req.params.courseId, req.params.type);
      res.json(posts);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  //get posts by folder
 app.get("/api/courses/:courseId/posts/by-folder", async (req, res) => {
  try {
    const { courseId } = req.params;
    const { folderName, userId, userRole } = req.query;
    
    // Build query
    let query = { course: courseId };
    
    // Filter by folder if not "All"
    if (folderName && folderName !== 'All') {
      query.folder = folderName;
    }
    
    // Filter by visibility based on user role
    if (userRole && userRole.toLowerCase() === 'student') {
      query.$or = [
        { to: 'Entire Class' },
        { users: userId }
      ];
    }
    
    const posts = await dao.findPostsByQuery(query);
    res.json(posts);
  } catch (err) {
    console.error("Error fetching posts by folder:", err);
    res.status(500).json({ error: err.message });
  }
});

  // Get posts by author
  app.get("/api/courses/:courseId/posts/author/:authorId", async (req, res) => {
    try {
      const posts = await dao.findPostsByAuthor(req.params.courseId, req.params.authorId);
      res.json(posts);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Search posts
  app.get("/api/courses/:courseId/posts/search", async (req, res) => {
    try {
      const { q } = req.query;
      if (!q) {
        return res.status(400).json({ error: "Search query 'q' is required" });
      }
      const posts = await dao.searchPosts(req.params.courseId, q);
      res.json(posts);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Get post count
  app.get("/api/courses/:courseId/posts/count", async (req, res) => {
    try {
      const { type, folderIds } = req.query;
      const filters = {
        type,
        folderIds: folderIds ? folderIds.split(',') : undefined,
      };
      const count = await dao.getPostCount(req.params.courseId, filters);
      res.json({ count });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Get a single post by ID
  app.get("/api/posts/:postId", async (req, res) => {
    try {
      const post = await dao.findPostById(req.params.postId);
      res.json(post);
    } catch (err) {
      res.status(404).json({ error: err.message });
    }
  });

  // Create a new post
  app.post("/api/courses/:courseId/posts", async (req, res) => {
    try {
      const postData = { ...req.body, course: req.params.courseId };
      const newPost = await dao.createPost(postData);
      res.status(201).json(newPost);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Update a post
  app.put("/api/posts/:postId", async (req, res) => {
    try {
      const updatedPost = await dao.updatePost(req.params.postId, req.body);
      res.json(updatedPost);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Delete a post
  app.delete("/api/posts/:postId", async (req, res) => {
    try {
      const result = await dao.deletePost(req.params.postId);
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Increment view count
  app.post("/api/posts/:postId/view", async (req, res) => {
    try {
      const { userId } = req.body;
      if (!userId) {
        return res.status(400).json({ error: "userId is required" });
      }
      const post = await dao.incrementViews(req.params.postId, userId);
      res.json(post);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Add an answer to a post
  app.post("/api/posts/:postId/answers", async (req, res) => {
    try {
      const { answerId, isInstructor } = req.body;
      if (!answerId) {
        return res.status(400).json({ error: "answerId is required" });
      }
      const post = await dao.addAnswerToPost(req.params.postId, answerId, isInstructor || false);
      res.json(post);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Remove an answer from a post
  app.delete("/api/posts/:postId/answers/:answerId", async (req, res) => {
    try {
      const { isInstructor } = req.query;
      const post = await dao.removeAnswerFromPost(
        req.params.postId,
        req.params.answerId,
        isInstructor === 'true'
      );
      res.json(post);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Add a discussion to a post
  app.post("/api/posts/:postId/discussions/:discussionId", async (req, res) => {
    try {
      const post = await dao.addDiscussionToPost(req.params.postId, req.params.discussionId);
      res.json(post);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // Remove a discussion from a post
  app.delete("/api/posts/:postId/discussions/:discussionId", async (req, res) => {
    try {
      const post = await dao.removeDiscussionFromPost(req.params.postId, req.params.discussionId);
      res.json(post);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
}