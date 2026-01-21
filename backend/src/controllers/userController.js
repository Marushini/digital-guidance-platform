import User from "../models/User.js";

// 🔹 Get Logged-in User Profile
export const getUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select("-password");

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
};

// 🔹 Update User Interests (used for recommendations)
export const updateUserInterests = async (req, res) => {
  const { interests } = req.body;

  const user = await User.findById(req.user._id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.interests = interests;
  await user.save();

  res.json({
    message: "Interests updated successfully",
    interests: user.interests,
  });
};
