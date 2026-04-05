

import express from "express";
import { registerUser, updateProfile, loginUser, deleteUser, getUserProfile, listUsers } from "../controller/user.js";
import protect from "../Middleware/authMiddleware.js";
import isAdmin from "../Middleware/adminMiddleware.js";


const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

//protected user rooutes
router.get("/profile", protect, getUserProfile);
router.put("/update", protect, updateProfile);
// router.delete("/delete", protect, deleteUser);

// admin only
router.get("/",protect, isAdmin, listUsers);
router.delete("/delete/:id", protect, isAdmin, deleteUser);

export default router;