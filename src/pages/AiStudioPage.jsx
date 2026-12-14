import React, { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { useMotionEngine } from "../hooks/useMotionEngine";
import Footer from "../components/Footer";
import {
  AiFormDemo,
  AiSearchDemo,
  ApiDemo,
  ChatbotDemo,
  ContentGenDemo,
  PromptEngineeringDemo
} from "../components/AiStudioTools";

const TABS = [
  { id: "chatbot", label: "1. AI Study Chatbot" },
  { id: "apis", label: "2. OpenAI & Gemini API" },
  { id: "prompts", label: "3. Old vs Next Prompts" },
  { id: "content", label: "4. Content Generator" },
  { id: "search", label: "5. AI Course Search" },
  { id: "form", label: "6. AI Form Assist" }
];

export default function AiStudioPage() {
  const { navigateTo } = useApp();
  const [activeTab, setActiveTab] = useState("chatbot");
  const [status, setStatus] = useState({ openaiConfigured: true, defaultModel: "gpt-4o-mini" });

  useMotionEngine([activeTab]);

  useEffect(() => {
    fetch("/api/ai/status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) setStatus(data);
      })
      .catch(() => {});
  }, []);

  const handleLink = (e, href) => {
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <div className="bg-grid-pattern" data-parallax="0.1" />
          <div className="aurora-orb orb-1" style={{ width: "330px", height: "330px" }} data-parallax="-0.16" />
          <div className="aurora-orb orb-3" style={{ width: "260px", height: "260px" }} data-parallax="0.16" />
        </div>
        <div className="container-fluid px-3 px-md-4 px-xl-5 page-hero-inner d-flex justify-content-between align-items-end flex-wrap gap-3">
          <div data-reveal="fade-up">
            <div className="hero-breadcrumb">
              <a href="index.html" onClick={(e) => handleLink(e, "index.html")}>
                Welcome
              </a>
              <span>/</span>
              <span>AI Studio</span>
            </div>
            <h1 className="h2 fw-bold mb-1">Sense AI Studio</h1>
            <p className="text-secondary mb-0">
              Interactive OpenAI playground integrated into Sense ({status.defaultModel || "gpt-4o-mini"}).
            </p>
          </div>
          <div data-reveal="fade-left" data-reveal-delay="80">
            <span className="ai-status-pill">
              <span className={`ai-status-dot ${status.openaiConfigured ? "live" : ""}`} />
              {status.openaiConfigured ? "OpenAI API Key Active" : "Demo Mode"}
            </span>
          </div>
        </div>
      </section>

      <main className="container-fluid px-3 px-md-4 px-xl-5 page-body">
        <div className="d-flex flex-wrap gap-2 mb-4" role="tablist" aria-label="AI Studio tools">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={activeTab === t.id}
              className={`tab-btn ${activeTab === t.id ? "active" : ""}`}
              onClick={() => setActiveTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {activeTab === "chatbot" && <ChatbotDemo />}
        {activeTab === "apis" && <ApiDemo />}
        {activeTab === "prompts" && <PromptEngineeringDemo />}
        {activeTab === "content" && <ContentGenDemo />}
        {activeTab === "search" && <AiSearchDemo />}
        {activeTab === "form" && <AiFormDemo />}
      </main>
      <Footer />
    </>
  );
}
