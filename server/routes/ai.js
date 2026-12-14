import express from "express";
import OpenAI from "openai";
import Course from "../models/Course.js";

const router = express.Router();

function getOpenAIClient() {
  const key = process.env.OPENAI_API_KEY;
  if (!key || key === "your_openai_api_key_here") return null;
  return new OpenAI({ apiKey: key });
}

function getGeminiKey() {
  const key = process.env.GEMINI_API_KEY;
  if (!key || key === "your_gemini_api_key_here") return null;
  return key;
}

async function callOpenAI(messages, { maxTokens = 500 } = {}) {
  const openai = getOpenAIClient();
  if (!openai) return null;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages,
      max_tokens: maxTokens
    });
    return {
      text: completion.choices?.[0]?.message?.content || "",
      mode: "Live OpenAI API (gpt-4o-mini)"
    };
  } catch (err) {
    console.error("OpenAI API Error:", err.message);
    return {
      error: err.message,
      text: null,
      mode: "Demo Fallback (OpenAI error)"
    };
  }
}

async function callGemini(prompt) {
  const apiKey = getGeminiKey();
  if (!apiKey) return null;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data?.error?.message || `HTTP ${response.status}`);
    }
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    return { text, mode: "Live Gemini API (gemini-2.5-flash)" };
  } catch (err) {
    console.error("Gemini API Error:", err.message);
    return {
      error: err.message,
      text: null,
      mode: "Demo Fallback (Gemini error)"
    };
  }
}

// Status endpoint (never exposes raw keys)
router.get("/status", (_req, res) => {
  res.json({
    openaiConfigured: Boolean(getOpenAIClient()),
    geminiConfigured: Boolean(getGeminiKey()),
    defaultModel: "gpt-4o-mini"
  });
});

// 1. OpenAI vs Gemini API Comparison
router.post("/compare", async (req, res) => {
  const { prompt = "", provider = "openai" } = req.body || {};
  const cleanPrompt = String(prompt).trim();
  if (!cleanPrompt) return res.status(400).json({ error: "prompt is required" });

  const live =
    provider === "gemini"
      ? await callGemini(cleanPrompt)
      : await callOpenAI([{ role: "user", content: cleanPrompt }]);

  if (live && live.text) {
    return res.json({ text: live.text, mode: live.mode });
  }

  const demoText =
    provider === "gemini"
      ? `[Gemini 2.5 Flash Demo]\nPrompt received: "${cleanPrompt}"\n\nGemini API generates fast responses using generateContent().`
      : `[OpenAI gpt-4o-mini Demo]\nPrompt received: "${cleanPrompt}"\n\nOpenAI API uses chat.completions.create() with role-based messages (system, user, assistant).`;

  res.json({
    text: live?.error ? `${demoText}\n\n(Note: ${live.error})` : demoText,
    mode: live?.mode || "Demo Mode"
  });
});

// 2. Prompt Engineering (Old/Vague vs Next/Structured)
router.post("/prompt-compare", async (req, res) => {
  const { topic = "React useEffect Hook", style = "next" } = req.body || {};
  const cleanTopic = String(topic).trim() || "React useEffect Hook";

  const oldPrompt = `Explain ${cleanTopic}`;
  const nextPrompt = `Act as a friendly computer science mentor. Explain "${cleanTopic}" in 3 simple bullet points for a beginner student, and give 1 real-world analogy. Keep it under 90 words.`;
  const chosenPrompt = style === "old" ? oldPrompt : nextPrompt;

  const live = await callOpenAI([{ role: "user", content: chosenPrompt }]);
  if (live && live.text) {
    return res.json({ promptUsed: chosenPrompt, output: live.text, mode: live.mode });
  }

  const demoOutput =
    style === "old"
      ? `${cleanTopic} is a concept used in modern software development where systems process data and automate workflows depending on project requirements and scale.`
      : `Here is ${cleanTopic} made simple:\n• Core Idea: Like a smart waiter taking your order to the kitchen and bringing food back.\n• Why it matters: Keeps UI and data synchronized cleanly.\n• Analogy: Think of it like an automatic doorbell that rings only when someone arrives.`;

  res.json({
    promptUsed: chosenPrompt,
    output: demoOutput,
    mode: live?.mode || "Demo Mode"
  });
});

// 3. AI Study Chatbot
router.post("/chat", async (req, res) => {
  const { message = "", history = [] } = req.body || {};
  const cleanMsg = String(message).trim();
  if (!cleanMsg) return res.status(400).json({ error: "message is required" });

  const messages = [
    {
      role: "system",
      content:
        "You are Sense AI, a friendly, concise coding and study tutor inside the Sense online learning platform (React, Node.js, Express, MongoDB, Data Science, Design)."
    },
    ...history
      .slice(-8)
      .filter((m) => m && m.text)
      .map((m) => ({
        role: m.role === "user" ? "user" : "assistant",
        content: String(m.text)
      })),
    { role: "user", content: cleanMsg }
  ];

  const live = await callOpenAI(messages);
  if (live && live.text) {
    return res.json({ reply: live.text, mode: live.mode });
  }

  res.json({
    reply: `Great question about "${cleanMsg}"! In Sense, your React frontend sends a POST request to /api/ai/chat, and Express forwards the conversation history to OpenAI gpt-4o-mini so it keeps context.`,
    mode: live?.mode || "Demo Mode"
  });
});

