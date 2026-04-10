import { Router } from "express";
import { postController } from "../controllers/postController";

const router = Router();
router.get("/", postController.getAll);
router.get("/:id", postController.getById);
router.post("/", postController.create);
router.delete("/:id", postController.delete);

export default router;
