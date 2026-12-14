import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import Course from "./models/Course.js";
import LearningPath from "./models/LearningPath.js";
import Learner from "./models/Learner.js";
import aiRouter from "./routes/ai.js";

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/senseDB";

app.use(cors());
app.use(express.json());
app.use("/api/ai", aiRouter);

function formatTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function appendActivity(learner, text) {
  if (!text) return;
  const next = [{ text, time: formatTime() }, ...(learner.activityLog || [])].slice(0, 10);
  learner.activityLog = next;
}

async function getOrCreateLearner() {
  let learner = await Learner.findOne();
  if (!learner) {
    learner = await Learner.create({});
  }
  return learner;
}

app.get("/api/health", (_req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.json({ ok: connected, db: mongoose.connection.name || "senseDB" });
});

app.get("/api/courses", async (_req, res) => {
  try {
    const courses = await Course.find().lean();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: "Failed to load courses", details: err.message });
  }
});

app.get("/api/courses/:id", async (req, res) => {
  try {
    const course = await Course.findOne({ id: req.params.id }).lean();
    if (!course) return res.status(404).json({ error: "Course not found" });
    res.json(course);
  } catch (err) {
    res.status(500).json({ error: "Failed to load course", details: err.message });
  }
});

app.get("/api/paths", async (_req, res) => {
  try {
    const paths = await LearningPath.find().lean();
    res.json(paths);
  } catch (err) {
    res.status(500).json({ error: "Failed to load learning paths", details: err.message });
  }
});

app.get("/api/learner", async (_req, res) => {
  try {
    const learner = await getOrCreateLearner();
    res.json(learner);
  } catch (err) {
    res.status(500).json({ error: "Failed to load learner", details: err.message });
  }
});

app.put("/api/learner/profile", async (req, res) => {
  try {
    const learner = await getOrCreateLearner();
    const allowedFields = [
      "name",
      "role",
      "email",
      "avatarGradient",
      "dailyGoal",
      "focusTrack",
      "signedIn",
      "theme"
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        learner[field] = req.body[field];
      }
    });

    if (req.body.activityText) {
      appendActivity(learner, req.body.activityText);
    }

    await learner.save();
    res.json(learner);
  } catch (err) {
    res.status(500).json({ error: "Failed to update learner profile", details: err.message });
  }
});

app.post("/api/learner/enroll", async (req, res) => {
  try {
    const { courseId } = req.body;
    if (!courseId) return res.status(400).json({ error: "courseId is required" });

    const learner = await getOrCreateLearner();
    const course = await Course.findOne({ id: courseId }).lean();
    const title = course ? course.title : courseId;

    const current = Array.isArray(learner.enrolledIds) ? learner.enrolledIds : [];
    const exists = current.includes(courseId);

    learner.enrolledIds = exists
      ? current.filter((id) => id !== courseId)
      : [...current, courseId];

    appendActivity(
      learner,
      exists ? `Removed "${title}" from My Learning` : `Enrolled in "${title}"`
    );

    await learner.save();
    res.json({
      enrolled: !exists,
      enrolledIds: learner.enrolledIds,
      activityLog: learner.activityLog
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to update enrollment", details: err.message });
  }
});

app.post("/api/learner/progress", async (req, res) => {
  try {
    const { courseId, lessonIndex } = req.body;
    if (!courseId || typeof lessonIndex !== "number") {
      return res.status(400).json({ error: "courseId and numeric lessonIndex are required" });
    }

    const learner = await getOrCreateLearner();
    const course = await Course.findOne({ id: courseId }).lean();
    const lessonName =
      course && course.lessons[lessonIndex]
        ? course.lessons[lessonIndex]
        : `Lesson ${lessonIndex + 1}`;

    const map = learner.progressMap && typeof learner.progressMap === "object"
      ? { ...learner.progressMap }
      : {};
    const list = Array.isArray(map[courseId]) ? [...map[courseId]] : [];
    const pos = list.indexOf(lessonIndex);

    if (pos === -1) list.push(lessonIndex);
    else list.splice(pos, 1);

    map[courseId] = list;
    learner.progressMap = map;
    learner.markModified("progressMap");

    if (pos === -1 && !learner.enrolledIds.includes(courseId)) {
      learner.enrolledIds = [...learner.enrolledIds, courseId];
    }

    if (pos === -1) {
      const total = course ? course.lessons.length : 0;
      if (total > 0 && list.length === total) {
        appendActivity(learner, `Completed course "${course.title}"!`);
      } else {
        appendActivity(learner, `Completed "${lessonName}"`);
      }
    }

    await learner.save();
    res.json({
      completedNow: pos === -1,
      progressMap: learner.progressMap,
      enrolledIds: learner.enrolledIds,
      activityLog: learner.activityLog
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to update lesson progress", details: err.message });
  }
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log(`Connected to MongoDB: ${MONGO_URI}`);
    app.listen(PORT, () => {
      console.log(`Express API running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
