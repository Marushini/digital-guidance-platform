import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import collegeRoutes from "./routes/collegeRoutes.js";
import recommendationRoutes from "./routes/recommendationRoutes.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/colleges", collegeRoutes);
app.use("/api/recommendations", recommendationRoutes);
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("Digital Guidance Platform API is running");
});

export default app;
