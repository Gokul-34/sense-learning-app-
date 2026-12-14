import mongoose from "mongoose";

const activityItemSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    time: { type: String, required: true }
  },
  { _id: false }
);

const learnerSchema = new mongoose.Schema(
  {
    name: { type: String, default: "Ajay Kumar" },
    role: { type: String, default: "Lifelong Learner" },
    email: { type: String, default: "ajay@sense.edu" },
    avatarGradient: {
      type: String,
      default: "linear-gradient(135deg, #2563eb, #7c3aed)"
    },
    dailyGoal: { type: String, default: "30 min/day" },
    focusTrack: { type: String, default: "All" },
    signedIn: { type: Boolean, default: true },
    theme: { type: String, enum: ["light", "dark"], default: "light" },
    enrolledIds: { type: [String], default: [] },
    progressMap: { type: mongoose.Schema.Types.Mixed, default: {} },
    activityLog: { type: [activityItemSchema], default: [] }
  },
  { timestamps: true, minimize: false }
);

export default mongoose.model("Learner", learnerSchema, "learners");
