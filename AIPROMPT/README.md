# AI Full-Stack Teaching Demo (React + Node.js + Express)

Simple, clean demo project for students covering:
1. **OpenAI API & Gemini API** (Model comparison / Dual provider setup)
2. **Prompt Engineering** (Old/Bad Prompt vs. Next/Structured Prompt)
3. **AI Chatbot Development** (Interactive Q&A with conversation context)
4. **AI Content Generation** (Blog / Study Notes / Email generator)
5. **AI-Powered Search** (Semantic / Natural language search over sample data)
6. **AI Form Assistance** (Auto-fill & smart validation helper)

---

## Quick Setup Guide

### Step 1: Start Backend (Node + Express)
```bash
cd backend
npm install
cp .env.example .env
# Add your GEMINI_API_KEY and/or OPENAI_API_KEY in .env
npm start
```
*(Note: Even without API keys, Demo Mode works automatically so you can test and teach immediately!)*

### Step 2: Start Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.
