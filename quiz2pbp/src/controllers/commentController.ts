import { Request, Response } from "express";
import { commentService } from "../services/commentService";

export const commentController = {
  getAll: (req: Request, res: Response) => {
    const { postId } = req.query;
    res.json(commentService.getAll(postId as string));
  },
  create: (req: Request, res: Response) => res.json(commentService.create(req.body)),
};
