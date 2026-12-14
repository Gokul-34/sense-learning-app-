import React from "react";
import { useApp } from "../context/AppContext";
import ProfileMenu from "./ProfileMenu";

export default function Sidebar() {
  const {
    route,
    navigateTo,
    profile,
    saveProfile,
    logActivity,
    showToast,
    enrolledIds,
    badgeBump,
    setSidebarMobileOpen,
    setProfileModalOpen
  } = useApp();

  const activeNavKey =
    route.page === "courses" || route.page === "course"
      ? "courses"
      : route.page === "paths"
      ? "paths"
      : route.page === "my-learning"
      ? "my-learning"
      : route.page === "ai-studio"
      ? "ai-studio"
      : "welcome";

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    navigateTo(href);
  };

  const handleLogoutClick = () => {
    if (profile.signedIn) {
      saveProfile({ signedIn: false });
      logActivity("Logged out to Guest mode");
      showToast("Logged out successfully");
    } else {
      setProfileModalOpen(true);
    }
  };

  return (
    <>
      <div
        id="sidebar-backdrop"
        className="sidebar-backdrop"
        onClick={() => setSidebarMobileOpen(false)}
      />

      <aside id="sense-sidebar" className="sense-sidebar" aria-label="Sidebar navigation and profile">
        <ProfileMenu />

        <div className="sidebar-section-label">Explore</div>
        <nav className="sidebar-nav" aria-label="Main navigation">
          <a
            href="index.html"
            className={`sidebar-link ${activeNavKey === "welcome" ? "active" : ""}`}
            style={{ "--nav-i": 0 }}
            onClick={(e) => handleLinkClick(e, "index.html")}
          >
            <span className="sidebar-link-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </span>
            <span className="sidebar-link-text">Welcome</span>
          </a>

          <a
            href="courses.html"
            className={`sidebar-link ${activeNavKey === "courses" ? "active" : ""}`}
            style={{ "--nav-i": 1 }}
            onClick={(e) => handleLinkClick(e, "courses.html")}
          >
            <span className="sidebar-link-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
            </span>
            <span className="sidebar-link-text">Browse Courses</span>
          </a>

          <a
            href="paths.html"
            className={`sidebar-link ${activeNavKey === "paths" ? "active" : ""}`}
            style={{ "--nav-i": 2 }}
            onClick={(e) => handleLinkClick(e, "paths.html")}
          >
            <span className="sidebar-link-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="6" cy="19" r="3" />
                <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
                <circle cx="18" cy="5" r="3" />
              </svg>
            </span>
            <span className="sidebar-link-text">Learning Paths</span>
          </a>

          <a
            href="my-learning.html"
            className={`sidebar-link ${activeNavKey === "my-learning" ? "active" : ""}`}
            style={{ "--nav-i": 3 }}
            onClick={(e) => handleLinkClick(e, "my-learning.html")}
          >
            <span className="sidebar-link-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
            </span>
            <span className="sidebar-link-text">My Learning</span>
            <span id="enrolled-count" className={`nav-badge ${badgeBump ? "bump" : ""}`}>
              {enrolledIds.length}
            </span>
          </a>

          <a
            href="ai-studio.html"
            className={`sidebar-link ${activeNavKey === "ai-studio" ? "active" : ""}`}
            style={{ "--nav-i": 4 }}
            onClick={(e) => handleLinkClick(e, "ai-studio.html")}
          >
            <span className="sidebar-link-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" />
              </svg>
            </span>
            <span className="sidebar-link-text">AI Studio</span>
          </a>
        </nav>

        <div className="sidebar-bottom-actions">
          <div className="sidebar-goal-card">
            <div className="small fw-bold mb-1">Active Study Target</div>
            <div id="sidebar-goal-summary" className="small text-muted">
              {profile.dailyGoal} &bull; {profile.focusTrack}
            </div>
          </div>

          <button
            type="button"
            id="sidebar-logout-btn"
            className="sidebar-logout-btn"
            aria-label={profile.signedIn ? "Logout" : "Sign In"}
            onClick={handleLogoutClick}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span className="sidebar-logout-text">{profile.signedIn ? "Logout" : "Sign In"}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
