import mongoose from "mongoose";
import model from "./model.js";
import { v4 as uuidv4 } from "uuid";

export default function RepliesDao() {
  // Find all replies for a discussion
  const findRepliesByDiscussion = async (discussionId) => {
    const replies = await model
      .find({ discussionId })
      .sort({ createdAt: 1 })
      .lean();
    return replies;
  };

  // Find a single reply by ID
  const findReplyById = async (replyId) => {
    const reply = await model.findById(replyId).lean();
    return reply;
  };

  // Create a new reply
  const createReply = async (replyData) => {
    const newReply = new model({
      _id: uuidv4(),
      discussionId: replyData.discussionId,
      parentReplyId: replyData.parentReplyId || null,
      authorId: replyData.authorId,
      authorName: replyData.authorName,
      authorRole: replyData.authorRole,
      content: replyData.content,
    });
    await newReply.save();
    return newReply;
  };

  // Update a reply
  const updateReply = async (replyId, updates) => {
    const reply = await model.findByIdAndUpdate(
      replyId,
      { ...updates, updatedAt: new Date() },
      { new: true }
    );
    return reply;
  };

  // Delete a reply
  const deleteReply = async (replyId) => {
    await model.findByIdAndDelete(replyId);
    return { success: true };
  };

  return {
    findRepliesByDiscussion,
    findReplyById,
    createReply,
    updateReply,
    deleteReply,
  };
}