import mongoose from "mongoose";
import model from "./model.js";
import courseModel from "../Courses/model.js";
import folderModel from "../Folder/model.js";
import AnswerModel from "../Answers/model.js"
import DiscussionModel from "../Discussions/model.js";
import { v4 as uuidv4 } from "uuid";

export default function PostsDao() {
  // Create a new post
  async function createPost(postData) {
    const newPost = new model({
      _id: uuidv4(),
      title: postData.title,
      content: postData.content,
      author: postData.author,
      authorRole: postData.authorRole,
      course: postData.course,
      type: postData.type || "question",
      to: postData.to || "Entire Class",
      users: postData.users || [],
      folder: postData.folder,
      views: 0,
      readByUserIds: [], 
      studentAnswers: [],
      instructorAnswers: [],
    });

    await newPost.save();
    return newPost;
  }

  // Find all posts for a specific course
  async function findPostsByCourse(courseId) {
    const posts = await model
      .find({ course: courseId })
      .populate("author", "username firstName lastName role")
      .populate("folder", "name color")
      .sort({ createdAt: -1 })
      .lean();
    
    console.log("findPostsByCourse output for courseId", courseId, ":", posts);
    return posts;
  }

  // Find all posts visible to a specific user in a course
  async function findVisiblePostsForUser(courseId, userId, userRole) {
    let query = { course: courseId };

    // If user is not a faculty member, filter by visibility
    if (userRole !== "FACULTY") {
      query.$or = [
        { to: "Entire Class" },
        { author: userId },
        { to: "Individual Students/Instructors", users: userId },
      ];
    }

    const posts = await model
      .find(query)
      .populate("author", "username firstName lastName role")
      .populate("folder", "name color")
      .sort({ createdAt: -1 })
      .lean();

    return posts;
  }

  // Find a single post by ID
  async function findPostById(postId) {
    const post = await model
      .findById(postId)
      .populate("author", "username firstName lastName role")
      .populate("folder", "name color")
      .populate("users", "username firstName lastName")
      .populate("studentAnswers")
      .populate("instructorAnswers")
      .populate("discussions") 
      .lean();

    if (!post) {
      throw new Error("Post not found");
    }

    return post;
  }

  // Update a post
  async function updatePost(postId, updates) {
    const post = await model.findByIdAndUpdate(
      postId,
      { ...updates, updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!post) {
      throw new Error("Post not found");
    }

    return post;
  }

  // Delete a post
  async function deletePost(postId) {
    await model.findByIdAndDelete(postId);
    return { success: true };
  }

  // Increment view count for a post
  async function incrementViews(postId, userId) {
    const post = await model.findById(postId);
    
    if (!post) {
      throw new Error("Post not found");
    }

    // Check if user already viewed this post
    if (!post.readByUserIds.includes(userId)) {
      post.views += 1;
      post.readByUserIds.push(userId);
      
      const updatedPost = await model.findByIdAndUpdate(
        postId,
        { 
          views: post.views,
          readByUserIds: post.readByUserIds
        },
        { new: true }
      );
      return updatedPost;
    }

    return post;
  }

  // Find posts by type (question, note, poll)
  async function findPostsByType(courseId, type) {
    const posts = await model
      .find({ course: courseId, type })
      .populate("author", "username firstName lastName role")
      .populate("folder", "name color")
      .sort({ createdAt: -1 })
      .lean();

    return posts;
  }

  // Find posts by folder(s)
  async function findPostsByFolder(courseId, folderIds) {
    const posts = await model
      .find({ course: courseId, folder: { $in: folderIds } })
      .populate("author", "username firstName lastName role")
      .populate("folder", "name color")
      .sort({ createdAt: -1 })
      .lean();

    return posts;
  }

  // Find posts by author
  async function findPostsByAuthor(courseId, authorId) {
    const posts = await model
      .find({ course: courseId, author: authorId })
      .populate("author", "username firstName lastName role")
      .populate("folder", "name color")
      .sort({ createdAt: -1 })
      .lean();

    return posts;
  }

  // Search posts by title or content
  async function searchPosts(courseId, searchQuery) {
    const posts = await model
      .find({
        course: courseId,
        $or: [
          { title: { $regex: searchQuery, $options: "i" } },
          { content: { $regex: searchQuery, $options: "i" } },
        ],
      })
      .populate("author", "username firstName lastName role")
      .populate("folder", "name color")
      .sort({ createdAt: -1 })
      .lean();

    return posts;
  }

  // Add an answer to a post
  async function addAnswerToPost(postId, answerId, isInstructor) {
    const post = await model.findById(postId);
    
    if (!post) {
      throw new Error("Post not found");
    }

    if (isInstructor) {
      post.instructorAnswers.push(answerId);
    } else {
      post.studentAnswers.push(answerId);
    }

    const updatedPost = await model.findByIdAndUpdate(
      postId,
      { 
        instructorAnswers: post.instructorAnswers,
        studentAnswers: post.studentAnswers
      },
      { new: true }
    );

    return updatedPost;
  }

  // Remove an answer from a post
  async function removeAnswerFromPost(postId, answerId, isInstructor) {
    const post = await model.findById(postId);
    
    if (!post) {
      throw new Error("Post not found");
    }

    if (isInstructor) {
      post.instructorAnswers = post.instructorAnswers.filter(
        (_id) => _id !== answerId
      );
    } else {
      post.studentAnswers = post.studentAnswers.filter(
        (_id) => _id !== answerId
      );
    }

    const updatedPost = await model.findByIdAndUpdate(
      postId,
      { 
        instructorAnswers: post.instructorAnswers,
        studentAnswers: post.studentAnswers
      },
      { new: true }
    );

    return updatedPost;
  }

  // Get posts with filters (comprehensive query)
  async function getPostsWithFilters(filters) {
    const {
      courseId,
      userId,
      userRole,
      type,
      folderIds,
      authorId,
      searchQuery,
      limit = 50,
      skip = 0,
    } = filters;

    let query = { course: courseId };

    // Visibility filter
    if (userRole !== "FACULTY") {
      query.$or = [
        { to: "Entire Class" },
        { author: userId },
        { to: "Individual Students/Instructors", users: userId },
      ];
    }

    // Type filter
    if (type) {
      query.type = type;
    }

    // Folder filter
    if (folderIds && folderIds.length > 0) {
      query.folder = { $in: folderIds };
    }

    // Author filter
    if (authorId) {
      query.author = authorId;
    }

    // Search filter
    if (searchQuery) {
      query.$and = query.$and || [];
      query.$and.push({
        $or: [
          { title: { $regex: searchQuery, $options: "i" } },
          { content: { $regex: searchQuery, $options: "i" } },
        ],
      });
    }

    const posts = await model
      .find(query)
      .populate("author", "username firstName lastName role")
      .populate("folder", "name color")
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip(skip)
      .lean();

    return posts;
  }

  // Get post count for a course
  async function getPostCount(courseId, filters = {}) {
    let query = { course: courseId };

    if (filters.type) {
      query.type = filters.type;
    }

    if (filters.folderIds && filters.folderIds.length > 0) {
      query.folder = { $in: filters.folderIds };
    }

    const count = await model.countDocuments(query);
    return count;
  }

  // Add a discussion to a post
  async function addDiscussionToPost(postId, discussionId) {
    const post = await model.findById(postId);
    
    if (!post) {
      throw new Error("Post not found");
    }

    post.discussions.push(discussionId);

    const updatedPost = await model.findByIdAndUpdate(
      postId,
      { 
        discussions: post.discussions
      },
      { new: true }
    );

    return updatedPost;
  }

  // Remove a discussion from a post
  async function removeDiscussionFromPost(postId, discussionId) {
    const post = await model.findById(postId);
    
    if (!post) {
      throw new Error("Post not found");
    }

    post.discussions = post.discussions.filter(
      (id) => id !== discussionId
    );

    const updatedPost = await model.findByIdAndUpdate(
      postId,
      { 
        discussions: post.discussions
      },
      { new: true }
    );

    return updatedPost;
  }

  const findPostsByQuery = async (query) => {
    return await model.find(query).sort({ createdAt: -1 });
  };

  return {
    createPost,
    findPostsByCourse,
    findVisiblePostsForUser,
    findPostById,
    updatePost,
    deletePost,
    incrementViews,
    findPostsByType,
    findPostsByFolder,
    findPostsByAuthor,
    searchPosts,
    addAnswerToPost,
    removeAnswerFromPost,
    getPostsWithFilters,
    getPostCount,
    addDiscussionToPost,
    removeDiscussionFromPost,
    findPostsByQuery,
  };
}