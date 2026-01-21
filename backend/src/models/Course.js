import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true, // B.Sc Physics, B.A Economics
    },

    stream: {
      type: String,
      enum: ["Arts", "Science", "Commerce", "Vocational"],
      required: true,
    },

    duration: {
      type: String, // 3 Years
      default: "3 Years",
    },

    eligibility: {
      type: String, // 12th Science, Any Stream, etc.
    },

    careers: [
      {
        type: String, // Teacher, Analyst, Govt Exams, etc.
      },
    ],

    higherStudies: [
      {
        type: String, // M.Sc, MBA, PhD
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Course", courseSchema);
