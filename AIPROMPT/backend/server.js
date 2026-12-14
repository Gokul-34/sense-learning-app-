require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenAI } = require('@google/genai');
const OpenAI = require('openai');

const app = express();
app.use(cors());
app.use(express.json());

// Initialize SDKs only if real keys are provided
const hasGemini = process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'your_gemini_api_key_here';
const hasOpenAI = process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here';

const gemini = hasGemini ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }) : null;
const openai = hasOpenAI ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

// Helper function to call either Gemini or OpenAI (with automatic fallback demo response)
async function generateAIResponse(prompt, provider = 'gemini') {
  try {
    if (provider === 'openai' && openai) {
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
      });
      return { text: completion.choices[0].message.content, mode: 'Live OpenAI API' };
    }

    if (provider === 'gemini' && gemini) {
      const response = await gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      return { text: response.text, mode: 'Live Gemini API' };
    }
  } catch (err) {
    console.error('API Error:', err.message);
    return { text: `[API Error: ${err.message}]`, mode: 'Error Fallback' };
  }

  return null; // Signals demo fallback
}

// ---------------------------------------------------------
// 1. OpenAI vs Gemini API Comparison Endpoint
// ---------------------------------------------------------
app.post('/api/compare', async (req, res) => {
  const { prompt, provider } = req.body;
  const live = await generateAIResponse(prompt, provider);
  if (live) return res.json(live);

  // Demo Mode response
  const demoText = provider === 'openai'
    ? `[OpenAI gpt-4o-mini Demo]\nPrompt received: "${prompt}"\n\nOpenAI API uses chat.completions.create() with role-based messages (system, user, assistant).`
    : `[Gemini 2.5 Flash Demo]\nPrompt received: "${prompt}"\n\nGemini API uses ai.models.generateContent() with fast multimodal & long-context support.`;

  res.json({ text: demoText, mode: 'Demo Mode (Add API key in .env for live AI)' });
});

// ---------------------------------------------------------
// 2. Prompt Engineering (Old/Vague Prompt vs Next/Structured Prompt)
// ---------------------------------------------------------
app.post('/api/prompt-compare', async (req, res) => {
  const { topic, style } = req.body;

  const oldPrompt = `Explain ${topic}`;
  const nextPrompt = `Act as a friendly computer science mentor. Explain "${topic}" in 3 simple bullet points for a beginner student, and give 1 real-world analogy. Keep it under 80 words.`;

  const chosenPrompt = style === 'old' ? oldPrompt : nextPrompt;
  const live = await generateAIResponse(chosenPrompt, 'gemini');

  if (live) {
    return res.json({ promptUsed: chosenPrompt, output: live.text, mode: live.mode });
  }

  // Demo Mode response
  const demoOutput = style === 'old'
    ? `${topic} is a concept used in modern software development where systems process data and automate workflows. It involves multiple architectures, protocols, and implementation patterns depending on project requirements and scale.`
    : `Here is ${topic} made simple:\n• Core Idea: Like a smart waiter taking your order to the kitchen and bringing food back.\n• Why it matters: Saves manual work and makes apps feel intelligent.\n• Analogy: Think of it like autocomplete on your phone keyboard, predicting the best next step!`;

  res.json({
    promptUsed: chosenPrompt,
    output: demoOutput,
    mode: 'Demo Mode'
  });
});

// ---------------------------------------------------------
// 3. AI Chatbot Development Endpoint
// ---------------------------------------------------------
app.post('/api/chat', async (req, res) => {
  const { message, history = [] } = req.body;
  const contextText = history.map(m => `${m.role}: ${m.text}`).join('\n');
  const fullPrompt = `You are a helpful coding tutor for React, Node.js, and Express.\nPrevious chat:\n${contextText}\nStudent: ${message}\nTutor:`;

  const live = await generateAIResponse(fullPrompt, 'gemini');
  if (live) return res.json({ reply: live.text, mode: live.mode });

  res.json({
    reply: `Great question about "${message}"! In a Node + Express + React app, the frontend sends a POST request using fetch() to /api/chat, and Express forwards the conversation history to the AI model so it remembers context.`,
    mode: 'Demo Mode'
  });
});

