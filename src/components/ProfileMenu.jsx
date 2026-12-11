import React, { useState } from "react";
import { useApp } from "../context/AppContext";

function getInitials(name) {
  const parts = String(name || "SL").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "SL";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function ProfileMenu() {
  const {
    theme,
    applyTheme,
    profile,
    saveProfile,
    activityLog,
    logActivity,
    liveStats,
    showToast,
    sidebarCollapsed,
    setSidebarCollapsed,
    setProfileModalOpen
  } = useApp();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [openSubMenuId, setOpenSubMenuId] = useState(null);

  const initials = profile.signedIn ? getInitials(profile.name) : "G";
  const displayName = profile.signedIn ? profile.name : "Guest Learner";
  const displayRole = profile.signedIn ? profile.role : "Signed out";

  const toggleDropdown = (e) => {
    e.stopPropagation();
    if (sidebarCollapsed) {
      setSidebarCollapsed(false);
      setDropdownOpen(true);
    } else {
      setDropdownOpen((prev) => !prev);
    }
  };

  const toggleSubMenu = (target) => {
    setOpenSubMenuId((prev) => (prev === target ? null : target));
  };

  return (
    <div id="profile-menu-container">
      <div className="profile-menu-wrap">
        <button
          type="button"
          id="sense-profile-trigger"
          className="profile-circle-btn"
          aria-haspopup="true"
          aria-expanded={String(dropdownOpen)}
          aria-label="Toggle profile dropdown"
          title={displayName}
          onClick={toggleDropdown}
        >
          <span className="profile-avatar">
            {initials}
            <span
              className="profile-status-dot"
              style={profile.signedIn ? undefined : { background: "#94a3b8" }}
            />
          </span>
        </button>

        <div className="profile-trigger-info">
          <span className="profile-trigger-name">{displayName}</span>
          <span className="profile-trigger-role">{displayRole}</span>
          <button
            type="button"
            id="sense-profile-pill-trigger"
            className="profile-pill-btn"
            aria-expanded={String(dropdownOpen)}
            onClick={toggleDropdown}
          >
            <span>Profile Menu</span>
            <span className="profile-chevron">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </span>
          </button>
        </div>

        <div
          id="sense-profile-dropdown"
          className={`profile-dropdown ${dropdownOpen ? "open" : ""}`}
          role="region"
          aria-label="Profile options"
        >
          <div className="profile-dropdown-inner">
            <div className="pd-header">
              <span className="profile-avatar profile-avatar-sm">
                {initials}
                <span
                  className="profile-status-dot"
                  style={
                    profile.signedIn
                      ? undefined
                      : { background: "#94a3b8", width: "9px", height: "9px" }
                  }
                />
              </span>
              <div className="pd-user-meta">
                <div className="pd-user-name">{displayName}</div>
                <div className="pd-user-email">
                  {profile.signedIn ? profile.email : "Sign in to sync your profile"}
                </div>
                <span className="pd-rank-pill">{liveStats.rank}</span>
              </div>
            </div>

            <div className="pd-stats-row">
              <div className="pd-stat">
                <div className="pd-stat-val">{liveStats.totalCourses}</div>
                <div className="pd-stat-lbl">Courses</div>
              </div>
              <div className="pd-stat">
                <div className="pd-stat-val">{liveStats.completedLessons}</div>
                <div className="pd-stat-lbl">Lessons</div>
              </div>
              <div className="pd-stat">
                <div className="pd-stat-val">{liveStats.avgPct}%</div>
                <div className="pd-stat-lbl">Progress</div>
              </div>
            </div>

            <div className="pd-section-label">Preferences &amp; Activity</div>

            <button
              type="button"
              className="pd-item pd-sub-toggle"
              data-sub-target="goal"
              aria-expanded={String(openSubMenuId === "goal")}
              onClick={() => toggleSubMenu("goal")}
            >
              <span className="pd-item-left">
                <span className="pd-item-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="6" />
                    <circle cx="12" cy="12" r="2" />
                  </svg>
                </span>
                <span>Daily Study Goal</span>
              </span>
              <span className="pd-item-left" style={{ gap: "5px" }}>
                <span className="pd-item-badge">{profile.dailyGoal}</span>
                <span className="pd-sub-chevron">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </span>
            </button>
            <div className={`pd-sub-menu ${openSubMenuId === "goal" ? "open" : ""}`} data-sub-panel="goal">
              <div className="pd-sub-inner">
                <div className="pd-chip-group">
                  {["15 min/day", "30 min/day", "45 min/day", "60 min/day"].map((g) => (
                    <button
                      key={g}
                      type="button"
                      className={`pd-chip ${profile.dailyGoal === g ? "active" : ""}`}
                      onClick={() => {
                        saveProfile({ dailyGoal: g });
                        logActivity(`Set daily study goal to ${g}`);
                        showToast(`Daily goal updated to ${g}`, "success");
                      }}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              className="pd-item pd-sub-toggle"
              data-sub-target="track"
              aria-expanded={String(openSubMenuId === "track")}
              onClick={() => toggleSubMenu("track")}
            >
              <span className="pd-item-left">
                <span className="pd-item-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </span>
                <span>Focus Track</span>
              </span>
              <span className="pd-item-left" style={{ gap: "5px" }}>
                <span className="pd-item-badge">{profile.focusTrack}</span>
                <span className="pd-sub-chevron">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </span>
            </button>
            <div className={`pd-sub-menu ${openSubMenuId === "track" ? "open" : ""}`} data-sub-panel="track">
              <div className="pd-sub-inner">
                <div className="pd-chip-group">
                  {["All", "Computer Science", "Data Science", "Business", "Design"].map((t) => (
                    <button
                      key={t}
                      type="button"
                      className={`pd-chip ${profile.focusTrack === t ? "active" : ""}`}
                      onClick={() => {
                        saveProfile({ focusTrack: t });
                        logActivity(`Updated focus track to ${t}`);
                        showToast(`Focus track set to ${t}`, "success");
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              className="pd-item pd-sub-toggle"
              data-sub-target="activity"
              aria-expanded={String(openSubMenuId === "activity")}
              onClick={() => toggleSubMenu("activity")}
            >
              <span className="pd-item-left">
                <span className="pd-item-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                </span>
                <span>Recent Activity</span>
              </span>
              <span className="pd-item-left" style={{ gap: "5px" }}>
                <span className="pd-item-badge">{activityLog.length}</span>
                <span className="pd-sub-chevron">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </span>
            </button>
            <div className={`pd-sub-menu ${openSubMenuId === "activity" ? "open" : ""}`} data-sub-panel="activity">
              <div className="pd-sub-inner">
                <div className="pd-activity-list">
                  {activityLog.length === 0 ? (
                    <div className="pd-activity-item">No recent learning activity yet. Start a course!</div>
                  ) : (
                    activityLog.slice(0, 4).map((item, idx) => (
                      <div key={idx} className="pd-activity-item">
                        {item.text}
                        <span className="pd-activity-time">{item.time}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="pd-divider" />

            <div className="pd-theme-switch" role="group" aria-label="Theme">
              <button
                type="button"
                className={`pd-theme-opt ${theme === "light" ? "active" : ""}`}
                data-theme-opt="light"
                onClick={() => {
                  applyTheme("light");
                  showToast("Switched to light mode");
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
                Light
              </button>
              <button
                type="button"
                className={`pd-theme-opt ${theme === "dark" ? "active" : ""}`}
                data-theme-opt="dark"
                onClick={() => {
                  applyTheme("dark");
                  showToast("Switched to dark mode");
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
                Dark
              </button>
            </div>

            <div className="pd-divider" />

            <button
              type="button"
              className="pd-item"
              id="pd-edit-profile-btn"
              onClick={() => setProfileModalOpen(true)}
            >
              <span className="pd-item-left">
                <span className="pd-item-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <span>Edit Profile Settings</span>
              </span>
            </button>

            <button
              type="button"
              className={`pd-item ${profile.signedIn ? "danger" : ""}`}
              id="pd-auth-toggle-btn"
              onClick={() => {
                if (profile.signedIn) {
                  saveProfile({ signedIn: false });
                  showToast("Signed out to Guest mode");
                } else {
                  setProfileModalOpen(true);
                }
              }}
            >
              <span className="pd-item-left">
                <span className="pd-item-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                </span>
                <span>{profile.signedIn ? "Sign Out" : "Sign In as Learner"}</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
