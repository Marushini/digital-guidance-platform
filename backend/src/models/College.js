import mongoose from "mongoose";

const collegeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    district: {
      type: String,
      required: true,
    },

    state: {
      type: String,
      required: true,
    },

    coursesOffered: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
      },
    ],

    facilities: {
      hostel: Boolean,
      library: Boolean,
      lab: Boolean,
      internet: Boolean,
    },

    medium: {
      type: String, // English / Tamil / Hindi
    },
  },
  { timestamps: true }
);

export default mongoose.model("College", collegeSchema);