// ---------------------------------------------------------
// 4. AI Content Generation Endpoint
// ---------------------------------------------------------
app.post('/api/generate-content', async (req, res) => {
  const { contentType, topic } = req.body;
  const prompt = `Generate a clean, ready-to-use ${contentType} about "${topic}". Keep it concise and engaging.`;

  const live = await generateAIResponse(prompt, 'gemini');
  if (live) return res.json({ content: live.text, mode: live.mode });

  const templates = {
    'Study Notes': `📌 Quick Study Notes: ${topic}\n1. Definition: Core building block in modern web apps.\n2. Key Advantage: Faster development and cleaner user experience.\n3. Exam Tip: Always remember how client requests map to server routes.`,
    'LinkedIn Post': `🚀 Just built a full-stack project exploring ${topic} using React, Node.js, and Express!\n\nLearning how AI integrates into web apps makes development 10x more exciting. #WebDev #React #NodeJS #AI`,
    'Email Draft': `Subject: Update on ${topic}\n\nHi Team,\n\nI wanted to share a quick update regarding ${topic}. We have completed the initial setup and are ready for review.\n\nBest regards,`
  };

  res.json({
    content: templates[contentType] || templates['Study Notes'],
    mode: 'Demo Mode'
  });
});

// ---------------------------------------------------------
// 5. AI-Powered Search Endpoint
// ---------------------------------------------------------
const sampleCourses = [
  { id: 1, title: 'React Hooks & State Mastery', tags: 'frontend ui components state hooks', price: '₹499' },
  { id: 2, title: 'Node.js & Express REST API Bootcamp', tags: 'backend server routing middleware api', price: '₹599' },
  { id: 3, title: 'MongoDB & PostgreSQL Database Design', tags: 'database sql nosql storage queries', price: '₹699' },
  { id: 4, title: 'Building AI Apps with Gemini & OpenAI', tags: 'artificial intelligence llm chatbot prompts', price: '₹799' }
];

app.post('/api/search', async (req, res) => {
  const { query } = req.body;
  const prompt = `Given these courses: ${JSON.stringify(sampleCourses)}. User searched: "${query}". Return ONLY a JSON array of matching course IDs based on meaning/intent (e.g. [1, 2]).`;

  const live = await generateAIResponse(prompt, 'gemini');
  if (live) {
    try {
      const cleaned = live.text.replace(/```json|```/g, '').trim();
      const ids = JSON.parse(cleaned);
      const matched = sampleCourses.filter(c => ids.includes(c.id));
      return res.json({ results: matched, mode: live.mode });
    } catch (e) {
      // Fall through to smart keyword/intent match if JSON parse fails
    }
  }

  // Smart intent fallback for Demo Mode
  const q = query.toLowerCase();
  const results = sampleCourses.filter(c => {
    if (q.includes('backend') || q.includes('server') || q.includes('api')) return c.id === 2;
    if (q.includes('frontend') || q.includes('ui') || q.includes('design')) return c.id === 1;
    if (q.includes('data') || q.includes('store') || q.includes('sql')) return c.id === 3;
    if (q.includes('ai') || q.includes('smart') || q.includes('bot') || q.includes('gpt')) return c.id === 4;
    return c.title.toLowerCase().includes(q) || c.tags.includes(q);
  });

  res.json({
    results: results.length ? results : sampleCourses,
    mode: 'Demo Mode (Semantic Intent Match)'
  });
});

// ---------------------------------------------------------
// 6. AI Form Assistance Endpoint
// ---------------------------------------------------------
app.post('/api/form-assist', async (req, res) => {
  const { roughNotes } = req.body;
  const prompt = `Extract structured form fields from this messy text: "${roughNotes}". Return ONLY valid JSON with keys: fullName, role, skills, bio.`;

  const live = await generateAIResponse(prompt, 'gemini');
  if (live) {
    try {
      const cleaned = live.text.replace(/```json|```/g, '').trim();
      return res.json({ fields: JSON.parse(cleaned), mode: live.mode });
    } catch (e) {}
  }

  // Demo extraction
  res.json({
    fields: {
      fullName: roughNotes.match(/([A-Z][a-z]+ [A-Z][a-z]+)/)?.[0] || 'Arun Kumar',
      role: roughNotes.toLowerCase().includes('frontend') ? 'Frontend Developer' : 'Full-Stack Developer',
      skills: 'React, Node.js, Express, AI APIs',
      bio: `Passionate developer experienced in building modern web applications. (${roughNotes.slice(0, 60)}...)`
    },
    mode: 'Demo Mode'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});










https://platform.openai.com/



