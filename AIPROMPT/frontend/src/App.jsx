import React, { useState } from 'react';

const API_BASE = 'http://localhost:5000/api';

const TABS = [
  { id: 'apis', label: '1. OpenAI & Gemini API' },
  { id: 'prompts', label: '2. Old vs Next Prompts' },
  { id: 'chatbot', label: '3. AI Chatbot' },
  { id: 'content', label: '4. Content Generator' },
  { id: 'search', label: '5. AI Search' },
  { id: 'form', label: '6. AI Form Assist' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('apis');

  return (
    <div className="container">
      <header>
        <h1>AI Features in Web Applications</h1>
        <p>Minimal Full-Stack Teaching Playground • React + Node.js + Express</p>
      </header>

      <nav className="tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`tab-btn ${activeTab === t.id ? 'active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {activeTab === 'apis' && <ApiDemo />}
      {activeTab === 'prompts' && <PromptEngineeringDemo />}
      {activeTab === 'chatbot' && <ChatbotDemo />}
      {activeTab === 'content' && <ContentGenDemo />}
      {activeTab === 'search' && <AiSearchDemo />}
      {activeTab === 'form' && <AiFormDemo />}
    </div>
  );
}

// ---------------------------------------------------------
// 1. OpenAI & Gemini API Switcher
// ---------------------------------------------------------
function ApiDemo() {
  const [provider, setProvider] = useState('gemini');
  const [prompt, setPrompt] = useState('Explain REST API in one simple sentence.');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRun = async () => {
    setLoading(true);
    const res = await fetch(`${API_BASE}/compare`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, provider }),
    });
    const data = await res.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="card">
      <h2>OpenAI API vs. Gemini API</h2>
      <p className="subtitle">Switch between SDK providers using a single Express endpoint.</p>

      <div className="row">
        <select value={provider} onChange={(e) => setProvider(e.target.value)} style={{ maxWidth: '180px' }}>
          <option value="gemini">Gemini API</option>
          <option value="openai">OpenAI API</option>
        </select>
        <input value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Enter a prompt..." />
        <button className="primary" onClick={handleRun} disabled={loading}>
          {loading ? 'Running...' : 'Send'}
        </button>
      </div>

      {result && (
        <div className="output-box">
          <span className="badge">{result.mode}</span>
          <div>{result.text}</div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------
// 2. Old Prompts vs. Next (Structured) Prompts
// ---------------------------------------------------------
function PromptEngineeringDemo() {
  const [topic, setTopic] = useState('React useEffect Hook');
  const [oldRes, setOldRes] = useState(null);
  const [nextRes, setNextRes] = useState(null);
  const [loading, setLoading] = useState(false);

  const comparePrompts = async () => {
    setLoading(true);
    const [r1, r2] = await Promise.all([
      fetch(`${API_BASE}/prompt-compare`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, style: 'old' }),
      }).then((r) => r.json()),
      fetch(`${API_BASE}/prompt-compare`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, style: 'next' }),
      }).then((r) => r.json()),
    ]);
    setOldRes(r1);
    setNextRes(r2);
    setLoading(false);
  };

  return (
    <div className="card">
      <h2>Prompt Engineering: Old vs. Next-Gen Prompts</h2>
      <p className="subtitle">Compare vague 2-word prompts against structured Role + Context + Format prompts.</p>

      <div className="row">
        <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Enter any topic..." />
        <button className="primary" onClick={comparePrompts} disabled={loading}>
          {loading ? 'Comparing...' : 'Compare Both'}
        </button>
      </div>

      {(oldRes || nextRes) && (
        <div className="grid-2">
          {oldRes && (
            <div className="output-box">
              <span className="badge" style={{ background: '#fee2e2', color: '#991b1b' }}>❌ Old Vague Prompt</span>
              <div className="prompt-pill">"{oldRes.promptUsed}"</div>
              <div>{oldRes.output}</div>
            </div>
          )}
          {nextRes && (
            <div className="output-box">
              <span className="badge" style={{ background: '#dcfce7', color: '#166534' }}>✅ Next Structured Prompt</span>
              <div className="prompt-pill">"{nextRes.promptUsed}"</div>
              <div>{nextRes.output}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------
// 3. AI Chatbot Development
// ---------------------------------------------------------
function ChatbotDemo() {
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hi! Ask me anything about React, Node.js, or Express.' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const updated = [...messages, { role: 'user', text: input }];
    setMessages(updated);
    setInput('');
    setLoading(true);

    const res = await fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: input, history: updated }),
    });
    const data = await res.json();
    setMessages([...updated, { role: 'ai', text: data.reply }]);
    setLoading(false);
  };

  return (
    <div className="card">
      <h2>AI Chatbot Development</h2>
      <p className="subtitle">Maintains conversation state in React and passes history to Express.</p>

      <div className="chat-window">
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>
            {m.text}
          </div>
        ))}
        {loading && <div className="msg ai">Typing...</div>}
      </div>

      <div className="row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Ask a coding question..."
        />
        <button className="primary" onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------
