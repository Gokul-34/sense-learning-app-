import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    provider: { type: String, required: true },
    category: { type: String, required: true },
    bannerClass: { type: String, required: true },
    level: { type: String, required: true },
    duration: { type: String, required: true },
    rating: { type: String, default: "4.8" },
    summary: { type: String, required: true },
    description: { type: String, required: true },
    skills: { type: [String], default: [] },
    lessons: { type: [String], default: [] }
  },
  { timestamps: true }
);

export default mongoose.model("Course", courseSchema, "courses");
