import Course from "../models/Course.js";
import { recommendCourses } from "../utils/recommendationEngine.js";

export const getRecommendations = async (req, res) => {
  const user = req.user;

  const courses = await Course.find();
  const recommendations = recommendCourses(
    user.classLevel,
    user.interests,
    courses
  );

  res.json({
    student: user.name,
    recommendations,
  });
};
