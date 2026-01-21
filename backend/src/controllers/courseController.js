import Course from "../models/Course.js";

// 🔹 Add Course (Admin - future)
export const addCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 🔹 Get All Courses
export const getAllCourses = async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
};

// 🔹 Get Courses by Stream
export const getCoursesByStream = async (req, res) => {
  const { stream } = req.params;
  const courses = await Course.find({ stream });
  res.json(courses);
};
