import mongoose from "mongoose";

const learningPathSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    bannerClass: { type: String, required: true },
    tag: { type: String, required: true },
    summary: { type: String, required: true },
    courseIds: { type: [String], default: [] }
  },
  { timestamps: true }
);

export default mongoose.model("LearningPath", learningPathSchema, "learningpaths");
