import express from "express";
import { generateAIContent } from "../controller/aiController.js";
import protect from "../Middleware/authMiddleware.js";

const router = express.Router();

router.post("/generate", protect, generateAIContent);

export default router;