import express from "express";
import {
  addCourse,
  getAllCourses,
  getCoursesByStream,
} from "../controllers/courseController.js";

const router = express.Router();

router.post("/", addCourse); // admin later
router.get("/", getAllCourses);
router.get("/stream/:stream", getCoursesByStream);

export default router;
