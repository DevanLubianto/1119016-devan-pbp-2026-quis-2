import { comments } from "../repositories/commentRepository";
import { v4 as uuidv4 } from "uuid";

export const commentService = {
  getAll: (postId?: string) => {
    return postId
      ? comments.filter(c => c.postId === postId && !c.deletedAt)
      : comments.filter(c => !c.deletedAt);
  },

  create: (data: any) => {
    const now = new Date().toISOString();
    const newComment = { id: uuidv4(), ...data, createdAt: now, updatedAt: now, deletedAt: null };
    comments.push(newComment);
    return newComment;
  }
};
