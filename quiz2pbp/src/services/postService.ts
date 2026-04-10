import { posts } from "../repositories/postRepository";
import { comments } from "../repositories/commentRepository";
import { v4 as uuidv4 } from "uuid";

export const postService = {
  getAll: () => posts.filter(p => !p.deletedAt),

  getById: (id: string) => {
    const post = posts.find(p => p.id === id && !p.deletedAt);
    if (!post) return null;
    const postComments = comments.filter(c => c.postId === id && !c.deletedAt);
    return { ...post, comments: postComments };
  },

  create: (data: any) => {
    const now = new Date().toISOString();
    const newPost = { id: uuidv4(), ...data, createdAt: now, updatedAt: now, deletedAt: null };
    posts.push(newPost);
    return newPost;
  },

  delete: (id: string) => {
    const post = posts.find(p => p.id === id);
    if (!post) return null;
    post.deletedAt = new Date().toISOString();
    comments.forEach(c => { if (c.postId === id) c.deletedAt = new Date().toISOString(); });
    return post;
  }
};
