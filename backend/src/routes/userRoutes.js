import express from "express";
import {
  getUserProfile,
  updateUserInterests,
} from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protected routes
router.get("/profile", protect, getUserProfile);
router.put("/interests", protect, updateUserInterests);

export default router;