// 4. AI Content Generation
router.post("/generate-content", async (req, res) => {
  const { contentType = "Study Notes", topic = "Express Middleware" } = req.body || {};
  const cleanTopic = String(topic).trim() || "Express Middleware";

  const live = await callOpenAI([
    {
      role: "system",
      content: "You write crisp, practical educational content for learners."
    },
    {
      role: "user",
      content: `Generate a clean, ready-to-use ${contentType} about "${cleanTopic}". Keep it concise and structured.`
    }
  ]);

  if (live && live.text) {
    return res.json({ content: live.text, mode: live.mode });
  }

  const templates = {
    "Study Notes": `Quick Study Notes: ${cleanTopic}\n1. Core Idea: Essential building block in modern web apps.\n2. Why It Matters: Improves clarity, reuse, and maintainability.\n3. Study Tip: Trace how inputs flow from UI to API and database.`,
    "LinkedIn Post": `Just explored ${cleanTopic} while building on Sense!\n\nConnecting React, Express, MongoDB, and OpenAI makes full-stack learning click faster. #WebDev #React #NodeJS #AI`,
    "Email Draft": `Subject: Summary & Notes on ${cleanTopic}\n\nHi Team,\n\nHere is a quick overview of ${cleanTopic} and how we can apply it in our project.\n\nBest regards,`
  };

  res.json({
    content: templates[contentType] || templates["Study Notes"],
    mode: live?.mode || "Demo Mode"
  });
});

// 5. AI-Powered Semantic Search over Sense Courses (MongoDB + fallback)
router.post("/search", async (req, res) => {
  const { query = "", fallbackCourses = [] } = req.body || {};
  const cleanQuery = String(query).trim();
  if (!cleanQuery) return res.status(400).json({ error: "query is required" });

  let catalog = [];
  try {
    catalog = await Course.find().lean();
  } catch {
    catalog = [];
  }
  if (catalog.length === 0 && Array.isArray(fallbackCourses)) {
    catalog = fallbackCourses;
  }

  const compactCatalog = catalog.map((c) => ({
    id: c.id,
    title: c.title,
    category: c.category,
    skills: c.skills,
    summary: c.summary
  }));

  const live = await callOpenAI([
    {
      role: "system",
      content: "You match learner search intent to a course catalog. Return ONLY a JSON array of matching course id strings."
    },
    {
      role: "user",
      content: `Courses: ${JSON.stringify(compactCatalog)}\nUser searched: "${cleanQuery}"\nReturn ONLY a JSON array of matching course IDs ordered by relevance (e.g. ["html-css-basics"]).`
    }
  ]);

  if (live && live.text) {
    try {
      const cleaned = live.text.replace(/```json|```/g, "").trim();
      const ids = JSON.parse(cleaned);
      if (Array.isArray(ids)) {
        const matched = ids
          .map((id) => catalog.find((c) => c.id === id))
          .filter(Boolean);
        return res.json({ results: matched, mode: live.mode });
      }
    } catch {
      // Fall back to keyword/intent matching below
    }
  }

  const q = cleanQuery.toLowerCase();
  const results = catalog.filter(
    (c) =>
      c.title.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.summary.toLowerCase().includes(q) ||
      (Array.isArray(c.skills) && c.skills.some((s) => s.toLowerCase().includes(q)))
  );

  res.json({
    results: results.length ? results : catalog.slice(0, 3),
    mode: live?.mode || "Demo Mode (Keyword Fallback)"
  });
});

// 6. AI Form Assistance
router.post("/form-assist", async (req, res) => {
  const { roughNotes = "" } = req.body || {};
  const cleanNotes = String(roughNotes).trim();
  if (!cleanNotes) return res.status(400).json({ error: "roughNotes is required" });

  const live = await callOpenAI([
    {
      role: "system",
      content:
        'Extract structured learner profile fields from rough notes. Return ONLY valid JSON with exact keys: "fullName", "role", "skills", "bio".'
    },
    { role: "user", content: cleanNotes }
  ]);

  if (live && live.text) {
    try {
      const cleaned = live.text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(cleaned);
      return res.json({ fields: parsed, mode: live.mode });
    } catch {
      // Fall through to demo extraction
    }
  }

  res.json({
    fields: {
      fullName: cleanNotes.match(/([A-Z][a-z]+ [A-Z][a-z]+)/)?.[0] || "Ajay Kumar",
      role: cleanNotes.toLowerCase().includes("frontend")
        ? "Frontend Developer"
        : "Full-Stack Learner",
      skills: "React, Node.js, Express, MongoDB",
      bio: `Motivated learner building modern web apps. (${cleanNotes.slice(0, 70)})`
    },
    mode: live?.mode || "Demo Mode"
  });
});

export default router;
