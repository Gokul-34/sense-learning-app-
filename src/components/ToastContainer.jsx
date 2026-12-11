import React from "react";
import { useApp } from "../context/AppContext";

export default function ToastContainer() {
  const { toasts } = useApp();

  return (
    <div id="sense-toast-container" className="sense-toast-container" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`sense-toast ${t.type} ${t.visible ? "show" : ""}`}>
          <span className="sense-toast-icon">
            {t.type === "success" ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
            )}
          </span>
          <span style={{ flex: 1 }}>{t.message}</span>
        </div>
      ))}
    </div>
  );
}
