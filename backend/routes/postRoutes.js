import express from "express";
import { createPost, getUserPosts, deletePost} from "../controller/postController.js";
// import { getRecommendedPosts } from "../controller/postController.js";
import protect from "../Middleware/authMiddleware.js"; 


const router = express.Router();

router.post("/", protect, createPost);
router.get("/", protect, getUserPosts);
router.delete("/:id", protect, deletePost);
// router.put("/:id", protect, updatePost);
// router.get("/recommendations", protect, getRecommendedPosts);

export default router;