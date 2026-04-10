import { Router } from "express";
import { commentController } from "../controllers/commentController";

const router = Router();
router.get("/", commentController.getAll);
router.post("/", commentController.create);

export default router;
