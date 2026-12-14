import React, { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import {
  AiFormDemo,
  AiSearchDemo,
  ApiDemo,
  ChatbotDemo,
  ContentGenDemo,
  PromptEngineeringDemo
} from "./AiStudioTools";

const INITIAL_MESSAGES = [
  {
    role: "ai",
    text: "Hi! I'm Sense AI. Ask me anything about your courses, React, Node.js, or MongoDB."
  }
];

const WIDGET_TABS = [
  { id: "chatbot", label: "Chat" },
  { id: "search", label: "AI Search" },
  { id: "content", label: "Notes Gen" },
  { id: "prompts", label: "Prompts" },
  { id: "apis", label: "APIs" },
  { id: "form", label: "Form Assist" }
];

export default function AiStudioWidget() {
  const { route, aiChatOpen, setAiChatOpen } = useApp();
  const [activeTab, setActiveTab] = useState("chatbot");
  const [expanded, setExpanded] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [status, setStatus] = useState({ openaiConfigured: true, defaultModel: "gpt-4o-mini" });

  useEffect(() => {
    let active = true;
    fetch("/api/ai/status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) setStatus(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!aiChatOpen) return undefined;
    const timer = setTimeout(() => {
      const panel = document.getElementById("sense-ai-chatbot-panel");
      const input = panel?.querySelector("input[type='text'], textarea");
      if (input) input.focus();
    }, 120);
    return () => clearTimeout(timer);
  }, [aiChatOpen, activeTab]);

  // Avoid duplicate AI Studio UI if user visits standalone /ai-studio.html directly
  if (route.page === "ai-studio") {
    return null;
  }

  const handleResetChat = () => {
    setMessages(INITIAL_MESSAGES);
  };

  return (
    <div className="ai-chatbot-root">
      <section
        id="sense-ai-chatbot-panel"
        className={`ai-chatbot-panel ${aiChatOpen ? "is-open" : ""} ${expanded ? "is-expanded" : ""}`}
        role="dialog"
        aria-label="Sense AI Studio Chatbot"
        aria-hidden={!aiChatOpen}
      >
        <header className="ai-chatbot-header">
          <div className="ai-chatbot-brand">
            <div className="ai-chatbot-avatar" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                <path d="M12 7l.9 2.1L15 10l-2.1.9L12 13l-.9-2.1L9 10l2.1-.9z" fill="currentColor" stroke="none" />
              </svg>
            </div>
            <div>
              <div className="ai-chatbot-title">Sense AI Studio</div>
              <div className="ai-chatbot-subtitle">
                <span className={`ai-status-dot ${status.openaiConfigured ? "live" : ""}`} />
                <span>
                  {status.openaiConfigured
                    ? `Online (${status.defaultModel || "gpt-4o-mini"})`
                    : "Demo Mode"}
                </span>
              </div>
            </div>
          </div>

          <div className="ai-chatbot-actions">
            {activeTab === "chatbot" && messages.length > 1 && (
              <button
                type="button"
                className="ai-chatbot-icon-btn"
                onClick={handleResetChat}
                title="Reset conversation"
                aria-label="Reset conversation"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <polyline points="1 4 1 10 7 10" />
                  <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                </svg>
              </button>
            )}
            <button
              type="button"
              className="ai-chatbot-icon-btn"
              onClick={() => setExpanded((prev) => !prev)}
              title={expanded ? "Compact width" : "Expand width"}
              aria-label={expanded ? "Compact chatbot window" : "Expand chatbot window"}
            >
              {expanded ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <polyline points="4 14 10 14 10 20" />
                  <polyline points="20 10 14 10 14 4" />
                  <line x1="14" y1="10" x2="21" y2="3" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <line x1="21" y1="3" x2="14" y2="10" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
              )}
            </button>
            <button
              type="button"
              className="ai-chatbot-icon-btn"
              onClick={() => setAiChatOpen(false)}
              title="Minimize chatbot"
              aria-label="Close chatbot"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </header>

        <div className="ai-chatbot-tabs" role="tablist" aria-label="AI Studio tools">
          {WIDGET_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`ai-chatbot-tab ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className={`ai-chatbot-body ${activeTab === "chatbot" ? "is-chat-mode" : ""}`}>
          {activeTab === "chatbot" && (
            <ChatbotDemo compact messages={messages} setMessages={setMessages} />
          )}
          {activeTab === "search" && <AiSearchDemo compact />}
          {activeTab === "content" && <ContentGenDemo compact />}
          {activeTab === "prompts" && <PromptEngineeringDemo compact />}
          {activeTab === "apis" && <ApiDemo compact />}
          {activeTab === "form" && <AiFormDemo compact />}
        </div>
      </section>

      <button
        type="button"
        id="ai-chatbot-launcher"
        className={`ai-chatbot-launcher ${aiChatOpen ? "is-open" : ""}`}
        aria-label={aiChatOpen ? "Close AI Studio Chatbot" : "Open Sense AI Studio Chatbot"}
        aria-expanded={aiChatOpen}
        aria-controls="sense-ai-chatbot-panel"
        onClick={() => setAiChatOpen((prev) => !prev)}
      >
        <span className={`ai-launcher-status ${status.openaiConfigured ? "live" : ""}`} aria-hidden="true" />
        <span className="ai-launcher-icon ai-launcher-icon-chat" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <path d="M12 7.2l.85 1.95L14.8 10l-1.95.85L12 12.8l-.85-1.95L9.2 10l1.95-.85z" fill="currentColor" stroke="none" />
          </svg>
        </span>
        <span className="ai-launcher-icon ai-launcher-icon-close" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </button>
    </div>
  );
}
