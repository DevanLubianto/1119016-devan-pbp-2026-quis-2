import express from "express";
import cors from "cors";
import postRoutes from "./routes/postRoutes";
import commentRoutes from "./routes/commentRoutes";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/post", postRoutes);
app.use("/api/post-comment", commentRoutes);

export default app;
