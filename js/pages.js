/* ==========================================================================
   Sense Learning Platform — Page Renderers
   ========================================================================== */

window.SensePages = (function () {
  /* ------------------------------------------------------------------------
     1. Home Landing Page
     ------------------------------------------------------------------------ */
  function renderHome() {
    const main = document.getElementById("main-content");
    if (!main) return;

    const { escapeHtml, renderCourseCard } = SenseUI;
    const st = SenseState.get();
    let activeCareerId = SenseData.CAREER_ROLES[0].id;
    let activeCategory = "All";

    main.innerHTML = `
      <!-- Hero Section -->
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <h1 class="hero-title">Learn without limits</h1>
            <p class="hero-subtitle">
              Start, switch, or advance your career with more than 7,000 courses, Professional Certificates, and degrees from world-class universities and companies.
            </p>
            <div class="hero-ctas">
              ${
                st.user
                  ? `<a href="#/my-learning" class="btn btn-primary btn-lg">Go to My Learning</a>`
                  : `<button type="button" class="btn btn-primary btn-lg" data-action="open-signup">Join for Free</button>`
              }
              <a href="#/enterprise" class="btn btn-outline btn-lg">Try Sense for Business</a>
            </div>
            <div class="hero-trust-row">
              <span class="hero-trust-item">&#10003; <strong>325+</strong> top universities &amp; companies</span>
              <span class="hero-trust-item">&#10003; <strong>87%</strong> report career benefits</span>
              <span class="hero-trust-item">&#10003; Flexible online schedule</span>
            </div>
          </div>

          <div class="hero-visual">
            <div class="hero-accent-ring" aria-hidden="true"></div>
            <div class="hero-frame">
              <img src="assets/images/hero-learner.jpg" alt="Learner studying online with a laptop in a bright studio" />
            </div>
            <div class="hero-floating-card">
              <div class="hero-floating-icon">&#9733;</div>
              <div>
                <strong>4.8 / 5 Average Rating</strong>
                <span>Verified learner reviews across 7,000+ programs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Partner Logos Strip -->
      <section class="partners-section">
        <div class="container">
          <h2 class="partners-heading">
            We collaborate with <a href="#/browse">325+ leading universities and companies</a>
          </h2>
          <div class="partners-row">
            ${SenseData.PARTNERS.map(
              (p) => `
              <button type="button" class="partner-logo-btn" data-partner-jump="${escapeHtml(p.id)}" title="Explore courses from ${escapeHtml(p.name)}">
                ${p.svg}
              </button>`
            ).join("")}
          </div>
        </div>
      </section>

      <!-- Career Academy Spotlight -->
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="section-eyebrow">Career Certificates</span>
              <h2 class="section-title">Launch a new career in as little as 6 months</h2>
              <p class="section-subtitle">Explore in-demand roles, earn employer-recognized credentials, and build job-ready portfolio projects.</p>
            </div>
            <a href="#/careers" class="btn btn-outline btn-sm">Explore All Careers</a>
          </div>

          <div class="tabs-row" id="home-career-tabs">
            ${SenseData.CAREER_ROLES.map(
              (r, i) => `
              <button type="button" class="tab-pill ${i === 0 ? "is-active" : ""}" data-career-tab="${escapeHtml(r.id)}">
                ${escapeHtml(r.label)}
              </button>`
            ).join("")}
          </div>

          <div class="career-panel" id="home-career-panel"></div>
        </div>
      </section>

      <!-- Trending Courses & Certificates Filterable Grid -->
      <section class="section section--subtle">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="section-eyebrow">Most Popular</span>
              <h2 class="section-title">Explore courses and certificates</h2>
              <p class="section-subtitle">Start learning today with flexible programs taught by industry practitioners and university faculty.</p>
            </div>
            <a href="#/browse" class="btn btn-outline btn-sm">View Full Catalog &rarr;</a>
          </div>

          <div class="tabs-row" id="home-category-tabs">
            ${["All", "Data Science", "Computer Science", "Business", "Design", "Information Technology", "Personal Development"]
              .map(
                (cat, idx) => `
              <button type="button" class="tab-pill ${idx === 0 ? "is-active" : ""}" data-cat-tab="${escapeHtml(cat)}">
                ${escapeHtml(cat)}
              </button>`
              )
              .join("")}
          </div>

          <div class="courses-grid" id="home-courses-grid"></div>
        </div>
      </section>

      <!-- Sense Plus Value Banner -->
      <section class="section">
        <div class="container">
          <div class="plus-banner">
            <div>
              <div class="plus-wordmark">
                <span class="plus-wordmark__brand">sense</span>
                <span class="plus-wordmark__pill">PLUS</span>
              </div>
              <h2 class="section-title">Achieve your career goals with Sense Plus</h2>
              <p class="section-subtitle">
                Get unlimited access to 7,000+ world-class courses, hands-on projects, and job-ready certificate programs &mdash; all included in your subscription.
              </p>
              <ul class="plus-checklist">
                <li><span class="plus-check-icon">&#10003;</span> Learn anything from AI to UX</li>
                <li><span class="plus-check-icon">&#10003;</span> Unlimited verified certificates</li>
                <li><span class="plus-check-icon">&#10003;</span> Save money on multi-course tracks</li>
                <li><span class="plus-check-icon">&#10003;</span> Cancel anytime during trial</li>
              </ul>
              <div style="display:flex;gap:12px;flex-wrap:wrap;">
                <button type="button" class="btn btn-primary" data-action="open-plus">Start 7-day Free Trial</button>
                <a href="#/browse" class="btn btn-outline">Browse Included Courses</a>
              </div>
            </div>
            <div class="plus-pricing-card">
              <span class="badge badge--blue" style="margin-bottom:10px;">7-DAY FREE TRIAL</span>
              <div class="plus-price">$59 <span>/ month</span></div>
              <p style="font-size:0.875rem;color:var(--text-muted);margin:10px 0 16px;">
                Or save 40% with an annual subscription at <strong>$399/year</strong>.
              </p>
              <button type="button" class="btn btn-primary btn-block" data-action="open-plus">Compare Sense Plus Plans</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Top Online Degrees -->
      <section class="section section--subtle">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="section-eyebrow">Online Degrees</span>
              <h2 class="section-title">Find a top degree that fits your life</h2>
              <p class="section-subtitle">Earn a fully accredited bachelor's or master's degree from a top-ranked university at a fraction of on-campus tuition.</p>
            </div>
            <a href="#/degrees" class="btn btn-outline btn-sm">Explore All Degrees</a>
          </div>
          <div class="courses-grid">
            ${SenseData.DEGREES.map(
              (deg) => `
              <article class="degree-card">
                <div class="degree-card__banner">
                  <img src="${escapeHtml(deg.image)}" alt="${escapeHtml(deg.title)}" loading="lazy" />
                  <span class="degree-card__crest">${escapeHtml(deg.university)}</span>
                </div>
                <div class="degree-card__body">
                  <span class="badge badge--blue" style="width:fit-content;margin-bottom:8px;">${escapeHtml(deg.level)}</span>
                  <h3 class="degree-card__title">${escapeHtml(deg.title)}</h3>
                  <p style="font-size:0.8125rem;color:var(--text-muted);margin-bottom:12px;">${escapeHtml(deg.deadline)}</p>
                  <div class="degree-card__meta">
                    <span>${escapeHtml(deg.duration)}</span>
                    <strong>${escapeHtml(deg.tuition)}</strong>
                  </div>
                </div>
              </article>`
            ).join("")}
          </div>
        </div>
      </section>

      <!-- Learner Outcomes & Testimonials -->
      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="section-eyebrow">Learner Outcomes</span>
              <h2 class="section-title">87% of people learning for career development report benefits</h2>
              <p class="section-subtitle">Including getting a promotion, a raise, or starting a new career path.</p>
            </div>
          </div>
          <div class="outcomes-grid">
            ${SenseData.TESTIMONIALS.map(
              (t) => `
              <article class="testimonial-card">
                <div class="testimonial-card__header">
                  ${
                    t.avatar.includes("/")
                      ? `<img class="testimonial-avatar" src="${escapeHtml(t.avatar)}" alt="${escapeHtml(t.name)}" />`
                      : `<div class="testimonial-avatar">${escapeHtml(t.avatar)}</div>`
                  }
                  <div>
                    <strong style="display:block;font-size:1rem;">${escapeHtml(t.name)}</strong>
                    <span style="font-size:0.8125rem;color:var(--text-muted);">${escapeHtml(t.role)}</span>
                  </div>
                </div>
                <p class="testimonial-quote">"${escapeHtml(t.quote)}"</p>
                <div class="testimonial-credential">Completed: ${escapeHtml(t.credential)}</div>
              </article>`
            ).join("")}
          </div>
        </div>
      </section>

      <!-- Enterprise / Next Step Split -->
      <section class="section section--subtle">
        <div class="container">
          <div class="enterprise-split">
            <div>
              <span class="section-eyebrow">Sense for Business</span>
              <h2 class="section-title">Take the next step toward your team's goals with Sense</h2>
              <p class="section-subtitle" style="margin-bottom:22px;">
                Empower employees with role-based SkillSets in Generative AI, Cloud, Data, and Leadership with real-time executive analytics.
              </p>
              <div style="display:flex;gap:12px;flex-wrap:wrap;">
                <a href="#/enterprise" class="btn btn-primary">Learn More for Business</a>
                <button type="button" class="btn btn-outline" data-action="open-signup">Join for Free</button>
              </div>
            </div>
            <div style="border-radius:var(--radius-lg);overflow:hidden;border:1px solid var(--border-light);">
              <img src="assets/images/course-business.jpg" alt="Teams collaborating around strategy" style="width:100%;aspect-ratio:16/10;object-fit:cover;" />
            </div>
          </div>
        </div>
      </section>
    `;

    function renderCareerPanel() {
      const panel = document.getElementById("home-career-panel");
      if (!panel) return;
      const role = SenseData.CAREER_ROLES.find((r) => r.id === activeCareerId) || SenseData.CAREER_ROLES[0];
      const roleCourses = role.courseIds
        .map((id) => SenseData.COURSES.find((c) => c.id === id))
        .filter(Boolean);

      panel.innerHTML = `
        <div class="career-panel__top">
          <div>
            <h3 style="font-size:1.35rem;margin-bottom:6px;">${escapeHtml(role.label)}</h3>
            <p style="color:var(--text-secondary);margin-bottom:0;max-width:620px;">${escapeHtml(role.headline)}</p>
          </div>
          <div class="career-panel__stats">
            <div class="stat-chip">
              <strong>${escapeHtml(role.salary)}</strong>
              <span>Median U.S. salary</span>
            </div>
            <div class="stat-chip">
              <strong>${escapeHtml(role.openings)}</strong>
              <span>Job openings</span>
            </div>
          </div>
        </div>
        <div class="courses-grid courses-grid--3">
          ${roleCourses.map((c) => renderCourseCard(c)).join("")}
        </div>
      `;
    }

    function renderHomeCourses() {
      const grid = document.getElementById("home-courses-grid");
      if (!grid) return;
      const list =
        activeCategory === "All"
          ? SenseData.COURSES.slice(0, 8)
          : SenseData.COURSES.filter((c) => c.domain === activeCategory);
      grid.innerHTML = list.map((c) => renderCourseCard(c)).join("");
    }

    renderCareerPanel();
    renderHomeCourses();

    document.getElementById("home-career-tabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-career-tab]");
      if (!btn) return;
      activeCareerId = btn.getAttribute("data-career-tab");
      document.querySelectorAll("#home-career-tabs .tab-pill").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderCareerPanel();
    });

    document.getElementById("home-category-tabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat-tab]");
      if (!btn) return;
      activeCategory = btn.getAttribute("data-cat-tab");
      document.querySelectorAll("#home-category-tabs .tab-pill").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderHomeCourses();
    });

    main.querySelectorAll("[data-partner-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const partner = btn.getAttribute("data-partner-jump");
        SenseState.resetFilters();
        SenseState.setFilters({ partner });
        window.location.hash = `#/browse?partner=${encodeURIComponent(partner)}`;
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Browse & Search Catalog Page
     ------------------------------------------------------------------------ */
  function renderBrowse(queryParams = {}) {
    const main = document.getElementById("main-content");
    if (!main) return;
    const { escapeHtml, renderCourseCard } = SenseUI;

    if (queryParams.q !== undefined) SenseState.setFilters({ search: queryParams.q });
    if (queryParams.domain) SenseState.setFilters({ domain: queryParams.domain });
    if (queryParams.partner) SenseState.setFilters({ partner: queryParams.partner });
    if (queryParams.type) SenseState.setFilters({ type: queryParams.type });

    function filterCourses() {
      const f = SenseState.get().catalogFilters;
      const q = (f.search || "").trim().toLowerCase();

      let list = SenseData.COURSES.filter((c) => {
        if (q) {
          const hit =
            c.title.toLowerCase().includes(q) ||
            c.subtitle.toLowerCase().includes(q) ||
            c.provider.toLowerCase().includes(q) ||
            c.domain.toLowerCase().includes(q) ||
            c.skills.some((s) => s.toLowerCase().includes(q));
          if (!hit) return false;
        }
        if (f.domain !== "All" && c.domain !== f.domain) return false;
        if (f.level !== "All" && c.level !== f.level) return false;
        if (f.type !== "All" && c.type !== f.type) return false;
        if (f.duration !== "All" && c.durationBucket !== f.duration) return false;
        if (f.partner !== "All" && c.provider !== f.partner) return false;
        if (f.freeOnly && !c.isFree) return false;
        return true;
      });

      if (f.sort === "rated") {
        list = [...list].sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
      } else if (f.sort === "reviews") {
        list = [...list].sort((a, b) => b.reviewsCount - a.reviewsCount);
      } else {
        list = [...list].sort(
          (a, b) => Number(b.enrolledCount.replace(/,/g, "")) - Number(a.enrolledCount.replace(/,/g, ""))
        );
      }
      return list;
    }

    function paint() {
      const f = SenseState.get().catalogFilters;
      const results = filterCourses();

      const domains = ["All", "Data Science", "Computer Science", "Business", "Design", "Information Technology", "Personal Development"];
      const levels = ["All", "Beginner", "Intermediate"];
      const types = ["All", "Professional Certificate", "Specialization", "Course", "Guided Project"];
      const durations = ["All", "Less Than 2 Hours", "1-4 Weeks", "1-3 Months", "3-6 Months"];
      const partners = ["All", ...new Set(SenseData.COURSES.map((c) => c.provider))];

      const activeChips = [];
      if (f.search) activeChips.push({ key: "search", label: `Search: "${f.search}"`, reset: "" });
      if (f.domain !== "All") activeChips.push({ key: "domain", label: `Subject: ${f.domain}`, reset: "All" });
      if (f.level !== "All") activeChips.push({ key: "level", label: `Level: ${f.level}`, reset: "All" });
      if (f.type !== "All") activeChips.push({ key: "type", label: `Type: ${f.type}`, reset: "All" });
      if (f.duration !== "All") activeChips.push({ key: "duration", label: `Duration: ${f.duration}`, reset: "All" });
      if (f.partner !== "All") activeChips.push({ key: "partner", label: `Educator: ${f.partner}`, reset: "All" });
      if (f.freeOnly) activeChips.push({ key: "freeOnly", label: "Free Courses Only", reset: false });

      main.innerHTML = `
        <div class="browse-header">
          <div class="container">
            <div class="breadcrumbs">
              <a href="#/">Home</a> <span>&rsaquo;</span> <span>Catalog</span>
            </div>
            <h1 class="section-title" style="margin-bottom:4px;">
              ${f.search ? `Results for "${escapeHtml(f.search)}"` : "Explore the Sense Catalog"}
            </h1>
            <p class="section-subtitle">Showing <strong>${results.length}</strong> world-class courses, certificates, and guided projects.</p>
          </div>
        </div>

        <div class="container browse-layout">
          <aside class="filter-sidebar" aria-label="Filter catalog">
            <div class="filter-sidebar__head">
              <strong>Filter by</strong>
              <button type="button" class="btn-text" id="clear-filters-btn" style="padding:0;">Clear all</button>
            </div>

            <div class="filter-group">
              <div class="filter-group__title">Price</div>
              <label class="filter-option">
                <span><input type="checkbox" id="filter-free-only" ${f.freeOnly ? "checked" : ""} /> Free Courses Only</span>
              </label>
            </div>

            <div class="filter-group">
              <div class="filter-group__title">Subject</div>
              ${domains
                .map(
                  (d) => `
                <div class="filter-option">
                  <label>
                    <input type="radio" name="filter-domain" value="${escapeHtml(d)}" ${f.domain === d ? "checked" : ""} />
                    <span>${escapeHtml(d)}</span>
                  </label>
                </div>`
                )
                .join("")}
            </div>

            <div class="filter-group">
              <div class="filter-group__title">Learning Product</div>
              ${types
                .map(
                  (t) => `
                <div class="filter-option">
                  <label>
                    <input type="radio" name="filter-type" value="${escapeHtml(t)}" ${f.type === t ? "checked" : ""} />
                    <span>${escapeHtml(t)}</span>
                  </label>
                </div>`
                )
                .join("")}
            </div>

            <div class="filter-group">
              <div class="filter-group__title">Level</div>
              ${levels
                .map(
                  (l) => `
                <div class="filter-option">
                  <label>
                    <input type="radio" name="filter-level" value="${escapeHtml(l)}" ${f.level === l ? "checked" : ""} />
                    <span>${escapeHtml(l)}</span>
                  </label>
                </div>`
                )
                .join("")}
            </div>

            <div class="filter-group">
              <div class="filter-group__title">Duration</div>
              ${durations
                .map(
                  (dur) => `
                <div class="filter-option">
                  <label>
                    <input type="radio" name="filter-duration" value="${escapeHtml(dur)}" ${f.duration === dur ? "checked" : ""} />
                    <span>${escapeHtml(dur)}</span>
                  </label>
                </div>`
                )
                .join("")}
            </div>

            <div class="filter-group">
              <div class="filter-group__title">Educator</div>
              <select class="form-select" id="filter-partner-select" aria-label="Filter by educator">
                ${partners
                  .map(
                    (p) => `<option value="${escapeHtml(p)}" ${f.partner === p ? "selected" : ""}>${escapeHtml(p)}</option>`
                  )
                  .join("")}
              </select>
            </div>
          </aside>

          <div>
            <div class="browse-toolbar">
              <span style="font-size:0.9375rem;color:var(--text-secondary);">
                <strong>${results.length}</strong> ${results.length === 1 ? "result" : "results"}
              </span>
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="browse-sort-select" style="font-size:0.875rem;color:var(--text-muted);font-weight:600;">Sort by:</label>
                <select class="form-select" id="browse-sort-select" style="width:auto;">
                  <option value="popular" ${f.sort === "popular" ? "selected" : ""}>Most Popular</option>
                  <option value="rated" ${f.sort === "rated" ? "selected" : ""}>Highest Rated</option>
                  <option value="reviews" ${f.sort === "reviews" ? "selected" : ""}>Most Reviewed</option>
                </select>
              </div>
            </div>

            ${
              activeChips.length
                ? `
              <div class="active-chips">
                ${activeChips
                  .map(
                    (ch) => `
                  <span class="filter-chip">
                    ${escapeHtml(ch.label)}
                    <button type="button" data-remove-filter="${escapeHtml(ch.key)}" aria-label="Remove filter">&times;</button>
                  </span>`
                  )
                  .join("")}
              </div>`
                : ""
            }

            ${
              results.length === 0
                ? `
              <div class="empty-state">
                <h2 style="margin-bottom:8px;">No matching courses found</h2>
                <p style="color:var(--text-muted);margin-bottom:18px;">Try clearing one or more filters or broadening your search query.</p>
                <button type="button" class="btn btn-primary" id="empty-reset-btn">Reset All Filters</button>
              </div>`
                : `
              <div class="courses-grid courses-grid--3">
                ${results.map((c) => renderCourseCard(c)).join("")}
              </div>`
            }
          </div>
        </div>
      `;

      document.getElementById("clear-filters-btn")?.addEventListener("click", () => {
        SenseState.resetFilters();
        const searchInput = document.getElementById("header-search-input");
        if (searchInput) searchInput.value = "";
        paint();
      });

      document.getElementById("empty-reset-btn")?.addEventListener("click", () => {
        SenseState.resetFilters();
        paint();
      });

      document.getElementById("filter-free-only")?.addEventListener("change", (e) => {
        SenseState.setFilters({ freeOnly: e.target.checked });
        paint();
      });

      main.querySelectorAll('input[name="filter-domain"]').forEach((r) =>
        r.addEventListener("change", (e) => {
          SenseState.setFilters({ domain: e.target.value });
          paint();
        })
      );
      main.querySelectorAll('input[name="filter-type"]').forEach((r) =>
        r.addEventListener("change", (e) => {
          SenseState.setFilters({ type: e.target.value });
          paint();
        })
      );
      main.querySelectorAll('input[name="filter-level"]').forEach((r) =>
        r.addEventListener("change", (e) => {
          SenseState.setFilters({ level: e.target.value });
          paint();
        })
      );
      main.querySelectorAll('input[name="filter-duration"]').forEach((r) =>
        r.addEventListener("change", (e) => {
          SenseState.setFilters({ duration: e.target.value });
          paint();
        })
      );

      document.getElementById("filter-partner-select")?.addEventListener("change", (e) => {
        SenseState.setFilters({ partner: e.target.value });
        paint();
      });

      document.getElementById("browse-sort-select")?.addEventListener("change", (e) => {
        SenseState.setFilters({ sort: e.target.value });
        paint();
      });

      main.querySelectorAll("[data-remove-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.getAttribute("data-remove-filter");
          if (key === "search") {
            SenseState.setFilters({ search: "" });
            const searchInput = document.getElementById("header-search-input");
            if (searchInput) searchInput.value = "";
          } else if (key === "freeOnly") {
            SenseState.setFilters({ freeOnly: false });
          } else {
            SenseState.setFilters({ [key]: "All" });
          }
          paint();
        });
      });
    }

    paint();
  }

  /* ------------------------------------------------------------------------
     3. Course Detail & Syllabus Page
     ------------------------------------------------------------------------ */
  function renderCourseDetail(courseId) {
    const main = document.getElementById("main-content");
    if (!main) return;
    const { escapeHtml, formatReviews } = SenseUI;
    const course = SenseData.COURSES.find((c) => c.id === courseId) || SenseData.COURSES[0];

    const isEnrolled = SenseState.isEnrolled(course.id);
    const isSaved = SenseState.isSaved(course.id);
    const progress = SenseState.getCourseProgress(course);
    const userReviews = SenseState.get().customReviews[course.id] || [];
    const allReviews = [...userReviews, ...SenseData.SAMPLE_REVIEWS];

    const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);

    main.innerHTML = `
      <section class="course-hero">
        <div class="container">
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <a href="#/">Home</a> <span>&rsaquo;</span>
            <a href="#/browse?domain=${encodeURIComponent(course.domain)}">${escapeHtml(course.domain)}</a> <span>&rsaquo;</span>
            <span>${escapeHtml(course.title)}</span>
          </nav>

          <div class="course-hero__grid">
            <div>
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                <span class="provider-mini-logo" style="width:32px;height:32px;font-size:0.85rem;color:${escapeHtml(course.providerColor)}">${escapeHtml(course.providerAbbr)}</span>
                <strong style="font-size:1rem;">${escapeHtml(course.provider)}</strong>
                ${course.isPlus ? `<span class="badge badge--plus">Included with Sense Plus</span>` : ""}
                ${course.isAiEnhanced ? `<span class="badge badge--ai">AI Skills Included</span>` : ""}
              </div>

              <h1 class="course-hero__title">${escapeHtml(course.title)}</h1>
              <p class="course-hero__subtitle">${escapeHtml(course.subtitle)}</p>

              <div class="instructor-pill">
                <div class="instructor-avatar">${escapeHtml(course.instructor[0])}</div>
                <div>
                  <div style="font-size:0.875rem;font-weight:700;">Instructor: ${escapeHtml(course.instructor)}</div>
                  <div style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(course.instructorTitle)}</div>
                </div>
              </div>

              <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
                ${
                  isEnrolled
                    ? `<a href="#/learn/${escapeHtml(course.id)}" class="btn btn-primary btn-lg">Go to Course (${progress.percent}% complete)</a>`
                    : `<button type="button" class="btn btn-primary btn-lg" id="detail-enroll-btn">Enroll for Free</button>`
                }
                <button type="button" class="btn btn-outline btn-lg" id="detail-save-btn">
                  ${isSaved ? "&#9733; Saved" : "&#9734; Save Course"}
                </button>
              </div>
              <p style="margin-top:12px;font-size:0.875rem;color:var(--text-muted);">
                <strong>${escapeHtml(course.enrolledCount)}</strong> already enrolled &middot; Financial aid available
              </p>
            </div>

            <div class="course-cta-card">
              <div class="course-cta-card__thumb" id="preview-lecture-trigger" title="Preview Module 1">
                <img src="${escapeHtml(course.image)}" alt="${escapeHtml(course.title)}" />
                <div class="play-overlay">
                  <span class="play-circle">&#9654;</span>
                  <span>Preview Module 1</span>
                </div>
              </div>
              <div class="course-cta-card__body">
                <div style="font-weight:700;margin-bottom:6px;">${escapeHtml(course.type)}</div>
                <p style="font-size:0.875rem;color:var(--text-muted);margin-bottom:14px;">
                  Earn a shareable career credential from <strong>${escapeHtml(course.provider)}</strong> upon completion.
                </p>
                <button type="button" class="btn btn-ghost btn-block btn-sm" id="detail-cert-preview-btn">
                  Preview Certificate
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div class="container">
        <div class="course-facts-bar">
          <div class="fact-item">
            <strong>${course.modules.length} modules &middot; ${totalLessons} lessons</strong>
            <span>Structured self-paced curriculum</span>
          </div>
          <div class="fact-item">
            <strong>${course.rating.toFixed(1)} &#9733; (${formatReviews(course.reviewsCount)} reviews)</strong>
            <span>Consistently high learner satisfaction</span>
          </div>
          <div class="fact-item">
            <strong>${escapeHtml(course.level)} level</strong>
            <span>Recommended background</span>
          </div>
          <div class="fact-item">
            <strong>Flexible schedule</strong>
            <span>${escapeHtml(course.durationText)}</span>
          </div>
        </div>

        <nav class="subtabs" aria-label="Course Sections">
          <button type="button" class="subtab-btn is-active" data-scroll-to="sec-about">About</button>
          <button type="button" class="subtab-btn" data-scroll-to="sec-outcomes">Outcomes</button>
          <button type="button" class="subtab-btn" data-scroll-to="sec-modules">Modules</button>
          <button type="button" class="subtab-btn" data-scroll-to="sec-reviews">Reviews</button>
        </nav>

        <div class="course-detail-layout">
          <div>
            <!-- Outcomes -->
            <section id="sec-about" style="margin-bottom:32px;">
              <h2 class="section-title" style="font-size:1.45rem;">What you'll learn</h2>
              <div class="outcomes-box">
                <ul class="outcomes-list">
                  ${course.outcomes
                    .map(
                      (o) => `
                    <li>
                      <span style="color:var(--color-primary);font-weight:800;">&#10003;</span>
                      <span>${escapeHtml(o)}</span>
                    </li>`
                    )
                    .join("")}
                </ul>
              </div>
            </section>

            <!-- Skills -->
            <section id="sec-outcomes" style="margin-bottom:36px;">
              <h2 class="section-title" style="font-size:1.45rem;">Skills you'll gain</h2>
              <div class="skills-wrap">
                ${course.skills.map((s) => `<span class="skill-chip">${escapeHtml(s)}</span>`).join("")}
              </div>
            </section>

            <!-- Expandable Modules Syllabus -->
            <section id="sec-modules" style="margin-bottom:40px;">
              <h2 class="section-title" style="font-size:1.45rem;">There are ${course.modules.length} modules in this program</h2>
              <p class="section-subtitle" style="margin-bottom:18px;">Click any module to inspect lessons, readings, and graded quizzes, or launch any item directly.</p>
              <div class="syllabus-list">
                ${course.modules
                  .map(
                    (mod, idx) => `
                  <div class="module-accordion">
                    <button type="button" class="module-accordion__trigger" data-mod-toggle="${escapeHtml(mod.id)}" aria-expanded="${idx === 0 ? "true" : "false"}">
                      <div>
                        <strong style="font-size:1.05rem;">${escapeHtml(mod.title)}</strong>
                        <div class="module-accordion__meta">${escapeHtml(mod.hours)} &middot; ${mod.lessons.length} items</div>
                      </div>
                      <span style="font-weight:700;color:var(--color-primary);">${idx === 0 ? "&#9650;" : "&#9660;"}</span>
                    </button>
                    <div class="module-accordion__body" id="mod-body-${escapeHtml(mod.id)}" ${idx === 0 ? "" : "hidden"}>
                      <p style="font-size:0.875rem;color:var(--text-secondary);margin-bottom:12px;">${escapeHtml(mod.description)}</p>
                      ${mod.lessons
                        .map(
                          (l) => `
                        <div class="lesson-row">
                          <div class="lesson-row__left">
                            <span class="lesson-type-icon">${escapeHtml(l.type.toUpperCase())}</span>
                            <span>${escapeHtml(l.title)}</span>
                          </div>
                          <div style="display:flex;align-items:center;gap:12px;">
                            <span style="font-size:0.78rem;color:var(--text-muted);">${escapeHtml(l.duration)}</span>
                            <a href="#/learn/${escapeHtml(course.id)}/${escapeHtml(l.id)}" class="btn-text" style="padding:2px 6px;">Open &rarr;</a>
                          </div>
                        </div>`
                        )
                        .join("")}
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>
            </section>

            <!-- Reviews & Ratings -->
            <section id="sec-reviews">
              <h2 class="section-title" style="font-size:1.45rem;">Learner Reviews</h2>
              <div class="reviews-summary">
                <div style="text-align:center;">
                  <div style="font-size:2.75rem;font-weight:800;line-height:1;">${course.rating.toFixed(1)}</div>
                  <div style="color:var(--color-star);font-size:1.25rem;margin:6px 0;">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                  <div style="font-size:0.8125rem;color:var(--text-muted);">${formatReviews(course.reviewsCount)} ratings</div>
                </div>
                <div>
                  ${[
                    { stars: 5, pct: 84 },
                    { stars: 4, pct: 12 },
                    { stars: 3, pct: 3 },
                    { stars: 2, pct: 1 },
                    { stars: 1, pct: 0 }
                  ]
                    .map(
                      (row) => `
                    <div class="rating-bar-row">
                      <span style="width:42px;">${row.stars} stars</span>
                      <div class="rating-bar-track"><div class="rating-bar-fill" style="width:${row.pct}%"></div></div>
                      <span style="width:34px;text-align:right;color:var(--text-muted);">${row.pct}%</span>
                    </div>`
                    )
                    .join("")}
                </div>
              </div>

              <form id="review-form" class="outcomes-box" style="margin-bottom:20px;">
                <strong style="display:block;margin-bottom:10px;">Leave a Verified Learner Review</strong>
                <div style="display:grid;grid-template-columns:180px 1fr;gap:12px;margin-bottom:10px;">
                  <select class="form-select" id="review-rating">
                    <option value="5">5 Stars — Excellent</option>
                    <option value="4">4 Stars — Very Good</option>
                    <option value="3">3 Stars — Solid</option>
                  </select>
                  <input class="form-input" id="review-text" type="text" placeholder="Share what you liked about the curriculum..." required />
                </div>
                <button type="submit" class="btn btn-primary btn-sm">Post Review</button>
              </form>

              <div>
                ${allReviews
                  .map(
                    (rev) => `
                  <div class="review-item">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                      <strong>${escapeHtml(rev.author)}</strong>
                      <span style="font-size:0.8125rem;color:var(--text-muted);">${escapeHtml(rev.date)}</span>
                    </div>
                    <div style="color:var(--color-star);font-size:0.9rem;margin-bottom:6px;">${"&#9733;".repeat(rev.rating)}</div>
                    <p style="margin:0;color:var(--text-secondary);font-size:0.9375rem;">${escapeHtml(rev.comment)}</p>
                  </div>`
                  )
                  .join("")}
              </div>
            </section>
          </div>

          <!-- Sticky Right Summary Rail -->
          <aside>
            <div class="outcomes-box" style="position:sticky;top:92px;">
              <h3 style="font-size:1.125rem;margin-bottom:12px;">Program Highlights</h3>
              <ul style="list-style:none;padding:0;margin:0 0 18px;display:flex;flex-direction:column;gap:12px;font-size:0.875rem;color:var(--text-secondary);">
                <li><strong>Shareable Certificate:</strong> Add directly to your LinkedIn profile and resume.</li>
                <li><strong>100% Online:</strong> Start instantly and learn at your own schedule.</li>
                <li><strong>Hands-On Projects:</strong> Apply concepts through interactive quizzes &amp; guides.</li>
                <li><strong>Language:</strong> ${escapeHtml(course.language)} (Subtitles included)</li>
              </ul>
              ${
                isEnrolled
                  ? `<a href="#/learn/${escapeHtml(course.id)}" class="btn btn-primary btn-block">Resume Course</a>`
                  : `<button type="button" class="btn btn-primary btn-block" id="rail-enroll-btn">Enroll Now</button>`
              }
            </div>
          </aside>
        </div>
      </div>
    `;

    const triggerEnroll = () => SenseUI.openEnrollModal(course);
    document.getElementById("detail-enroll-btn")?.addEventListener("click", triggerEnroll);
    document.getElementById("rail-enroll-btn")?.addEventListener("click", triggerEnroll);

    document.getElementById("detail-save-btn")?.addEventListener("click", () => {
      const nowSaved = SenseState.toggleSave(course.id);
      SenseUI.showToast(nowSaved ? "Added to Saved Courses" : "Removed from Saved Courses");
      renderCourseDetail(course.id);
    });

    document.getElementById("preview-lecture-trigger")?.addEventListener("click", () => {
      window.location.hash = `#/learn/${course.id}`;
    });

    document.getElementById("detail-cert-preview-btn")?.addEventListener("click", () => {
      SenseUI.openCertificateModal(course);
    });

    main.querySelectorAll("[data-mod-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modId = btn.getAttribute("data-mod-toggle");
        const body = document.getElementById(`mod-body-${modId}`);
        if (!body) return;
        const willOpen = body.hidden;
        body.hidden = !willOpen;
        btn.setAttribute("aria-expanded", String(willOpen));
        btn.querySelector("span:last-child").innerHTML = willOpen ? "&#9650;" : "&#9660;";
      });
    });

    main.querySelectorAll("[data-scroll-to]").forEach((tab) => {
      tab.addEventListener("click", () => {
        main.querySelectorAll("[data-scroll-to]").forEach((t) => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        const target = document.getElementById(tab.getAttribute("data-scroll-to"));
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    document.getElementById("review-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const rating = document.getElementById("review-rating")?.value || "5";
      const text = document.getElementById("review-text")?.value || "";
      SenseState.addReview(course.id, rating, text);
      SenseUI.showToast("Thank you for your review!", "success");
      renderCourseDetail(course.id);
    });
  }

  /* ------------------------------------------------------------------------
     4. My Learning Dashboard
     ------------------------------------------------------------------------ */
  function renderMyLearning(queryParams = {}) {
    const main = document.getElementById("main-content");
    if (!main) return;
    const { escapeHtml, renderCourseCard } = SenseUI;
    let activeTab = queryParams.tab || "in-progress";

    function paint() {
      const st = SenseState.get();
      const enrolledCourses = Object.keys(st.enrolled)
        .map((id) => SenseData.COURSES.find((c) => c.id === id))
        .filter(Boolean);

      const inProgress = enrolledCourses.filter((c) => SenseState.getCourseProgress(c).percent < 100);
      const completed = enrolledCourses.filter((c) => SenseState.getCourseProgress(c).percent === 100);
      const savedCourses = st.saved
        .map((id) => SenseData.COURSES.find((c) => c.id === id))
        .filter(Boolean);

      const totalCompletedLessons = enrolledCourses.reduce(
        (acc, c) => acc + SenseState.getCourseProgress(c).completed,
        0
      );

      main.innerHTML = `
        <div class="learning-header">
          <div class="container">
            <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:16px;">
              <div>
                <h1 class="section-title" style="margin-bottom:4px;">My Learning</h1>
                <p class="section-subtitle">
                  ${st.user ? `Welcome back, ${escapeHtml(st.user.name)}. Keep up your daily momentum.` : "Track your active courses, saved programs, and earned credentials."}
                </p>
              </div>
              <a href="#/browse" class="btn btn-outline btn-sm">Explore More Courses</a>
            </div>

            <div class="learning-stats-row">
              <div class="learning-stat-box">
                <strong>${enrolledCourses.length}</strong>
                <span style="font-size:0.8125rem;color:var(--text-muted);">Enrolled Programs</span>
              </div>
              <div class="learning-stat-box">
                <strong>${totalCompletedLessons}</strong>
                <span style="font-size:0.8125rem;color:var(--text-muted);">Lessons Completed</span>
              </div>
              <div class="learning-stat-box">
                <strong>${savedCourses.length}</strong>
                <span style="font-size:0.8125rem;color:var(--text-muted);">Saved for Later</span>
              </div>
              <div class="learning-stat-box">
                <strong>${completed.length}</strong>
                <span style="font-size:0.8125rem;color:var(--text-muted);">Earned Certificates</span>
              </div>
            </div>

            <div class="subtabs" id="learning-tabs">
              <button type="button" class="subtab-btn ${activeTab === "in-progress" ? "is-active" : ""}" data-ltab="in-progress">In Progress (${inProgress.length})</button>
              <button type="button" class="subtab-btn ${activeTab === "completed" ? "is-active" : ""}" data-ltab="completed">Completed (${completed.length})</button>
              <button type="button" class="subtab-btn ${activeTab === "saved" ? "is-active" : ""}" data-ltab="saved">Saved (${savedCourses.length})</button>
              <button type="button" class="subtab-btn ${activeTab === "accomplishments" ? "is-active" : ""}" data-ltab="accomplishments">Accomplishments (${completed.length})</button>
            </div>
          </div>
        </div>

        <div class="container section" id="learning-tab-content"></div>
      `;

      const body = document.getElementById("learning-tab-content");
      if (activeTab === "in-progress") {
        body.innerHTML =
          inProgress.length === 0
            ? `<div class="empty-state"><h3>No active courses in progress</h3><p style="color:var(--text-muted);margin-bottom:16px;">Enroll in any course from the catalog to start learning.</p><a href="#/browse" class="btn btn-primary">Browse Catalog</a></div>`
            : `<div class="courses-grid courses-grid--3">${inProgress.map((c) => renderCourseCard(c, { showProgress: true })).join("")}</div>`;
      } else if (activeTab === "completed") {
        body.innerHTML =
          completed.length === 0
            ? `<div class="empty-state"><h3>No completed courses yet</h3><p style="color:var(--text-muted);margin-bottom:16px;">Finish all lessons and quizzes in an active course to earn your certificate.</p><a href="#/learn/${escapeHtml(inProgress[0]?.id || "google-data-analytics")}" class="btn btn-primary">Resume Active Course</a></div>`
            : `<div class="courses-grid courses-grid--3">${completed.map((c) => renderCourseCard(c, { showProgress: true })).join("")}</div>`;
      } else if (activeTab === "saved") {
        body.innerHTML =
          savedCourses.length === 0
            ? `<div class="empty-state"><h3>Your saved list is empty</h3><p style="color:var(--text-muted);margin-bottom:16px;">Tap the bookmark icon on any course card to save it here.</p><a href="#/browse" class="btn btn-primary">Explore Courses</a></div>`
            : `<div class="courses-grid courses-grid--3">${savedCourses.map((c) => renderCourseCard(c)).join("")}</div>`;
      } else {
        body.innerHTML =
          completed.length === 0
            ? `<div class="empty-state"><h3>Earn your first Sense Certificate</h3><p style="color:var(--text-muted);margin-bottom:16px;">Complete all items in an enrolled program to unlock an official credential.</p>${
                enrolledCourses[0]
                  ? `<button type="button" class="btn btn-outline" id="preview-sample-cert-btn">Preview Sample Certificate</button>`
                  : `<a href="#/browse" class="btn btn-primary">Find a Course</a>`
              }</div>`
            : `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:20px;">
                ${completed
                  .map(
                    (c) => `
                  <div class="outcomes-box" style="margin:0;">
                    <span class="badge badge--success" style="margin-bottom:10px;">Verified Credential</span>
                    <h3 style="margin-bottom:6px;">${escapeHtml(c.title)}</h3>
                    <p style="font-size:0.875rem;color:var(--text-muted);margin-bottom:16px;">Issued by ${escapeHtml(c.provider)}</p>
                    <button type="button" class="btn btn-primary btn-sm" data-open-cert="${escapeHtml(c.id)}">View &amp; Download Certificate</button>
                  </div>`
                  )
                  .join("")}
              </div>`;

        document.getElementById("preview-sample-cert-btn")?.addEventListener("click", () => {
          SenseUI.openCertificateModal(enrolledCourses[0]);
        });
        body.querySelectorAll("[data-open-cert]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const c = SenseData.COURSES.find((item) => item.id === btn.getAttribute("data-open-cert"));
            if (c) SenseUI.openCertificateModal(c);
          });
        });
      }

      document.querySelectorAll("#learning-tabs .subtab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeTab = btn.getAttribute("data-ltab");
          paint();
        });
      });
    }

    paint();
  }

  /* ------------------------------------------------------------------------
     5. Degrees, Careers & Enterprise Dedicated Pages
     ------------------------------------------------------------------------ */
  function renderDegrees() {
    const main = document.getElementById("main-content");
    if (!main) return;
    const { escapeHtml } = SenseUI;

    main.innerHTML = `
      <section class="course-hero">
        <div class="container">
          <span class="section-eyebrow">Online Degrees &amp; MasterTrack</span>
          <h1 class="hero-title" style="font-size:clamp(2rem,3.5vw,2.75rem);">Earn a top-ranked university degree online</h1>
          <p class="hero-subtitle">Flexible pacing, live faculty office hours, and the exact same accredited diploma awarded on campus.</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="courses-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;">
            ${SenseData.DEGREES.map(
              (deg) => `
              <article class="degree-card">
                <div class="degree-card__banner" style="height:150px;">
                  <img src="${escapeHtml(deg.image)}" alt="${escapeHtml(deg.title)}" />
                  <span class="degree-card__crest">${escapeHtml(deg.university)}</span>
                </div>
                <div class="degree-card__body" style="padding:24px;">
                  <span class="badge badge--blue" style="width:fit-content;margin-bottom:10px;">${escapeHtml(deg.level)}</span>
                  <h2 class="degree-card__title" style="font-size:1.35rem;">${escapeHtml(deg.title)}</h2>
                  <p style="color:var(--text-secondary);font-size:0.9375rem;margin-bottom:18px;">${escapeHtml(deg.deadline)} &middot; Duration: ${escapeHtml(deg.duration)}</p>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:14px;border-top:1px solid var(--border-light);">
                    <strong style="font-size:1.0625rem;">${escapeHtml(deg.tuition)}</strong>
                    <button type="button" class="btn btn-primary btn-sm" data-degree-info="${escapeHtml(deg.title)}">Request Program Guide</button>
                  </div>
                </div>
              </article>`
            ).join("")}
          </div>
        </div>
      </section>
    `;

    main.querySelectorAll("[data-degree-info]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const degTitle = btn.getAttribute("data-degree-info");
        SenseUI.openModal(`
          <h2 class="modal-title" id="modal-title">Request Admissions Guide</h2>
          <p class="modal-subtitle">${escapeHtml(degTitle)}</p>
          <form id="degree-guide-form">
            <div class="form-group">
              <label class="form-label" for="deg-name">Full Name</label>
              <input class="form-input" id="deg-name" type="text" required placeholder="Your name" />
            </div>
            <div class="form-group">
              <label class="form-label" for="deg-email">Email Address</label>
              <input class="form-input" id="deg-email" type="email" required placeholder="name@email.com" />
            </div>
            <button type="submit" class="btn btn-primary btn-block">Send Program Brochure</button>
          </form>
        `);
        document.getElementById("degree-guide-form")?.addEventListener("submit", (e) => {
          e.preventDefault();
          SenseUI.closeModal();
          SenseUI.showToast(`Program guide for ${degTitle} sent!`, "success");
        });
      });
    });
  }

  function renderCareers() {
    const main = document.getElementById("main-content");
    if (!main) return;
    const { escapeHtml, renderCourseCard } = SenseUI;

    main.innerHTML = `
      <section class="course-hero">
        <div class="container">
          <span class="section-eyebrow">Career Academy</span>
          <h1 class="hero-title" style="font-size:clamp(2rem,3.5vw,2.75rem);">Explore careers &amp; job-ready certificates</h1>
          <p class="hero-subtitle">No prior degree or experience required. Prepare for entry-level roles in high-growth tech and business fields.</p>
        </div>
      </section>

      <section class="section">
        <div class="container" style="display:flex;flex-direction:column;gap:32px;">
          ${SenseData.CAREER_ROLES.map((role) => {
            const courses = role.courseIds
              .map((id) => SenseData.COURSES.find((c) => c.id === id))
              .filter(Boolean);
            return `
              <div class="career-panel">
                <div class="career-panel__top">
                  <div>
                    <h2 style="margin-bottom:6px;">${escapeHtml(role.label)}</h2>
                    <p style="margin:0;color:var(--text-secondary);">${escapeHtml(role.headline)}</p>
                  </div>
                  <div class="career-panel__stats">
                    <div class="stat-chip"><strong>${escapeHtml(role.salary)}</strong><span>Median U.S. Salary</span></div>
                    <div class="stat-chip"><strong>${escapeHtml(role.openings)}</strong><span>Open Roles</span></div>
                  </div>
                </div>
                <div class="courses-grid courses-grid--3">
                  ${courses.map((c) => renderCourseCard(c)).join("")}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </section>
    `;
  }

  function renderEnterprise() {
    const main = document.getElementById("main-content");
    if (!main) return;

    main.innerHTML = `
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <span class="section-eyebrow">Sense for Business &amp; Governments</span>
            <h1 class="hero-title" style="font-size:clamp(2rem,3.8vw,3rem);">Upskill your workforce for the AI-driven economy</h1>
            <p class="hero-subtitle">
              Equip your teams with curated SkillSets from Google, IBM, Stanford Online, and DeepLearning.AI — backed by skill benchmarking and executive dashboards.
            </p>
            <div class="hero-ctas">
              <button type="button" class="btn btn-primary btn-lg" id="ent-demo-btn">Request Enterprise Demo</button>
              <a href="#/browse" class="btn btn-outline btn-lg">Explore Catalog</a>
            </div>
          </div>
          <div style="border-radius:var(--radius-xl);overflow:hidden;box-shadow:var(--shadow-lg);">
            <img src="assets/images/course-business.jpg" alt="Enterprise team workshop" style="width:100%;aspect-ratio:4/3;object-fit:cover;" />
          </div>
        </div>
      </section>

      <section class="section section--subtle">
        <div class="container">
          <div class="outcomes-grid">
            <div class="testimonial-card">
              <span class="badge badge--blue" style="width:fit-content;">GenAI Academy</span>
              <h3>Role-based AI Fluency</h3>
              <p style="color:var(--text-secondary);margin:0;">Tailored tracks for executives, software engineers, product managers, and analysts.</p>
            </div>
            <div class="testimonial-card">
              <span class="badge badge--blue" style="width:fit-content;">Skill Analytics</span>
              <h3>Real-time Proficiency Dashboards</h3>
              <p style="color:var(--text-secondary);margin:0;">Benchmark organization-wide capabilities against global industry peers.</p>
            </div>
            <div class="testimonial-card">
              <span class="badge badge--blue" style="width:fit-content;">Global Trust</span>
              <h3>3,800+ Enterprise Customers</h3>
              <p style="color:var(--text-secondary);margin:0;">SSO integration, custom learning academies, and dedicated customer success managers.</p>
            </div>
          </div>
        </div>
      </section>
    `;

    document.getElementById("ent-demo-btn")?.addEventListener("click", () => {
      SenseUI.openModal(`
        <h2 class="modal-title" id="modal-title">Contact Sense for Business</h2>
        <p class="modal-subtitle">Tell us about your team size and priority skill areas.</p>
        <form id="ent-form">
          <div class="form-group">
            <label class="form-label" for="ent-co">Company Name</label>
            <input class="form-input" id="ent-co" type="text" required placeholder="Acme Corp" />
          </div>
          <div class="form-group">
            <label class="form-label" for="ent-email">Work Email</label>
            <input class="form-input" id="ent-email" type="email" required placeholder="you@company.com" />
          </div>
          <div class="form-group">
            <label class="form-label" for="ent-size">Team Size</label>
            <select class="form-select" id="ent-size">
              <option>5 – 50 learners</option>
              <option>51 – 250 learners</option>
              <option>250+ learners</option>
            </select>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Request Custom Demo</button>
        </form>
      `);
      document.getElementById("ent-form")?.addEventListener("submit", (e) => {
        e.preventDefault();
        SenseUI.closeModal();
        SenseUI.showToast("Enterprise request received! Our team will reach out shortly.", "success");
      });
    });
  }

  return {
    renderHome,
    renderBrowse,
    renderCourseDetail,
    renderMyLearning,
    renderDegrees,
    renderCareers,
    renderEnterprise
  };
})();
