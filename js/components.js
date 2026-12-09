/* ==========================================================================
   Sense Learning Platform — Reusable UI Components, Modals & Navigation
   ========================================================================== */

window.SenseUI = (function () {
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatReviews(n) {
    if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
    return String(n);
  }

  function showToast(message, variant = "info") {
    const region = document.getElementById("toast-region");
    if (!region) return;
    const toast = document.createElement("div");
    toast.className = `toast toast--${variant}`;
    toast.innerHTML = `<span>${escapeHtml(message)}</span>`;
    region.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "opacity 180ms ease, transform 180ms ease";
      setTimeout(() => toast.remove(), 200);
    }, 3200);
  }

  function getCourseIcon(course) {
    const d = (course.domain || "").toLowerCase();
    const id = (course.id || "").toLowerCase();

    if (id.includes("ai") || id.includes("ml-")) {
      return {
        themeClass: "course-card__media--ai",
        svg: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a4 4 0 0 1 4 4v1a3 3 0 0 1 2 2.83V11a3 3 0 0 1-2 2.83V16a4 4 0 0 1-8 0v-2.17A3 3 0 0 1 6 11V9.83A3 3 0 0 1 8 7V6a4 4 0 0 1 4-4z"/><path d="M9 10h.01"/><path d="M15 10h.01"/><path d="M10 14h4"/></svg>`
      };
    }
    if (d === "data science") {
      return {
        themeClass: "",
        svg: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`
      };
    }
    if (d === "design") {
      return {
        themeClass: "course-card__media--design",
        svg: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>`
      };
    }
    if (d === "information technology") {
      return {
        themeClass: "course-card__media--security",
        svg: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`
      };
    }
    if (d === "computer science") {
      return {
        themeClass: "",
        svg: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`
      };
    }
    if (d === "personal development") {
      return {
        themeClass: "course-card__media--wellness",
        svg: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`
      };
    }
    return {
      themeClass: "course-card__media--business",
      svg: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`
    };
  }

  function renderCourseCard(course, options = {}) {
    const { showProgress = false } = options;
    const isSaved = SenseState.isSaved(course.id);
    const isEnrolled = SenseState.isEnrolled(course.id);
    const progress = showProgress ? SenseState.getCourseProgress(course) : null;
    const iconData = getCourseIcon(course);

    return `
      <article class="course-card" data-course-card="${escapeHtml(course.id)}" tabindex="0" role="link" aria-label="${escapeHtml(course.title)} by ${escapeHtml(course.provider)}">
        <div class="course-card__media ${iconData.themeClass}">
          <div class="course-card__icon-wrap" aria-hidden="true">${iconData.svg}</div>
          <div class="course-card__top-tags">
            ${course.isFree ? `<span class="course-card__tag course-card__tag--free">Free</span>` : ""}
            ${course.isAiEnhanced ? `<span class="course-card__tag course-card__tag--ai">AI Skills</span>` : ""}
            ${course.isPlus && !course.isFree ? `<span class="course-card__tag">PLUS</span>` : ""}
          </div>
          <button
            type="button"
            class="course-card__save ${isSaved ? "is-saved" : ""}"
            data-action="toggle-save"
            data-course-id="${escapeHtml(course.id)}"
            aria-label="${isSaved ? "Remove from saved courses" : "Save course"}"
            title="${isSaved ? "Saved" : "Save course"}"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
          </button>
        </div>

        <div class="course-card__body">
          <div class="course-card__provider">
            <span class="provider-mini-logo" style="color:${escapeHtml(course.providerColor)}">${escapeHtml(course.providerAbbr)}</span>
            <span class="course-card__provider-name">${escapeHtml(course.provider)}</span>
          </div>

          <h3 class="course-card__title">${escapeHtml(course.title)}</h3>

          <p class="course-card__skills">
            <strong>Skills you'll gain:</strong> ${escapeHtml(course.skills.slice(0, 4).join(", "))}
          </p>

          <div class="course-card__footer">
            <div class="course-card__rating">
              <span class="star-icon" aria-hidden="true">&#9733;</span>
              <span class="rating-score">${course.rating.toFixed(1)}</span>
              <span class="rating-count">(${formatReviews(course.reviewsCount)} reviews)</span>
            </div>
            <div class="course-card__meta">
              ${escapeHtml(course.level)} &middot; ${escapeHtml(course.type)} &middot; ${escapeHtml(course.durationBucket)}
            </div>
            ${
              showProgress && progress
                ? `
              <div class="course-card__progress">
                <div style="display:flex;justify-content:space-between;font-size:0.75rem;margin-bottom:4px;">
                  <span style="font-weight:700;color:${progress.percent === 100 ? "var(--color-success)" : "var(--color-primary)"}">${progress.percent}% complete</span>
                  <span style="color:var(--text-muted)">${progress.completed}/${progress.total} lessons</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill ${progress.percent === 100 ? "progress-fill--done" : ""}" style="width:${progress.percent}%"></div>
                </div>
                <a href="#/learn/${escapeHtml(course.id)}" class="btn btn-primary btn-sm btn-block" style="margin-top:10px;">
                  ${progress.percent === 100 ? "Review Course" : "Resume Learning"}
                </a>
              </div>`
                : isEnrolled
                ? `<div style="margin-top:4px;"><span class="badge badge--success">Enrolled &middot; Go to course</span></div>`
                : ""
            }
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     Modal Framework
     ------------------------------------------------------------------------ */
  function openModal(html, { wide = false } = {}) {
    const backdrop = document.getElementById("modal-backdrop");
    const dialog = document.getElementById("modal-dialog");
    if (!backdrop || !dialog) return;

    dialog.className = wide ? "modal-dialog modal-dialog--wide" : "modal-dialog";
    dialog.innerHTML = `
      <button type="button" class="modal-close" data-action="close-modal" aria-label="Close dialog">&times;</button>
      ${html}
    `;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const backdrop = document.getElementById("modal-backdrop");
    if (!backdrop) return;
    backdrop.hidden = true;
    document.body.style.overflow = "";
  }

  function openAuthModal(mode = "signup") {
    const isLogin = mode === "login";
    openModal(`
      <h2 class="modal-title" id="modal-title">${isLogin ? "Welcome back" : "Sign up for free"}</h2>
      <p class="modal-subtitle">${isLogin ? "Log in to continue your courses and certificates on Sense." : "Learn on your own time from top universities and companies."}</p>

      <form id="auth-modal-form">
        ${
          !isLogin
            ? `
          <div class="form-group">
            <label class="form-label" for="auth-name">Full Name</label>
            <input class="form-input" id="auth-name" type="text" placeholder="Enter your full name" required />
          </div>`
            : ""
        }
        <div class="form-group">
          <label class="form-label" for="auth-email">Email</label>
          <input class="form-input" id="auth-email" type="email" placeholder="name@email.com" value="${isLogin ? "alex.morgan@sense.edu" : ""}" required />
        </div>
        <div class="form-group">
          <label class="form-label" for="auth-password">Password</label>
          <input class="form-input" id="auth-password" type="password" placeholder="Between 8 and 72 characters" value="••••••••" required />
        </div>
        <button type="submit" class="btn btn-primary btn-block">${isLogin ? "Log In" : "Join for Free"}</button>
      </form>

      <div style="margin:18px 0;text-align:center;color:var(--text-muted);font-size:0.8125rem;">or</div>

      <button type="button" class="btn btn-ghost btn-block" id="demo-instant-login">
        Continue instantly as Alex Morgan (Demo Learner)
      </button>

      <p style="margin-top:18px;text-align:center;font-size:0.875rem;color:var(--text-muted);">
        ${
          isLogin
            ? `New to Sense? <button type="button" class="btn-text" data-action="open-signup">Sign up</button>`
            : `Already on Sense? <button type="button" class="btn-text" data-action="open-login">Log in</button>`
        }
      </p>
    `);

    const form = document.getElementById("auth-modal-form");
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("auth-email")?.value || "alex.morgan@sense.edu";
      const nameInput = document.getElementById("auth-name");
      const name = nameInput ? nameInput.value : email.split("@")[0].replace(/[._]/g, " ");
      SenseState.login(name, email);
      closeModal();
      showToast(`Signed in as ${SenseState.get().user.name}`, "success");
    });

    document.getElementById("demo-instant-login")?.addEventListener("click", () => {
      SenseState.login("Alex Morgan", "alex.morgan@sense.edu");
      closeModal();
      showToast("Welcome back, Alex Morgan!", "success");
    });
  }

  function openPlusModal() {
    const isMember = SenseState.get().isPlusMember;
    openModal(
      `
      <div class="plus-wordmark">
        <span class="plus-wordmark__brand">sense</span>
        <span class="plus-wordmark__pill">PLUS</span>
      </div>
      <h2 class="modal-title" id="modal-title">Unlimited access to 7,000+ world-class courses</h2>
      <p class="modal-subtitle">Earn unlimited certificates, switch between programs anytime, and access hands-on projects for one monthly or annual rate.</p>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px;">
        <div style="border:1px solid var(--border-light);border-radius:var(--radius-md);padding:18px;">
          <div style="font-size:0.8125rem;font-weight:700;color:var(--text-muted);margin-bottom:6px;">MONTHLY</div>
          <div style="font-size:1.75rem;font-weight:800;">$59 <span style="font-size:0.875rem;font-weight:500;color:var(--text-muted)">/mo</span></div>
          <p style="font-size:0.8125rem;color:var(--text-muted);margin:8px 0 14px;">7-day free trial &middot; Cancel anytime</p>
          <button type="button" class="btn btn-outline btn-block btn-sm" id="activate-plus-monthly">${isMember ? "Active Plan" : "Start Free Trial"}</button>
        </div>
        <div style="border:2px solid var(--color-primary);background:var(--bg-highlight);border-radius:var(--radius-md);padding:18px;position:relative;">
          <span class="badge badge--blue" style="margin-bottom:6px;">BEST VALUE &middot; SAVE 40%</span>
          <div style="font-size:1.75rem;font-weight:800;">$399 <span style="font-size:0.875rem;font-weight:500;color:var(--text-muted)">/yr</span></div>
          <p style="font-size:0.8125rem;color:var(--text-muted);margin:8px 0 14px;">14-day money-back guarantee</p>
          <button type="button" class="btn btn-primary btn-block btn-sm" id="activate-plus-annual">${isMember ? "Sense Plus Active" : "Start Annual Plan"}</button>
        </div>
      </div>

      <ul style="padding-left:18px;margin:0;color:var(--text-secondary);font-size:0.875rem;display:flex;flex-direction:column;gap:6px;">
        <li>Access 90% of all Professional Certificates &amp; Specializations on Sense</li>
        <li>Earn verified certificates at zero additional cost</li>
        <li>Learn directly from Google, IBM, Meta, Stanford Online, and Yale</li>
      </ul>
    `,
      { wide: true }
    );

    const activate = () => {
      if (!SenseState.get().user) {
        SenseState.login("Alex Morgan", "alex.morgan@sense.edu");
      }
      SenseState.activatePlus();
      closeModal();
      showToast("Sense Plus trial activated! Unlimited certificates unlocked.", "success");
    };
    document.getElementById("activate-plus-monthly")?.addEventListener("click", activate);
    document.getElementById("activate-plus-annual")?.addEventListener("click", activate);
  }

  function openEnrollModal(course) {
    openModal(`
      <span class="badge badge--blue" style="margin-bottom:10px;">${escapeHtml(course.provider)}</span>
      <h2 class="modal-title" id="modal-title">${escapeHtml(course.title)}</h2>
      <p class="modal-subtitle">Choose how you'd like to enroll and start learning today.</p>

      <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:18px;">
        <div style="border:2px solid var(--color-primary);background:var(--bg-highlight);border-radius:var(--radius-md);padding:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong>7-Day Free Trial (Full Certificate Access)</strong>
            <span class="badge badge--blue">Recommended</span>
          </div>
          <p style="font-size:0.8125rem;color:var(--text-secondary);margin-bottom:12px;">
            Unlock all graded assignments, quizzes, and your verified shareable certificate from ${escapeHtml(course.provider)}. Cancel anytime during your trial.
          </p>
          <button type="button" class="btn btn-primary btn-block btn-sm" id="confirm-enroll-cert">Start Free Trial &amp; Go to Course</button>
        </div>

        <div style="border:1px solid var(--border-light);border-radius:var(--radius-md);padding:16px;">
          <strong style="display:block;margin-bottom:6px;">Audit Course Materials (Free)</strong>
          <p style="font-size:0.8125rem;color:var(--text-muted);margin-bottom:12px;">
            Watch video lectures, browse readings, and explore transcripts at no cost. Certificates require upgrading later.
          </p>
          <button type="button" class="btn btn-ghost btn-block btn-sm" id="confirm-enroll-audit">Enroll in Audit Mode</button>
        </div>
      </div>
    `);

    const completeEnrollment = (mode) => {
      if (!SenseState.get().user) {
        SenseState.login("Alex Morgan", "alex.morgan@sense.edu");
      }
      SenseState.enroll(course.id, mode);
      closeModal();
      showToast(`Enrolled in ${course.title}!`, "success");
      window.location.hash = `#/learn/${course.id}`;
    };

    document.getElementById("confirm-enroll-cert")?.addEventListener("click", () => completeEnrollment("certificate"));
    document.getElementById("confirm-enroll-audit")?.addEventListener("click", () => completeEnrollment("audit"));
  }

  function openCertificateModal(course) {
    const learnerName = SenseState.get().user?.name || "Alex Morgan";
    const progress = SenseState.getCourseProgress(course);
    const isCompleted = progress.percent === 100;
    const certId = `SNS-${course.id.slice(0, 4).toUpperCase()}-2026-8492`;

    openModal(
      `
      <div class="certificate-mockup">
        <div class="certificate-mockup__seal">${escapeHtml(course.providerAbbr)}</div>
        <div style="font-size:0.75rem;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:var(--color-primary);margin-bottom:6px;">
          ${isCompleted ? "Verified Certificate of Completion" : "Certificate Preview"}
        </div>
        <h2 class="modal-title" id="modal-title" style="padding:0;font-family:var(--font-serif);font-size:1.75rem;">
          ${escapeHtml(learnerName)}
        </h2>
        <p style="font-size:0.9375rem;color:var(--text-secondary);margin:8px 0;">has successfully completed the online program</p>
        <h3 style="font-size:1.25rem;font-weight:700;color:var(--text-primary);margin-bottom:12px;">
          ${escapeHtml(course.title)}
        </h3>
        <p style="font-size:0.875rem;color:var(--text-muted);margin-bottom:22px;">
          Authorized by <strong>${escapeHtml(course.provider)}</strong> &amp; delivered via <strong>Sense</strong>
        </p>
        <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--border-light);padding-top:14px;font-size:0.75rem;color:var(--text-muted);">
          <span>Instructor: ${escapeHtml(course.instructor)}</span>
          <span>Credential ID: ${escapeHtml(certId)}</span>
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:18px;flex-wrap:wrap;">
        <span style="font-size:0.8125rem;color:var(--text-muted);">
          ${isCompleted ? "Ready to share on LinkedIn or download." : `Current progress: ${progress.percent}%. Complete all lessons to unlock official download.`}
        </span>
        <div style="display:flex;gap:10px;">
          <button type="button" class="btn btn-outline btn-sm" id="copy-cert-link">Copy Verification Link</button>
          <button type="button" class="btn btn-primary btn-sm" id="print-cert-btn">Print / Save PDF</button>
        </div>
      </div>
    `,
      { wide: true }
    );

    document.getElementById("copy-cert-link")?.addEventListener("click", () => {
      showToast(`Verification link (${certId}) copied to clipboard!`, "success");
    });
    document.getElementById("print-cert-btn")?.addEventListener("click", () => {
      window.print();
    });
  }

  /* ------------------------------------------------------------------------
     Header Mega Menu & Live Search
     ------------------------------------------------------------------------ */
  function initExploreMenu() {
    const btn = document.getElementById("explore-btn");
    const menu = document.getElementById("explore-megamenu");
    const domainsEl = document.getElementById("megamenu-domains");
    const detailsEl = document.getElementById("megamenu-details");
    if (!btn || !menu || !domainsEl || !detailsEl) return;

    let activeDomainId = SenseData.EXPLORE_DOMAINS[0].id;

    function renderMenuContent() {
      domainsEl.innerHTML = SenseData.EXPLORE_DOMAINS.map(
        (d) => `
        <button type="button" class="megamenu-domain-btn ${d.id === activeDomainId ? "is-active" : ""}" data-domain-hover="${escapeHtml(d.id)}">
          <span>${escapeHtml(d.label)}</span>
          <span>&rsaquo;</span>
        </button>`
      ).join("");

      const domain = SenseData.EXPLORE_DOMAINS.find((d) => d.id === activeDomainId) || SenseData.EXPLORE_DOMAINS[0];
      const featured = domain.featuredIds
        .map((id) => SenseData.COURSES.find((c) => c.id === id))
        .filter(Boolean);

      detailsEl.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;padding-bottom:10px;border-bottom:1px solid var(--border-light);">
          <h3 style="margin:0;font-size:1.125rem;">${escapeHtml(domain.label)}</h3>
          <a href="#/browse?domain=${encodeURIComponent(domain.id)}" class="btn-text" data-close-megamenu>View all in ${escapeHtml(domain.label)} &rarr;</a>
        </div>
        <div class="megamenu-grid">
          <div class="megamenu-col">
            <h4>Popular Certificates &amp; Courses</h4>
            <ul class="megamenu-list">
              ${featured
                .map(
                  (c) => `
                <li>
                  <a href="#/course/${escapeHtml(c.id)}" data-close-megamenu>
                    ${escapeHtml(c.title)}
                    <span>${escapeHtml(c.provider)} &middot; ${escapeHtml(c.type)}</span>
                  </a>
                </li>`
                )
                .join("")}
            </ul>
            <h4 style="margin-top:20px;">In-Demand Roles</h4>
            <ul class="megamenu-list">
              ${domain.roles
                .map((r) => `<li><a href="#/careers" data-close-megamenu>${escapeHtml(r)}</a></li>`)
                .join("")}
            </ul>
          </div>
          <div class="megamenu-col">
            <h4>Popular Skills</h4>
            <div class="skills-wrap">
              ${domain.skills
                .map(
                  (s) => `
                <a href="#/browse?q=${encodeURIComponent(s)}" class="skill-chip" style="text-decoration:none;" data-close-megamenu>
                  ${escapeHtml(s)}
                </a>`
                )
                .join("")}
            </div>
          </div>
        </div>
      `;
    }

    renderMenuContent();

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = menu.hidden;
      menu.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
    });

    domainsEl.addEventListener("mouseover", (e) => {
      const target = e.target.closest("[data-domain-hover]");
      if (!target) return;
      const next = target.getAttribute("data-domain-hover");
      if (next && next !== activeDomainId) {
        activeDomainId = next;
        renderMenuContent();
      }
    });

    domainsEl.addEventListener("click", (e) => {
      const target = e.target.closest("[data-domain-hover]");
      if (!target) return;
      activeDomainId = target.getAttribute("data-domain-hover");
      renderMenuContent();
    });

    menu.addEventListener("click", (e) => {
      if (e.target.closest("[data-close-megamenu]")) {
        menu.hidden = true;
        btn.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("click", (e) => {
      if (!menu.hidden && !e.target.closest("#explore-wrapper")) {
        menu.hidden = true;
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  function initHeaderSearch() {
    const form = document.getElementById("header-search-form");
    const input = document.getElementById("header-search-input");
    const dropdown = document.getElementById("search-autocomplete");
    if (!form || !input || !dropdown) return;

    function updateDropdown(query) {
      const q = query.trim().toLowerCase();
      if (!q) {
        dropdown.innerHTML = `
          <div class="autocomplete-heading">Popular Searches</div>
          ${["Generative AI", "Google Data Analytics", "Python", "UX Design", "Cybersecurity"]
            .map(
              (term) => `
            <button type="button" class="autocomplete-item" data-search-pick="${escapeHtml(term)}">
              <span>&#128269; ${escapeHtml(term)}</span>
              <span class="autocomplete-item__meta">Trending</span>
            </button>`
            )
            .join("")}
        `;
        return;
      }

      const matches = SenseData.COURSES.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.provider.toLowerCase().includes(q) ||
          c.domain.toLowerCase().includes(q) ||
          c.skills.some((s) => s.toLowerCase().includes(q))
      ).slice(0, 6);

      if (matches.length === 0) {
        dropdown.innerHTML = `
          <div class="autocomplete-heading">No instant course matches</div>
          <button type="button" class="autocomplete-item" data-search-pick="${escapeHtml(query)}">
            <span>Search full catalog for "<strong>${escapeHtml(query)}</strong>"</span>
            <span class="autocomplete-item__meta">Enter</span>
          </button>
        `;
        return;
      }

      dropdown.innerHTML = `
        <div class="autocomplete-heading">Courses &amp; Certificates</div>
        ${matches
          .map(
            (c) => `
          <button type="button" class="autocomplete-item" data-course-jump="${escapeHtml(c.id)}">
            <span><strong>${escapeHtml(c.title)}</strong></span>
            <span class="autocomplete-item__meta">${escapeHtml(c.provider)} &middot; ${c.rating.toFixed(1)} &#9733;</span>
          </button>`
          )
          .join("")}
      `;
    }

    input.addEventListener("focus", () => {
      updateDropdown(input.value);
      dropdown.hidden = false;
    });

    input.addEventListener("input", () => {
      updateDropdown(input.value);
      dropdown.hidden = false;
    });

    dropdown.addEventListener("click", (e) => {
      const courseBtn = e.target.closest("[data-course-jump]");
      if (courseBtn) {
        dropdown.hidden = true;
        window.location.hash = `#/course/${courseBtn.getAttribute("data-course-jump")}`;
        return;
      }
      const searchBtn = e.target.closest("[data-search-pick]");
      if (searchBtn) {
        const term = searchBtn.getAttribute("data-search-pick");
        input.value = term;
        dropdown.hidden = true;
        SenseState.setFilters({ search: term });
        window.location.hash = `#/browse?q=${encodeURIComponent(term)}`;
      }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      dropdown.hidden = true;
      SenseState.setFilters({ search: input.value.trim() });
      window.location.hash = `#/browse?q=${encodeURIComponent(input.value.trim())}`;
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("#header-search-form")) {
        dropdown.hidden = true;
      }
    });
  }

  function renderHeaderAuth() {
    const authEl = document.getElementById("header-auth");
    const mobileAuthEl = document.getElementById("mobile-drawer-auth");
    const badgeEl = document.getElementById("nav-learning-badge");
    const st = SenseState.get();

    const enrolledCount = Object.keys(st.enrolled).length;
    if (badgeEl) {
      badgeEl.textContent = String(enrolledCount);
      badgeEl.hidden = enrolledCount === 0;
    }

    if (!authEl) return;

    if (!st.user) {
      authEl.innerHTML = `
        <button type="button" class="btn-text" data-action="open-login">Log In</button>
        <button type="button" class="btn btn-primary btn-sm" data-action="open-signup">Join for Free</button>
      `;
      if (mobileAuthEl) {
        mobileAuthEl.innerHTML = authEl.innerHTML;
      }
      return;
    }

    const initials = st.user.name
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() || "")
      .join("");

    authEl.innerHTML = `
      <div class="user-menu-wrapper">
        <button type="button" class="user-avatar-btn" id="user-menu-btn" aria-expanded="false">
          <span class="user-avatar-circle">${escapeHtml(initials || "A")}</span>
          <span>${escapeHtml(st.user.name.split(" ")[0])}</span>
          ${st.isPlusMember ? `<span class="badge badge--blue" style="padding:1px 6px;">PLUS</span>` : ""}
        </button>
        <div class="user-dropdown" id="user-dropdown" hidden>
          <div class="user-dropdown__header">
            <div class="user-dropdown__name">${escapeHtml(st.user.name)}</div>
            <div class="user-dropdown__email">${escapeHtml(st.user.email)}</div>
          </div>
          <a href="#/my-learning" class="user-dropdown__item">My Courses <span>${enrolledCount}</span></a>
          <a href="#/my-learning?tab=saved" class="user-dropdown__item">Saved Courses <span>${st.saved.length}</span></a>
          <a href="#/my-learning?tab=accomplishments" class="user-dropdown__item">Accomplishments</a>
          <button type="button" class="user-dropdown__item" data-action="open-plus">${st.isPlusMember ? "Sense Plus Active" : "Try Sense Plus"}</button>
          <button type="button" class="user-dropdown__item" id="logout-btn" style="color:var(--color-danger);">Sign Out</button>
        </div>
      </div>
    `;

    if (mobileAuthEl) {
      mobileAuthEl.innerHTML = `
        <a href="#/my-learning" class="btn btn-primary btn-sm">My Learning (${enrolledCount})</a>
        <button type="button" class="btn btn-ghost btn-sm" id="mobile-logout-btn">Sign Out</button>
      `;
    }

    const menuBtn = document.getElementById("user-menu-btn");
    const dropdown = document.getElementById("user-dropdown");
    menuBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = dropdown.hidden;
      dropdown.hidden = !willOpen;
      menuBtn.setAttribute("aria-expanded", String(willOpen));
    });

    dropdown?.addEventListener("click", () => {
      dropdown.hidden = true;
      menuBtn?.setAttribute("aria-expanded", "false");
    });

    document.addEventListener("click", (e) => {
      if (dropdown && !dropdown.hidden && !e.target.closest(".user-menu-wrapper")) {
        dropdown.hidden = true;
        menuBtn?.setAttribute("aria-expanded", "false");
      }
    });

    document.getElementById("logout-btn")?.addEventListener("click", () => {
      SenseState.logout();
      showToast("Signed out cleanly.");
    });

    document.getElementById("mobile-logout-btn")?.addEventListener("click", () => {
      SenseState.logout();
      showToast("Signed out cleanly.");
    });
  }

  return {
    escapeHtml,
    formatReviews,
    showToast,
    getCourseIcon,
    renderCourseCard,
    openModal,
    closeModal,
    openAuthModal,
    openPlusModal,
    openEnrollModal,
    openCertificateModal,
    initExploreMenu,
    initHeaderSearch,
    renderHeaderAuth
  };
})();