// 4. AI Content Generation
// ---------------------------------------------------------
function ContentGenDemo() {
  const [contentType, setContentType] = useState('Study Notes');
  const [topic, setTopic] = useState('Express Middleware');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    const res = await fetch(`${API_BASE}/generate-content`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contentType, topic }),
    });
    const data = await res.json();
    setOutput(data.content);
    setLoading(false);
  };

  return (
    <div className="card">
      <h2>AI Content Generation</h2>
      <p className="subtitle">Generate structured notes, social posts, or emails from a topic.</p>

      <div className="row">
        <select value={contentType} onChange={(e) => setContentType(e.target.value)} style={{ maxWidth: '180px' }}>
          <option>Study Notes</option>
          <option>LinkedIn Post</option>
          <option>Email Draft</option>
        </select>
        <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Topic..." />
        <button className="primary" onClick={generate} disabled={loading}>
          {loading ? 'Generating...' : 'Generate'}
        </button>
      </div>

      {output && <div className="output-box">{output}</div>}
    </div>
  );
}

// ---------------------------------------------------------
// 5. AI-Powered Search
// ---------------------------------------------------------
function AiSearchDemo() {
  const [query, setQuery] = useState('I want to learn server and API development');
  const [results, setResults] = useState([]);
  const [mode, setMode] = useState('');

  const handleSearch = async () => {
    const res = await fetch(`${API_BASE}/search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });
    const data = await res.json();
    setResults(data.results);
    setMode(data.mode);
  };

  return (
    <div className="card">
      <h2>AI-Powered Semantic Search</h2>
      <p className="subtitle">Search by natural intent (e.g., "how to store data" or "build backend server").</p>

      <div className="row">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Describe what you want to learn..." />
        <button className="primary" onClick={handleSearch}>Search</button>
      </div>

      {mode && <span className="badge">{mode}</span>}
      {results.map((c) => (
        <div key={c.id} className="course-item">
          <div>
            <strong>{c.title}</strong>
            <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Tags: {c.tags}</div>
          </div>
          <strong>{c.price}</strong>
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------
// 6. AI Form Assistance
// ---------------------------------------------------------
function AiFormDemo() {
  const [roughNotes, setRoughNotes] = useState(
    'Hi I am Karthik Selvan, working as a full stack developer with 2 years experience in React and Node.'
  );
  const [formData, setFormData] = useState({ fullName: '', role: '', skills: '', bio: '' });

  const autoFill = async () => {
    const res = await fetch(`${API_BASE}/form-assist`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ roughNotes }),
    });
    const data = await res.json();
    setFormData(data.fields);
  };

  return (
    <div className="card">
      <h2>AI Form Assistance</h2>
      <p className="subtitle">Paste messy text and let AI automatically extract and fill structured form fields.</p>

      <textarea
        rows="2"
        value={roughNotes}
        onChange={(e) => setRoughNotes(e.target.value)}
        placeholder="Paste rough bio or resume text..."
      />
      <div style={{ marginTop: '10px' }}>
        <button className="primary" onClick={autoFill}>✨ Auto-Fill Form with AI</button>
      </div>

      <div style={{ marginTop: '14px' }}>
        <label>Full Name</label>
        <input value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} />

        <label>Role</label>
        <input value={formData.role} onChange={(e) => setFormData({ ...formData, role: e.target.value })} />

        <label>Skills</label>
        <input value={formData.skills} onChange={(e) => setFormData({ ...formData, skills: e.target.value })} />

        <label>Polished Bio</label>
        <textarea rows="2" value={formData.bio} onChange={(e) => setFormData({ ...formData, bio: e.target.value })} />
      </div>
    </div>
  );
}
