import express from "express";
import { generateImage } from "../controller/imageController.js";
import protect from "../Middleware/authMiddleware.js";

const router = express.Router();

router.post("/generate", protect, generateImage);
export default router;