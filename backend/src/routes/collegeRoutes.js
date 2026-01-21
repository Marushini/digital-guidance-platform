import express from "express";
import {
  addCollege,
  getCollegesByDistrict,
} from "../controllers/collegeController.js";

const router = express.Router();

router.post("/", addCollege);
router.get("/:district", getCollegesByDistrict);

export default router;
