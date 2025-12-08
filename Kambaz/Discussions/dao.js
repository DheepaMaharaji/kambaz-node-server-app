import mongoose from "mongoose";
import model from "./model.js";
import replyModel from "../Replies/model.js";
import postModel from "../Posts/model.js";
import { v4 as uuidv4 } from "uuid";

export default function DiscussionsDao() {
  // Find all discussions for a post
  const findDiscussionsByPost = async (postId) => {
    const discussions = await model
      .find({ postId })
      .sort({ createdAt: -1 })
      .lean();
    
    // Get replies for each discussion
    for (let discussion of discussions) {
      const replies = await replyModel
        .find({ discussionId: discussion._id })
        .sort({ createdAt: 1 })
        .lean();
      discussion.replies = replies;
    }
    
    return discussions;
  };

  // Find a single discussion by ID
  const findDiscussionById = async (discussionId) => {
    const discussion = await model.findById(discussionId).lean();
    if (discussion) {
      const replies = await replyModel
        .find({ discussionId })
        .sort({ createdAt: 1 })
        .lean();
      discussion.replies = replies;
    }
    return discussion;
  };

  // Create a new discussion
  const createDiscussion = async (discussionData) => {
    const newDiscussion = new model({
      _id: uuidv4(),
      postId: discussionData.postId,
      authorId: discussionData.authorId,
      authorName: discussionData.authorName,
      authorRole: discussionData.authorRole,
      content: discussionData.content,
      isResolved: false,
    });
    await newDiscussion.save();
    
    // Add discussion to post
    const post = await postModel.findById(discussionData.postId);
    if (post) {
      post.discussions.push(newDiscussion._id);
      await post.save();
    }
    
    newDiscussion.replies = [];
    return newDiscussion;
  };

  // Update a discussion
  const updateDiscussion = async (discussionId, updates) => {
    const discussion = await model.findByIdAndUpdate(
      discussionId,
      { ...updates, updatedAt: new Date() },
      { new: true }
    );
    return discussion;
  };

  // Toggle discussion resolved status
  const toggleResolved = async (discussionId) => {
    const discussion = await model.findById(discussionId);
    if (!discussion) return null;
    
    discussion.isResolved = !discussion.isResolved;
    await discussion.save();
    return discussion;
  };

  // Delete a discussion (and all its replies)
  const deleteDiscussion = async (discussionId) => {
    const discussion = await model.findById(discussionId);
    if (!discussion) return { success: false };

    // Remove discussion from post
    const post = await postModel.findById(discussion.postId);
    if (post) {
      post.discussions = post.discussions.filter(id => id !== discussionId);
      await post.save();
    }

    // Delete all replies
    await replyModel.deleteMany({ discussionId });
    
    // Delete the discussion
    await model.findByIdAndDelete(discussionId);
    return { success: true };
  };

  return {
    findDiscussionsByPost,
    findDiscussionById,
    createDiscussion,
    updateDiscussion,
    toggleResolved,
    deleteDiscussion,
  };
}