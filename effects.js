// Sense Motion, Parallax, Sidebar, Light-Default Theme, Toast & Profile Engine

(() => {
  const THEME_KEY = "sense_theme";
  const PROFILE_KEY = "sense_user_profile";
  const ACTIVITY_KEY = "sense_activity_log";
  const ENROLLED_KEY = "sense_enrolled_courses";
  const PROGRESS_KEY = "sense_lesson_progress";

  const AVATAR_GRADIENTS = [
    { id: "sapphire", label: "Sapphire", value: "linear-gradient(135deg, #2563eb, #7c3aed)" },
    { id: "emerald", label: "Emerald", value: "linear-gradient(135deg, #059669, #06b6d4)" },
    { id: "sunset", label: "Sunset", value: "linear-gradient(135deg, #f97316, #ec4899)" },
    { id: "indigo", label: "Midnight", value: "linear-gradient(135deg, #312e81, #2563eb)" }
  ];

  const DEFAULT_PROFILE = {
    name: "Ajay Kumar",
    role: "Lifelong Learner",
    email: "ajay@sense.edu",
    avatarGradient: AVATAR_GRADIENTS[0].value,
    dailyGoal: "30 min/day",
    focusTrack: "All",
    signedIn: true
  };

  function safeParse(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text == null ? "" : String(text);
    return div.innerHTML;
  }

  // =========================================================================
  // Theme Management (Light Theme Strictly Default)
  // =========================================================================
  function getTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    const mode = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", mode);
    document.documentElement.setAttribute("data-bs-theme", mode);
    localStorage.setItem(THEME_KEY, mode);
    document.querySelectorAll("[data-theme-opt]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.themeOpt === mode);
    });
  }

  // Apply light theme immediately on script load
  applyTheme(getTheme());

  // =========================================================================
  // Profile & Activity State
  // =========================================================================
  function getProfile() {
    const stored = safeParse(PROFILE_KEY, {});
    return { ...DEFAULT_PROFILE, ...stored };
  }

  function saveProfile(updates) {
    const next = { ...getProfile(), ...updates };
    localStorage.setItem(PROFILE_KEY, JSON.stringify(next));
    document.documentElement.style.setProperty("--user-avatar-bg", next.avatarGradient);
    renderProfileDropdown();
    updateSidebarGoalSummary();
    window.dispatchEvent(new CustomEvent("sense:profile-updated", { detail: next }));
    return next;
  }

  function getInitials(name) {
    const parts = String(name || "SL").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "SL";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function getActivityLog() {
    const list = safeParse(ACTIVITY_KEY, []);
    return Array.isArray(list) ? list : [];
  }

  function logActivity(text) {
    const list = getActivityLog();
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    list.unshift({ text, time });
    localStorage.setItem(ACTIVITY_KEY, JSON.stringify(list.slice(0, 10)));
    renderProfileDropdown();
  }

  function getLiveLearningStats() {
    const enrolledIds = safeParse(ENROLLED_KEY, []);
    const progressMap = safeParse(PROGRESS_KEY, {});
    const totalCourses = Array.isArray(enrolledIds) ? enrolledIds.length : 0;

    let completedLessons = 0;
    Object.values(progressMap).forEach((arr) => {
      if (Array.isArray(arr)) completedLessons += arr.length;
    });

    let avgPct = 0;
    if (typeof window.SENSE_COURSES !== "undefined" && totalCourses > 0) {
      let sumPct = 0;
      enrolledIds.forEach((cid) => {
        const course = window.SENSE_COURSES.find((c) => c.id === cid);
        if (course && course.lessons.length > 0) {
          const done = Array.isArray(progressMap[cid]) ? progressMap[cid].length : 0;
          sumPct += Math.round((done / course.lessons.length) * 100);
        }
      });
      avgPct = Math.round(sumPct / totalCourses);
    } else if (completedLessons > 0) {
      avgPct = Math.min(100, completedLessons * 15);
    }

    let rank = "New Explorer";
    if (completedLessons >= 10) rank = "Master Scholar";
    else if (completedLessons >= 5) rank = "Focused Builder";
    else if (completedLessons >= 1 || totalCourses >= 1) rank = "Active Learner";

    return { totalCourses, completedLessons, avgPct, rank };
  }

  // =========================================================================
  // Toast Notifications (Bootstrap-conflict-free)
  // =========================================================================
  function ensureToastContainer() {
    let el = document.getElementById("sense-toast-container");
    if (!el) {
      el = document.createElement("div");
      el.id = "sense-toast-container";
      el.className = "sense-toast-container";
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    return el;
  }

  function showToast(message, type = "info") {
    const container = ensureToastContainer();
    const toast = document.createElement("div");
    toast.className = `sense-toast ${type}`;
    const iconSvg =
      type === "success"
        ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>`
        : `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;

    toast.innerHTML = `
      <span class="sense-toast-icon">${iconSvg}</span>
      <span style="flex:1;">${escapeHtml(message)}</span>
    `;
    container.appendChild(toast);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => toast.classList.add("show"));
    });

    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 350);
    }, 3200);
  }

  // =========================================================================
  // Profile Modal (Edit Profile / Sign In)
  // =========================================================================
  function ensureProfileModal() {
    let backdrop = document.getElementById("sense-profile-modal");
    if (backdrop) return backdrop;

    backdrop = document.createElement("div");
    backdrop.id = "sense-profile-modal";
    backdrop.className = "sense-modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "sense-modal-title");
    backdrop.innerHTML = `
      <div class="sense-modal-card">
        <div class="sense-modal-header">
          <h3 id="sense-modal-title" class="h5 mb-0 fw-bold">Learner Profile</h3>
          <button type="button" class="sense-modal-close" id="sense-modal-close" aria-label="Close modal">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <form id="sense-profile-form">
          <div class="p-4 d-flex flex-column gap-3">
            <div>
              <label for="profile-name-input" class="form-label fw-semibold small">Full Name</label>
              <input id="profile-name-input" class="form-control" type="text" required maxlength="40" />
            </div>
            <div>
              <label for="profile-role-input" class="form-label fw-semibold small">Learning Title / Role</label>
              <input id="profile-role-input" class="form-control" type="text" required maxlength="40" />
            </div>
            <div>
              <label for="profile-email-input" class="form-label fw-semibold small">Email</label>
              <input id="profile-email-input" class="form-control" type="email" required maxlength="60" />
            </div>
            <div>
              <label class="form-label fw-semibold small d-block">Avatar Accent</label>
              <div class="color-swatches" id="profile-color-swatches">
                ${AVATAR_GRADIENTS.map(
                  (g) => `
                  <button
                    type="button"
                    class="color-swatch"
                    data-gradient="${escapeHtml(g.value)}"
                    style="background:${g.value};"
                    title="${escapeHtml(g.label)}"
                    aria-label="${escapeHtml(g.label)}"
                  ></button>
                `
                ).join("")}
              </div>
            </div>
          </div>
          <div class="px-4 pb-4 d-flex justify-content-end gap-2">
            <button type="button" class="btn btn-outline" id="sense-modal-cancel">Cancel</button>
            <button type="submit" class="btn btn-primary">Save Profile</button>
          </div>
        </form>
      </div>
    `;
    document.body.appendChild(backdrop);

    const closeModal = () => backdrop.classList.remove("open");
    backdrop.querySelector("#sense-modal-close").addEventListener("click", closeModal);
    backdrop.querySelector("#sense-modal-cancel").addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });

    let selectedGradient = getProfile().avatarGradient;
    backdrop.querySelectorAll(".color-swatch").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedGradient = btn.dataset.gradient;
        backdrop.querySelectorAll(".color-swatch").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    backdrop.querySelector("#sense-profile-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = backdrop.querySelector("#profile-name-input").value.trim() || DEFAULT_PROFILE.name;
      const role = backdrop.querySelector("#profile-role-input").value.trim() || DEFAULT_PROFILE.role;
      const email = backdrop.querySelector("#profile-email-input").value.trim() || DEFAULT_PROFILE.email;
      saveProfile({ name, role, email, avatarGradient: selectedGradient, signedIn: true });
      logActivity(`Updated profile settings (${name})`);
      showToast("Profile updated successfully!", "success");
      closeModal();
    });

    backdrop._syncFields = () => {
      const p = getProfile();
      selectedGradient = p.avatarGradient;
      backdrop.querySelector("#profile-name-input").value = p.name;
      backdrop.querySelector("#profile-role-input").value = p.role;
      backdrop.querySelector("#profile-email-input").value = p.email;
      backdrop.querySelectorAll(".color-swatch").forEach((b) => {
        b.classList.toggle("active", b.dataset.gradient === p.avatarGradient);
      });
    };

    return backdrop;
  }

  function openProfileModal() {
    const backdrop = ensureProfileModal();
    backdrop._syncFields();
    backdrop.classList.add("open");
  }

  // =========================================================================
  // Profile Icon & Interactive Dropdowns (Inside Animated Sidebar)
  // =========================================================================
  let dropdownOpen = false;
  let openSubMenuId = null;

  function updateSidebarGoalSummary() {
    const el = document.getElementById("sidebar-goal-summary");
    if (!el) return;
    const p = getProfile();
    el.textContent = `${p.dailyGoal} • ${p.focusTrack}`;
  }

  function renderProfileDropdown() {
    const host = document.getElementById("profile-menu-container");
    if (!host) return;

    const profile = getProfile();
    const theme = getTheme();
    const stats = getLiveLearningStats();
    const activities = getActivityLog();
    const initials = profile.signedIn ? getInitials(profile.name) : "G";
    const displayName = profile.signedIn ? profile.name : "Guest Learner";
    const displayRole = profile.signedIn ? profile.role : "Signed out";

    document.documentElement.style.setProperty("--user-avatar-bg", profile.avatarGradient);

    host.innerHTML = `
      <div class="profile-menu-wrap">
        <button
          type="button"
          id="sense-profile-trigger"
          class="profile-circle-btn"
          aria-haspopup="true"
          aria-expanded="${dropdownOpen ? "true" : "false"}"
          aria-label="Toggle profile dropdown"
          title="${escapeHtml(displayName)}"
        >
          <span class="profile-avatar">
            ${escapeHtml(initials)}
            <span class="profile-status-dot" style="${profile.signedIn ? "" : "background:#94a3b8;"}"></span>
          </span>
        </button>

        <div class="profile-trigger-info">
          <span class="profile-trigger-name">${escapeHtml(displayName)}</span>
          <span class="profile-trigger-role">${escapeHtml(displayRole)}</span>
          <button
            type="button"
            id="sense-profile-pill-trigger"
            class="profile-pill-btn"
            aria-expanded="${dropdownOpen ? "true" : "false"}"
          >
            <span>Profile Menu</span>
            <span class="profile-chevron">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </span>
          </button>
        </div>

        <div id="sense-profile-dropdown" class="profile-dropdown ${dropdownOpen ? "open" : ""}" role="region" aria-label="Profile options">
          <div class="profile-dropdown-inner">
            <div class="pd-header">
              <span class="profile-avatar profile-avatar-sm">
                ${escapeHtml(initials)}
                <span class="profile-status-dot" style="${profile.signedIn ? "" : "background:#94a3b8;width:9px;height:9px;"}"></span>
              </span>
              <div class="pd-user-meta">
                <div class="pd-user-name">${escapeHtml(displayName)}</div>
                <div class="pd-user-email">${escapeHtml(profile.signedIn ? profile.email : "Sign in to sync your profile")}</div>
                <span class="pd-rank-pill">${escapeHtml(stats.rank)}</span>
              </div>
            </div>

            <div class="pd-stats-row">
              <div class="pd-stat">
                <div class="pd-stat-val">${stats.totalCourses}</div>
                <div class="pd-stat-lbl">Courses</div>
              </div>
              <div class="pd-stat">
                <div class="pd-stat-val">${stats.completedLessons}</div>
                <div class="pd-stat-lbl">Lessons</div>
              </div>
              <div class="pd-stat">
                <div class="pd-stat-val">${stats.avgPct}%</div>
                <div class="pd-stat-lbl">Progress</div>
              </div>
            </div>

            <div class="pd-section-label">Preferences &amp; Activity</div>

            <button type="button" class="pd-item pd-sub-toggle" data-sub-target="goal" aria-expanded="${openSubMenuId === "goal"}">
              <span class="pd-item-left">
                <span class="pd-item-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg></span>
                <span>Daily Study Goal</span>
              </span>
              <span class="pd-item-left" style="gap:5px;">
                <span class="pd-item-badge">${escapeHtml(profile.dailyGoal)}</span>
                <span class="pd-sub-chevron"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
              </span>
            </button>
            <div class="pd-sub-menu ${openSubMenuId === "goal" ? "open" : ""}" data-sub-panel="goal">
              <div class="pd-sub-inner">
                <div class="pd-chip-group">
                  ${["15 min/day", "30 min/day", "45 min/day", "60 min/day"]
                    .map(
                      (g) =>
                        `<button type="button" class="pd-chip ${profile.dailyGoal === g ? "active" : ""}" data-set-goal="${escapeHtml(g)}">${escapeHtml(g)}</button>`
                    )
                    .join("")}
                </div>
              </div>
            </div>

            <button type="button" class="pd-item pd-sub-toggle" data-sub-target="track" aria-expanded="${openSubMenuId === "track"}">
              <span class="pd-item-left">
                <span class="pd-item-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg></span>
                <span>Focus Track</span>
              </span>
              <span class="pd-item-left" style="gap:5px;">
                <span class="pd-item-badge">${escapeHtml(profile.focusTrack)}</span>
                <span class="pd-sub-chevron"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
              </span>
            </button>
            <div class="pd-sub-menu ${openSubMenuId === "track" ? "open" : ""}" data-sub-panel="track">
              <div class="pd-sub-inner">
                <div class="pd-chip-group">
                  ${["All", "Computer Science", "Data Science", "Business", "Design"]
                    .map(
                      (t) =>
                        `<button type="button" class="pd-chip ${profile.focusTrack === t ? "active" : ""}" data-set-track="${escapeHtml(t)}">${escapeHtml(t)}</button>`
                    )
                    .join("")}
                </div>
              </div>
            </div>

            <button type="button" class="pd-item pd-sub-toggle" data-sub-target="activity" aria-expanded="${openSubMenuId === "activity"}">
              <span class="pd-item-left">
                <span class="pd-item-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg></span>
                <span>Recent Activity</span>
              </span>
              <span class="pd-item-left" style="gap:5px;">
                <span class="pd-item-badge">${activities.length}</span>
                <span class="pd-sub-chevron"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
              </span>
            </button>
            <div class="pd-sub-menu ${openSubMenuId === "activity" ? "open" : ""}" data-sub-panel="activity">
              <div class="pd-sub-inner">
                <div class="pd-activity-list">
                  ${
                    activities.length === 0
                      ? `<div class="pd-activity-item">No recent learning activity yet. Start a course!</div>`
                      : activities
                          .slice(0, 4)
                          .map(
                            (item) => `
                            <div class="pd-activity-item">
                              ${escapeHtml(item.text)}
                              <span class="pd-activity-time">${escapeHtml(item.time)}</span>
                            </div>
                          `
                          )
                          .join("")
                  }
                </div>
              </div>
            </div>

            <div class="pd-divider"></div>

            <div class="pd-theme-switch" role="group" aria-label="Theme">
              <button type="button" class="pd-theme-opt ${theme === "light" ? "active" : ""}" data-theme-opt="light">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
                Light
              </button>
              <button type="button" class="pd-theme-opt ${theme === "dark" ? "active" : ""}" data-theme-opt="dark">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
                Dark
              </button>
            </div>

            <div class="pd-divider"></div>

            <button type="button" class="pd-item" id="pd-edit-profile-btn">
              <span class="pd-item-left">
                <span class="pd-item-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></span>
                <span>Edit Profile Settings</span>
              </span>
            </button>

            <button type="button" class="pd-item ${profile.signedIn ? "danger" : ""}" id="pd-auth-toggle-btn">
              <span class="pd-item-left">
                <span class="pd-item-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg></span>
                <span>${profile.signedIn ? "Sign Out" : "Sign In as Learner"}</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    `;

    updateSidebarGoalSummary();
    syncLogoutButtonState(profile);

    const trigger = host.querySelector("#sense-profile-trigger");
    const pillTrigger = host.querySelector("#sense-profile-pill-trigger");
    const menu = host.querySelector("#sense-profile-dropdown");

    const toggleDropdown = (e) => {
      e.stopPropagation();
      const shell = document.querySelector(".app-shell");
      if (shell && shell.classList.contains("sidebar-collapsed")) {
        shell.classList.remove("sidebar-collapsed");
        dropdownOpen = true;
      } else {
        dropdownOpen = !dropdownOpen;
      }
      menu.classList.toggle("open", dropdownOpen);
      trigger.setAttribute("aria-expanded", String(dropdownOpen));
      if (pillTrigger) pillTrigger.setAttribute("aria-expanded", String(dropdownOpen));
    };

    trigger.addEventListener("click", toggleDropdown);
    if (pillTrigger) pillTrigger.addEventListener("click", toggleDropdown);

    host.querySelectorAll(".pd-sub-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.subTarget;
        openSubMenuId = openSubMenuId === target ? null : target;
        host.querySelectorAll(".pd-sub-toggle").forEach((b) => {
          b.setAttribute("aria-expanded", String(b.dataset.subTarget === openSubMenuId));
        });
        host.querySelectorAll(".pd-sub-menu").forEach((panel) => {
          panel.classList.toggle("open", panel.dataset.subPanel === openSubMenuId);
        });
      });
    });

    host.querySelectorAll("[data-set-goal]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const goal = chip.dataset.setGoal;
        saveProfile({ dailyGoal: goal });
        logActivity(`Set daily study goal to ${goal}`);
        showToast(`Daily goal updated to ${goal}`, "success");
      });
    });

    host.querySelectorAll("[data-set-track]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const track = chip.dataset.setTrack;
        saveProfile({ focusTrack: track });
        logActivity(`Updated focus track to ${track}`);
        showToast(`Focus track set to ${track}`, "success");
      });
    });

    host.querySelectorAll("[data-theme-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextTheme = btn.dataset.themeOpt;
        applyTheme(nextTheme);
        showToast(`Switched to ${nextTheme} mode`);
      });
    });

    host.querySelector("#pd-edit-profile-btn").addEventListener("click", openProfileModal);

    host.querySelector("#pd-auth-toggle-btn").addEventListener("click", () => {
      const current = getProfile();
      if (current.signedIn) {
        saveProfile({ signedIn: false });
        showToast("Signed out to Guest mode");
      } else {
        openProfileModal();
      }
    });
  }

  // =========================================================================
  // Animated Sidebar Toggle & Responsive Drawer
  // =========================================================================
  function syncLogoutButtonState(profile) {
    const logoutBtn = document.getElementById("sidebar-logout-btn");
    if (!logoutBtn) return;
    const textEl = logoutBtn.querySelector(".sidebar-logout-text");
    if (textEl) {
      textEl.textContent = profile.signedIn ? "Logout" : "Sign In";
    }
    logoutBtn.setAttribute("aria-label", profile.signedIn ? "Logout" : "Sign In");
  }

  function setupSidebarAndShortcuts() {
    const shell = document.querySelector(".app-shell");
    const toggleBtn = document.getElementById("sidebar-toggle-btn");
    const backdrop = document.getElementById("sidebar-backdrop");
    const logoutBtn = document.getElementById("sidebar-logout-btn");

    if (logoutBtn) {
      syncLogoutButtonState(getProfile());
      logoutBtn.addEventListener("click", () => {
        const current = getProfile();
        if (current.signedIn) {
          saveProfile({ signedIn: false });
          logActivity("Logged out to Guest mode");
          showToast("Logged out successfully");
        } else {
          openProfileModal();
        }
      });
    }

    if (shell && toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const isMobile = window.innerWidth < 992;
        if (isMobile) {
          const open = shell.classList.toggle("sidebar-mobile-open");
          toggleBtn.setAttribute("aria-expanded", String(open));
        } else {
          const collapsed = shell.classList.toggle("sidebar-collapsed");
          toggleBtn.setAttribute("aria-expanded", String(!collapsed));
        }
      });
    }

    if (shell && backdrop) {
      backdrop.addEventListener("click", () => {
        shell.classList.remove("sidebar-mobile-open");
        if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (shell) shell.classList.remove("sidebar-mobile-open");
        const modal = document.getElementById("sense-profile-modal");
        if (modal) modal.classList.remove("open");
      }
      if (
        e.key === "/" &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)
      ) {
        const searchInput = document.getElementById("search-input");
        if (searchInput) {
          e.preventDefault();
          searchInput.focus();
        }
      }
    });
  }

  // =========================================================================
  // Professional Scroll, Parallax, Tilt & Reveal Engine (No Top Scroll Bar)
  // =========================================================================
  let revealObserver = null;
  let counterObserver = null;
  let scrollTicking = false;

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function updateScrollEffects() {
    scrollTicking = false;
    const scrollY = window.scrollY || window.pageYOffset || 0;

    // Navbar Scroll Morph
    const navbar = document.querySelector(".sense-navbar");
    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 18);
    }

    if (prefersReducedMotion()) return;

    const vh = window.innerHeight || 800;

    // Viewport-centered Parallax Layers
    document.querySelectorAll("[data-parallax]").forEach((el) => {
      const speed = parseFloat(el.dataset.parallax || "0.15");
      const speedX = parseFloat(el.dataset.parallaxX || "0");
      const rot = parseFloat(el.dataset.parallaxRotate || "0");
      const rect = el.getBoundingClientRect();
      const centerOffset = rect.top + rect.height / 2 - vh / 2;
      const moveY = Math.max(-140, Math.min(140, centerOffset * speed));
      const moveX = Math.max(-100, Math.min(100, centerOffset * speedX));
      const rotateDeg = rot ? Math.max(-18, Math.min(18, (centerOffset / vh) * rot)) : 0;

      el.style.transform = `translate3d(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px, 0)${
        rot ? ` rotate(${rotateDeg.toFixed(2)}deg)` : ""
      }`;
    });

    // Scroll-Linked Timeline Progress Line
    document.querySelectorAll("[data-scroll-line]").forEach((line) => {
      const container = line.closest("[data-scroll-container]") || line.parentElement;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const total = rect.height;
      const scrolledIn = vh * 0.65 - rect.top;
      const ratio = total > 0 ? Math.min(1, Math.max(0.08, scrolledIn / total)) : 1;
      line.style.transform = `scaleY(${ratio.toFixed(4)})`;
    });
  }

  function requestScrollUpdate() {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollEffects);
    }
  }

  function setupHeroMouseParallax(root = document) {
    if (prefersReducedMotion()) return;
    root.querySelectorAll("[data-mouse-scene]").forEach((scene) => {
      if (scene.dataset.mouseBound === "1") return;
      scene.dataset.mouseBound = "1";
      scene.addEventListener("mousemove", (e) => {
        const rect = scene.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        scene.querySelectorAll("[data-mouse-depth]").forEach((layer) => {
          const depth = parseFloat(layer.dataset.mouseDepth || "16");
          layer.style.transform = `translate3d(${(nx * depth).toFixed(1)}px, ${(ny * depth).toFixed(1)}px, 0)`;
        });
      });

      scene.addEventListener("mouseleave", () => {
        scene.querySelectorAll("[data-mouse-depth]").forEach((layer) => {
          layer.style.transform = "translate3d(0, 0, 0)";
        });
      });
    });
  }

  function bindTiltCards(root = document) {
    if (prefersReducedMotion()) return;
    root.querySelectorAll("[data-tilt]").forEach((card) => {
      if (card.dataset.tiltBound === "1") return;
      card.dataset.tiltBound = "1";

      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = (x / rect.width) * 100;
        const py = (y / rect.height) * 100;
        const rx = ((y / rect.height) - 0.5) * -7;
        const ry = ((x / rect.width) - 0.5) * 7;

        card.style.setProperty("--mx", `${px.toFixed(1)}%`);
        card.style.setProperty("--my", `${py.toFixed(1)}%`);
        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
      });
    });
  }

  function observeReveals(root = document) {
    const items = root.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const delay = Number(el.dataset.revealDelay || 0);
            if (delay > 0) {
              el.style.transitionDelay = `${delay}ms`;
            }
            el.classList.add("is-visible");
            revealObserver.unobserve(el);
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
      );
    }

    root.querySelectorAll("[data-reveal-stagger]").forEach((group) => {
      const step = Number(group.dataset.revealStagger || 70);
      group.querySelectorAll("[data-reveal]").forEach((child, idx) => {
        if (!child.dataset.revealDelay) {
          child.dataset.revealDelay = String(Math.min(idx * step, 420));
        }
      });
    });

    const vh = window.innerHeight || 800;
    items.forEach((el) => {
      if (el.classList.contains("is-visible")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        const delay = Number(el.dataset.revealDelay || 0);
        setTimeout(() => {
          el.classList.add("is-visible");
        }, Math.min(delay, 320));
      } else {
        revealObserver.observe(el);
      }
    });
  }

  function observeCounters(root = document) {
    const counters = root.querySelectorAll("[data-count-to]");
    if (!counters.length) return;

    const animateCounter = (el) => {
      if (el.dataset.counted === "1") return;
      el.dataset.counted = "1";
      const target = parseFloat(el.dataset.countTo || "0");
      const suffix = el.dataset.countSuffix || "";
      const prefix = el.dataset.countPrefix || "";
      const decimals = Number(el.dataset.countDecimals || 0);

      if (prefersReducedMotion()) {
        el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
        return;
      }

      const duration = 1150;
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = target * eased;
        el.textContent = `${prefix}${current.toFixed(decimals)}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
        else el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
      };
      requestAnimationFrame(tick);
    };

    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      counters.forEach(animateCounter);
      return;
    }

    if (!counterObserver) {
      counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.25 }
      );
    }

    counters.forEach((el) => counterObserver.observe(el));
  }

  function refreshMotion(root = document) {
    setupHeroMouseParallax(root);
    observeReveals(root);
    observeCounters(root);
    bindTiltCards(root);
    requestScrollUpdate();
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderProfileDropdown();
    setupSidebarAndShortcuts();
    setupHeroMouseParallax();
    refreshMotion(document);

    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate, { passive: true });
  });

  window.SenseMotion = {
    getProfile,
    saveProfile,
    logActivity,
    showToast,
    renderProfileDropdown,
    refreshMotion,
    applyTheme,
    getTheme
  };
})();
