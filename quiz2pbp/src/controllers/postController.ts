import { Request, Response } from "express";
import { postService } from "../services/postService";

export const postController = {
  getAll: (req: Request, res: Response) => res.json({ data: postService.getAll() }),
  getById: (req: Request, res: Response) => res.json({ data: postService.getById(req.params.id) }),
  create: (req: Request, res: Response) => res.json({ data: postService.create(req.body) }),
  delete: (req: Request, res: Response) => res.json({ data: postService.delete(req.params.id) }),
};
