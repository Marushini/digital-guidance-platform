import College from "../models/College.js";

// 🔹 Add College
export const addCollege = async (req, res) => {
  try {
    const college = await College.create(req.body);
    res.status(201).json(college);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 🔹 Get Colleges by District
export const getCollegesByDistrict = async (req, res) => {
  const { district } = req.params;

  const colleges = await College.find({ district }).populate("coursesOffered");
  res.json(colleges);
};
