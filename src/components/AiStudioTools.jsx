import React, { useEffect, useRef, useState } from "react";
import { useApp } from "../context/AppContext";

const CHAT_SUGGESTIONS = [
  "Recommend a course to start with",
  "Explain React useEffect simply",
  "How do Learning Paths work?"
];

export function ChatbotDemo({ compact = false, messages: controlledMessages, setMessages: setControlledMessages }) {
  const [internalMessages, setInternalMessages] = useState([
    { role: "ai", text: "Hi! I'm Sense AI. Ask me anything about your courses, React, Node.js, or MongoDB." }
  ]);
  const messages = controlledMessages ?? internalMessages;
  const setMessages = setControlledMessages ?? setInternalMessages;

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
    }
  }, [messages.length, loading]);

  const submitPrompt = async (rawText) => {
    const text = String(rawText || "").trim();
    if (!text || loading) return;

    const priorHistory = messages;
    const updated = [...messages, { role: "user", text }];
    setMessages(updated);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: priorHistory })
      });
      const data = await res.json();
      setMessages([...updated, { role: "ai", text: data.reply || "No reply returned." }]);
    } catch {
      setMessages([
        ...updated,
        { role: "ai", text: "Unable to reach /api/ai/chat. Start the Express server (`npm run server`) to chat live." }
      ]);
    } finally {
      setLoading(false);
      if (compact && inputRef.current) {
        inputRef.current.focus();
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitPrompt(input);
  };

  const hasUserMessages = messages.some((m) => m.role === "user");

  if (compact) {
    return (
      <div className="ai-chatbot-chat-layout">
        <div className="ai-chat-window ai-chatbot-messages">
          {messages.map((m, i) => (
            <div key={i} className={`ai-msg ${m.role}`}>
              {m.text}
            </div>
          ))}
          {loading && (
            <div className="ai-msg ai ai-typing-msg" aria-label="Sense AI is typing">
              <span className="ai-typing-dots">
                <span />
                <span />
                <span />
              </span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {!hasUserMessages && (
          <div className="ai-chatbot-chips">
            {CHAT_SUGGESTIONS.map((promptText) => (
              <button
                key={promptText}
                type="button"
                className="ai-chip-btn"
                onClick={() => submitPrompt(promptText)}
                disabled={loading}
              >
                {promptText}
              </button>
            ))}
          </div>
        )}

        <form className="ai-chatbot-input-bar" onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            type="text"
            className="form-control form-control-sm"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Sense AI anything..."
            aria-label="Chat message"
          />
          <button type="submit" className="btn btn-primary btn-sm ai-send-btn" disabled={loading || !input.trim()}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>
      </div>
    );
  }

  return (
    <section className="ai-card">
      <h2 className="h4 fw-bold mb-1">AI Study Chatbot</h2>
      <p className="text-secondary small mb-3">
        Maintains conversation state in React and passes recent context to OpenAI via Express.
      </p>

      <div className="ai-chat-window">
        {messages.map((m, i) => (
          <div key={i} className={`ai-msg ${m.role}`}>
            {m.text}
          </div>
        ))}
        {loading && <div className="ai-msg ai">Thinking...</div>}
        <div ref={chatEndRef} />
      </div>

      <form className="row g-2 align-items-center" onSubmit={handleSubmit}>
        <div className="col-12 col-sm">
          <input
            type="text"
            className="form-control"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a study or coding question..."
          />
        </div>
        <div className="col-12 col-sm-auto">
          <button type="submit" className="btn btn-primary w-100" disabled={loading}>
            Send
          </button>
        </div>
      </form>
    </section>
  );
}

export function ApiDemo({ compact = false }) {
  const [provider, setProvider] = useState("openai");
  const [prompt, setPrompt] = useState("Explain REST API in one simple sentence.");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRun = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/ai/compare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, provider })
      });
      const data = await res.json();
      setResult(data);
    } catch {
      setResult({ mode: "Connection Error", text: "Start the Express server (`npm run server`) to run live AI prompts." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={compact ? "ai-compact-panel" : "ai-card"}>
      <h2 className={compact ? "h6 fw-bold mb-1" : "h4 fw-bold mb-1"}>OpenAI API vs. Gemini API</h2>
      <p className="text-secondary small mb-3">
        Test live responses through Express using your OpenAI key in <code>.env</code> (or switch to Gemini).
      </p>

      <form className="row g-2 align-items-center mb-3" onSubmit={handleRun}>
        <div className={compact ? "col-12" : "col-12 col-sm-auto"}>
          <select
            className={`form-select ${compact ? "form-select-sm" : ""}`}
            value={provider}
            onChange={(e) => setProvider(e.target.value)}
            aria-label="AI Provider"
          >
            <option value="openai">OpenAI (gpt-4o-mini)</option>
            <option value="gemini">Gemini (2.5 Flash)</option>
          </select>
        </div>
        <div className="col-12 col-sm">
          <input
            type="text"
            className={`form-control ${compact ? "form-control-sm" : ""}`}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter a prompt..."
          />
        </div>
        <div className="col-12 col-sm-auto">
          <button type="submit" className={`btn btn-primary w-100 ${compact ? "btn-sm" : ""}`} disabled={loading}>
            {loading ? "Running..." : "Send"}
          </button>
        </div>
      </form>

      {result && (
        <div className="ai-output-box">
          <span className="ai-badge">{result.mode}</span>
          <div className="ai-pre">{result.text}</div>
        </div>
      )}
    </section>
  );
}

export function PromptEngineeringDemo({ compact = false }) {
  const [topic, setTopic] = useState("React useEffect Hook");
  const [oldRes, setOldRes] = useState(null);
  const [nextRes, setNextRes] = useState(null);
  const [loading, setLoading] = useState(false);

  const comparePrompts = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setLoading(true);
    try {
      const [r1, r2] = await Promise.all([
        fetch("/api/ai/prompt-compare", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ topic, style: "old" })
        }).then((r) => r.json()),
        fetch("/api/ai/prompt-compare", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ topic, style: "next" })
        }).then((r) => r.json())
      ]);
      setOldRes(r1);
      setNextRes(r2);
    } catch {
      setOldRes({ promptUsed: `Explain ${topic}`, output: "Could not reach Express AI endpoint." });
      setNextRes(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={compact ? "ai-compact-panel" : "ai-card"}>
      <h2 className={compact ? "h6 fw-bold mb-1" : "h4 fw-bold mb-1"}>
        Prompt Engineering: Old vs. Next-Gen
      </h2>
      <p className="text-secondary small mb-3">
        Compare vague 2-word prompts against structured Role + Context + Format prompts via OpenAI.
      </p>

      <form className="row g-2 align-items-center mb-3" onSubmit={comparePrompts}>
        <div className="col-12 col-sm">
          <input
            type="text"
            className={`form-control ${compact ? "form-control-sm" : ""}`}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter any topic..."
          />
        </div>
        <div className="col-12 col-sm-auto">
          <button type="submit" className={`btn btn-primary w-100 ${compact ? "btn-sm" : ""}`} disabled={loading}>
            {loading ? "Comparing..." : "Compare Both"}
          </button>
        </div>
      </form>

      {(oldRes || nextRes) && (
        <div className="row g-3 mt-1">
          {oldRes && (
            <div className={compact ? "col-12" : "col-12 col-md-6"}>
              <div className="ai-output-box h-100">
                <span className="ai-badge warn">Old Vague Prompt</span>
                <div className="ai-prompt-pill">&ldquo;{oldRes.promptUsed}&rdquo;</div>
                <div className="ai-pre">{oldRes.output}</div>
              </div>
            </div>
          )}
          {nextRes && (
            <div className={compact ? "col-12" : "col-12 col-md-6"}>
              <div className="ai-output-box h-100">
                <span className="ai-badge success">Next Structured Prompt</span>
                <div className="ai-prompt-pill">&ldquo;{nextRes.promptUsed}&rdquo;</div>
                <div className="ai-pre">{nextRes.output}</div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export function ContentGenDemo({ compact = false }) {
  const [contentType, setContentType] = useState("Study Notes");
  const [topic, setTopic] = useState("Express Middleware");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async (e) => {
    e.preventDefault();
    if (!topic.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/ai/generate-content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contentType, topic })
      });
      const data = await res.json();
      setOutput(data.content || "");
      setMode(data.mode || "");
    } catch {
      setOutput("Unable to reach /api/ai/generate-content.");
      setMode("Connection Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={compact ? "ai-compact-panel" : "ai-card"}>
      <h2 className={compact ? "h6 fw-bold mb-1" : "h4 fw-bold mb-1"}>AI Content Generation</h2>
      <p className="text-secondary small mb-3">
        Generate study notes, social posts, or email drafts for any topic using OpenAI.
      </p>

      <form className="row g-2 align-items-center mb-3" onSubmit={generate}>
        <div className={compact ? "col-12" : "col-12 col-sm-auto"}>
          <select
            className={`form-select ${compact ? "form-select-sm" : ""}`}
            value={contentType}
            onChange={(e) => setContentType(e.target.value)}
            aria-label="Content type"
          >
            <option>Study Notes</option>
            <option>LinkedIn Post</option>
            <option>Email Draft</option>
          </select>
        </div>
        <div className="col-12 col-sm">
          <input
            type="text"
            className={`form-control ${compact ? "form-control-sm" : ""}`}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Topic..."
          />
        </div>
        <div className="col-12 col-sm-auto">
          <button type="submit" className={`btn btn-primary w-100 ${compact ? "btn-sm" : ""}`} disabled={loading}>
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>
      </form>

      {output && (
        <div className="ai-output-box">
          {mode && <span className="ai-badge">{mode}</span>}
          <div className="ai-pre">{output}</div>
        </div>
      )}
    </section>
  );
}

export function AiSearchDemo({ compact = false }) {
  const { courses, navigateTo } = useApp();
  const [query, setQuery] = useState("I want to build websites and learn frontend styling");
  const [results, setResults] = useState([]);
  const [mode, setMode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/ai/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, fallbackCourses: courses })
      });
      const data = await res.json();
      setResults(Array.isArray(data.results) ? data.results : []);
      setMode(data.mode || "");
    } catch {
      setMode("Connection Error");
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={compact ? "ai-compact-panel" : "ai-card"}>
      <h2 className={compact ? "h6 fw-bold mb-1" : "h4 fw-bold mb-1"}>AI Semantic Course Search</h2>
      <p className="text-secondary small mb-3">
        Describe what you want to learn in natural language and match against your Sense catalog.
      </p>

      <form className="row g-2 align-items-center mb-3" onSubmit={handleSearch}>
        <div className="col-12 col-sm">
          <input
            type="text"
            className={`form-control ${compact ? "form-control-sm" : ""}`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Describe what you want to learn..."
          />
        </div>
        <div className="col-12 col-sm-auto">
          <button type="submit" className={`btn btn-primary w-100 ${compact ? "btn-sm" : ""}`} disabled={loading}>
            {loading ? "Searching..." : "AI Search"}
          </button>
        </div>
      </form>

      {mode && <span className="ai-badge mb-3">{mode}</span>}
      <div className="d-flex flex-column gap-2">
        {results.map((c) => {
          const href = `course.html?id=${encodeURIComponent(c.id)}`;
          return (
            <div key={c.id} className="ai-search-item">
              <div>
                <strong>{c.title}</strong>
                <div className="small text-secondary">
                  {c.provider} &middot; {c.category} &middot; {(c.skills || []).join(", ")}
                </div>
              </div>
              <a
                href={href}
                className="btn btn-sm btn-outline flex-shrink-0"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(href);
                }}
              >
                View Course
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function AiFormDemo({ compact = false }) {
  const { saveProfile, logActivity, showToast } = useApp();
  const [roughNotes, setRoughNotes] = useState(
    "Hi I am Ajay Kumar, working as a full stack developer with 2 years experience in React, Node, and MongoDB."
  );
  const [formData, setFormData] = useState({ fullName: "", role: "", skills: "", bio: "" });
  const [mode, setMode] = useState("");
  const [loading, setLoading] = useState(false);

  const autoFill = async () => {
    if (!roughNotes.trim()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/ai/form-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roughNotes })
      });
      const data = await res.json();
      if (data.fields) setFormData(data.fields);
      setMode(data.mode || "");
    } catch {
      setMode("Connection Error");
    } finally {
      setLoading(false);
    }
  };

  const applyToProfile = () => {
    if (!formData.fullName && !formData.role) return;
    saveProfile({
      name: formData.fullName || undefined,
      role: formData.role || undefined
    });
    logActivity("Updated profile using AI Form Assist");
    showToast("Applied extracted name & role to your Sense profile!", "success");
  };

  return (
    <section className={compact ? "ai-compact-panel" : "ai-card"}>
      <h2 className={compact ? "h6 fw-bold mb-1" : "h4 fw-bold mb-1"}>AI Form Assistance</h2>
      <p className="text-secondary small mb-3">
        Paste rough bio notes and extract structured fields—then apply them directly to your Sense profile.
      </p>

      <textarea
        className={`form-control mb-3 ${compact ? "form-control-sm" : ""}`}
        rows={compact ? 2 : 3}
        value={roughNotes}
        onChange={(e) => setRoughNotes(e.target.value)}
        placeholder="Paste rough bio or resume text..."
      />

      <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
        <button type="button" className={`btn btn-primary ${compact ? "btn-sm" : ""}`} onClick={autoFill} disabled={loading}>
          {loading ? "Extracting..." : "Auto-Fill with AI"}
        </button>
        {(formData.fullName || formData.role) && (
          <button type="button" className={`btn btn-outline ${compact ? "btn-sm" : ""}`} onClick={applyToProfile}>
            Apply to Profile
          </button>
        )}
        {mode && <span className="ai-badge mb-0">{mode}</span>}
      </div>

      <div className="row g-2">
        <div className={compact ? "col-12" : "col-12 col-md-6"}>
          <label className="form-label small fw-semibold mb-1">Full Name</label>
          <input
            type="text"
            className={`form-control ${compact ? "form-control-sm" : ""}`}
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          />
        </div>
        <div className={compact ? "col-12" : "col-12 col-md-6"}>
          <label className="form-label small fw-semibold mb-1">Role</label>
          <input
            type="text"
            className={`form-control ${compact ? "form-control-sm" : ""}`}
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          />
        </div>
        <div className="col-12">
          <label className="form-label small fw-semibold mb-1">Skills</label>
          <input
            type="text"
            className={`form-control ${compact ? "form-control-sm" : ""}`}
            value={formData.skills}
            onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
          />
        </div>
        <div className="col-12">
          <label className="form-label small fw-semibold mb-1">Polished Bio</label>
          <textarea
            className={`form-control ${compact ? "form-control-sm" : ""}`}
            rows={2}
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
          />
        </div>
      </div>
    </section>
  );
}
