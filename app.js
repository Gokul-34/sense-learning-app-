// Simple hand-made course catalog & learning tracker (no login, no images)

const COURSES = [
  {
    id: "html-css-basics",
    title: "HTML, CSS, and Javascript for Web Developers",
    provider: "Johns Hopkins University",
    category: "Computer Science",
    bannerClass: "banner-cs",
    level: "Beginner",
    duration: "4 weeks",
    rating: "4.8",
    summary: "Learn how to build clean web pages from scratch using semantic HTML, CSS layout, and basic JavaScript.",
    description: "In this course, you will learn the core building blocks of the web. You will structure pages with HTML, style layouts with CSS Flexbox and Grid, and add simple interactivity with JavaScript.",
    skills: ["HTML5", "CSS3", "Responsive Design", "JavaScript"],
    lessons: [
      "1. Structure of an HTML document",
      "2. Styling text, boxes, and colors with CSS",
      "3. Page layout with Flexbox and Grid",
      "4. Selecting elements and handling clicks in JS"
    ]
  },
  {
    id: "python-everybody",
    title: "Programming for Everybody (Python)",
    provider: "University of Michigan",
    category: "Computer Science",
    bannerClass: "banner-cs",
    level: "Beginner",
    duration: "5 weeks",
    rating: "4.9",
    summary: "Start programming from zero using Python variables, loops, functions, and simple data structures.",
    description: "Designed for beginners with no prior coding experience, this course covers the basics of writing Python programs to solve everyday problems and work with files.",
    skills: ["Python", "Loops & Functions", "Problem Solving", "File Handling"],
    lessons: [
      "1. Installing Python and writing your first script",
      "2. Variables, expressions, and conditionals",
      "3. Writing reusable functions",
      "4. Lists, dictionaries, and reading text files"
    ]
  },
  {
    id: "data-analytics-intro",
    title: "Foundations of Data Analytics",
    provider: "Google",
    category: "Data Science",
    bannerClass: "banner-ds",
    level: "Beginner",
    duration: "6 weeks",
    rating: "4.8",
    summary: "Understand how spreadsheets, SQL queries, and clean charts turn raw numbers into clear answers.",
    description: "Explore the data analysis lifecycle: asking good questions, cleaning messy datasets, writing basic SQL queries, and summarizing findings clearly.",
    skills: ["Spreadsheets", "SQL Basics", "Data Cleaning", "Data Storytelling"],
    lessons: [
      "1. How data analysts frame questions",
      "2. Cleaning and sorting tables in spreadsheets",
      "3. Writing SELECT and WHERE queries in SQL",
      "4. Presenting clear summaries without clutter"
    ]
  },
  {
    id: "machine-learning-intro",
    title: "Supervised Machine Learning Basics",
    provider: "Stanford Online",
    category: "Data Science",
    bannerClass: "banner-ds",
    level: "Intermediate",
    duration: "6 weeks",
    rating: "4.9",
    summary: "Build intuition for regression, classification, and model evaluation using practical examples.",
    description: "Learn how supervised learning models make predictions from labeled data, how gradient descent works, and how to test whether a model generalizes well.",
    skills: ["Linear Regression", "Classification", "Model Evaluation", "Python"],
    lessons: [
      "1. What is supervised learning?",
      "2. Linear regression and cost functions",
      "3. Logistic regression for classification",
      "4. Avoiding overfitting with train/test splits"
    ]
  },
  {
    id: "project-management-101",
    title: "Foundations of Project Management",
    provider: "Google",
    category: "Business",
    bannerClass: "banner-biz",
    level: "Beginner",
    duration: "4 weeks",
    rating: "4.7",
    summary: "Plan project timelines, define clear milestones, and keep small teams organized from kickoff to delivery.",
    description: "Discover how to scope projects, manage risks, run concise status check-ins, and compare traditional waterfall planning with agile sprints.",
    skills: ["Planning", "Agile Basics", "Risk Tracking", "Communication"],
    lessons: [
      "1. Defining scope and realistic goals",
      "2. Breaking work into milestones",
      "3. Agile sprints vs. waterfall schedules",
      "4. Closing projects and reviewing lessons learned"
    ]
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing & Content Strategy",
    provider: "University of Illinois",
    category: "Business",
    bannerClass: "banner-biz",
    level: "Intermediate",
    duration: "5 weeks",
    rating: "4.6",
    summary: "Learn how search visibility, clear writing, and simple campaign metrics help products reach people.",
    description: "A practical introduction to understanding audiences, improving search rankings, structuring landing pages, and measuring conversion rates.",
    skills: ["SEO", "Content Writing", "Analytics", "Campaign Planning"],
    lessons: [
      "1. Understanding your audience and value message",
      "2. Search engine fundamentals and keywords",
      "3. Writing clear landing pages",
      "4. Reading traffic and conversion numbers"
    ]
  },
  {
    id: "ui-ux-design",
    title: "Introduction to UI and UX Design",
    provider: "CalArts",
    category: "Design",
    bannerClass: "banner-des",
    level: "Beginner",
    duration: "4 weeks",
    rating: "4.8",
    summary: "Design easy-to-use interfaces with clear hierarchy, readable typography, and simple wireframes.",
    description: "Focus on usability over decoration. Learn how spacing, contrast, alignment, and simple user flows make websites and apps feel effortless.",
    skills: ["Wireframing", "Typography", "Visual Hierarchy", "Usability"],
    lessons: [
      "1. Good vs. confusing user flows",
      "2. Sketching low-fidelity wireframes",
      "3. Typography, contrast, and spacing",
      "4. Testing a prototype with real users"
    ]
  },
  {
    id: "accessibility-design",
    title: "Designing Accessible Web Interfaces",
    provider: "University of Southampton",
    category: "Design",
    bannerClass: "banner-des",
    level: "Intermediate",
    duration: "3 weeks",
    rating: "4.7",
    summary: "Make web pages usable for everyone with keyboard navigation, readable contrast, and clear labels.",
    description: "Learn practical accessibility habits that improve every site: semantic headings, focus states, form labels, and color-contrast checks.",
    skills: ["Accessibility", "Keyboard Navigation", "Color Contrast", "Forms"],
    lessons: [
      "1. Why semantic HTML matters for screen readers",
      "2. Designing clear focus states and keyboard flows",
      "3. Checking text contrast and readable sizing",
      "4. Writing helpful form labels and error messages"
    ]
  }
];

const ENROLLED_KEY = "sense_enrolled_courses";
const PROGRESS_KEY = "sense_lesson_progress";

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function getEnrolledIds() {
  try {
    const raw = localStorage.getItem(ENROLLED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveEnrolledIds(ids) {
  localStorage.setItem(ENROLLED_KEY, JSON.stringify(ids));
  updateEnrolledBadge();
}

function isEnrolled(courseId) {
  return getEnrolledIds().includes(courseId);
}

function toggleEnroll(courseId) {
  const ids = getEnrolledIds();
  const index = ids.indexOf(courseId);
  if (index === -1) {
    ids.push(courseId);
  } else {
    ids.splice(index, 1);
  }
  saveEnrolledIds(ids);
  return index === -1;
}

function getProgressMap() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function getCompletedLessons(courseId) {
  const map = getProgressMap();
  return Array.isArray(map[courseId]) ? map[courseId] : [];
}

function toggleLessonDone(courseId, lessonIndex) {
  const map = getProgressMap();
  const list = Array.isArray(map[courseId]) ? [...map[courseId]] : [];
  const pos = list.indexOf(lessonIndex);
  if (pos === -1) {
    list.push(lessonIndex);
  } else {
    list.splice(pos, 1);
  }
  map[courseId] = list;
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));

  // Auto-enroll when marking a lesson complete
  if (pos === -1 && !isEnrolled(courseId)) {
    const ids = getEnrolledIds();
    ids.push(courseId);
    saveEnrolledIds(ids);
  }
}

function updateEnrolledBadge() {
  const count = String(getEnrolledIds().length);
  const el = document.getElementById("enrolled-count");
  if (el) {
    el.textContent = count;
  }
  const heroStat = document.getElementById("hero-enrolled-stat");
  if (heroStat) {
    heroStat.textContent = count;
  }
}

function setupNavbarSearch(onSearchHome) {
  const form = document.getElementById("search-form");
  const input = document.getElementById("search-input");
  if (!form || !input) return;

  const page = document.body.dataset.page;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = input.value.trim();
    if (page === "home" && onSearchHome) {
      onSearchHome(query);
      const catalog = document.getElementById("catalog");
      if (catalog) catalog.scrollIntoView({ behavior: "smooth" });
    } else {
      const target = query ? `index.html?q=${encodeURIComponent(query)}` : "index.html";
      window.location.href = target;
    }
  });
}

function renderFeaturedPanCarousel() {
  const panTrack = document.getElementById("pan-track");
  if (!panTrack) return;

  // Build balanced 2-row curved carousel cards from courses + learning paths
  const items = [
    ...COURSES.map((c) => ({
      tag: `${c.category} · ${c.level}`,
      title: c.title,
      desc: `${c.provider} · ${c.duration} · ★ ${c.rating}`,
      href: `course.html?id=${encodeURIComponent(c.id)}`
    })),
    ...LEARNING_PATHS.map((p) => ({
      tag: `Path · ${p.tag}`,
      title: p.title,
      desc: p.summary,
      href: "paths.html"
    })),
    {
      tag: "Dashboard",
      title: "My Learning Progress",
      desc: "Track enrolled courses and completed lessons in real time.",
      href: "my-learning.html"
    }
  ];

  panTrack.innerHTML = items
    .map((item, idx) => {
      const isTop = idx % 2 === 0;
      const tagHtml = `<div class="pan-tag">${escapeHtml(item.tag)}</div>`;
      const btnHtml = `<a href="${escapeHtml(item.href)}" class="pan-btn">OPEN &#8599;</a>`;
      return `
        <div class="pan-card ${isTop ? "pan-card--top" : "pan-card--bottom"}">
          ${isTop ? tagHtml : ""}
          <h3 class="pan-title">${escapeHtml(item.title)}</h3>
          <p class="pan-desc">${escapeHtml(item.desc)}</p>
          ${isTop ? btnHtml : `${btnHtml}${tagHtml}`}
        </div>
      `;
    })
    .join("");

  if (window.SenseEffects && window.SenseEffects.initPanCarousel) {
    window.SenseEffects.initPanCarousel();
  }
}

function initHomePage() {
  renderFeaturedPanCarousel();

  const grid = document.getElementById("course-grid");
  const countEl = document.getElementById("results-count");
  const pillsContainer = document.getElementById("category-filters");
  const levelSelect = document.getElementById("level-filter");
  const searchInput = document.getElementById("search-input");

  const params = new URLSearchParams(window.location.search);
  let activeCategory = "All";
  let activeLevel = "All";
  let searchQuery = (params.get("q") || "").trim();

  if (searchInput && searchQuery) {
    searchInput.value = searchQuery;
  }

  function renderCourses() {
    const q = searchQuery.toLowerCase();
    const filtered = COURSES.filter((course) => {
      const matchesCat = activeCategory === "All" || course.category === activeCategory;
      const matchesLevel = activeLevel === "All" || course.level === activeLevel;
      const matchesQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.provider.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q);
      return matchesCat && matchesLevel && matchesQuery;
    });

    if (countEl) {
      const suffix = filtered.length === 1 ? "course" : "courses";
      countEl.textContent = `Showing ${filtered.length} ${suffix}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <p>No courses matched your filter.</p>
          <button type="button" id="reset-filters-btn" class="btn btn-outline">Reset Filters</button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          activeCategory = "All";
          activeLevel = "All";
          searchQuery = "";
          if (searchInput) searchInput.value = "";
          if (levelSelect) levelSelect.value = "All";
          pillsContainer.querySelectorAll(".pill").forEach((p) => {
            p.classList.toggle("active", p.dataset.category === "All");
          });
          renderCourses();
        });
      }
      return;
    }

    grid.innerHTML = filtered
      .map((course) => {
        const enrolled = isEnrolled(course.id);
        return `
          <div class="tilt-card" data-rotate-amplitude="8" data-scale="1.02">
            <div class="tilt-card-inner">
              <article class="course-card">
                <div class="card-banner ${escapeHtml(course.bannerClass)}">
                  ${escapeHtml(course.category)}
                </div>
                <div class="card-body">
                  <div class="card-provider">${escapeHtml(course.provider)}</div>
                  <h3 class="card-title">${escapeHtml(course.title)}</h3>
                  <p class="card-summary">${escapeHtml(course.summary)}</p>
                  <div class="card-meta">
                    ${escapeHtml(course.level)} &middot; ${escapeHtml(course.duration)} &middot; &#9733; ${escapeHtml(course.rating)}
                  </div>
                  <div class="card-actions">
                    <a href="course.html?id=${encodeURIComponent(course.id)}" class="btn btn-outline">View Course</a>
                    <button
                      type="button"
                      class="btn ${enrolled ? "btn-enrolled" : "btn-primary"}"
                      data-enroll-id="${escapeHtml(course.id)}"
                    >
                      ${enrolled ? "Enrolled" : "Enroll"}
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        `;
      })
      .join("");

    if (window.SenseEffects) {
      window.SenseEffects.initTiltCards(grid);
    }
  }

  if (pillsContainer) {
    pillsContainer.addEventListener("click", (event) => {
      const btn = event.target.closest(".pill");
      if (!btn) return;
      activeCategory = btn.dataset.category || "All";
      pillsContainer.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      renderCourses();
    });
  }

  if (levelSelect) {
    levelSelect.addEventListener("change", () => {
      activeLevel = levelSelect.value;
      renderCourses();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value.trim();
      renderCourses();
    });
  }

  grid.addEventListener("click", (event) => {
    const enrollBtn = event.target.closest("[data-enroll-id]");
    if (!enrollBtn) return;
    toggleEnroll(enrollBtn.dataset.enrollId);
    renderCourses();
  });

  setupNavbarSearch((q) => {
    searchQuery = q;
    renderCourses();
  });

  renderCourses();
}

function initCoursePage() {
  setupNavbarSearch();
  const container = document.getElementById("course-detail");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const courseId = params.get("id");
  const course = COURSES.find((c) => c.id === courseId) || COURSES[0];

  document.title = `${course.title} - Sense`;

  function renderDetail() {
    const enrolled = isEnrolled(course.id);
    const completed = getCompletedLessons(course.id);
    const total = course.lessons.length;
    const pct = total > 0 ? Math.round((completed.length / total) * 100) : 0;

    container.innerHTML = `
      <div class="course-detail-grid">
        <section class="detail-box">
          <span class="detail-badge ${escapeHtml(course.bannerClass)}">${escapeHtml(course.category)}</span>
          <h1>${escapeHtml(course.title)}</h1>
          <p class="detail-meta">
            Offered by <strong>${escapeHtml(course.provider)}</strong> &middot;
            ${escapeHtml(course.level)} &middot;
            ${escapeHtml(course.duration)} &middot;
            &#9733; ${escapeHtml(course.rating)}
          </p>
          <p class="detail-description">${escapeHtml(course.description)}</p>
          <div class="skills-list">
            ${course.skills.map((skill) => `<span class="skill-tag">${escapeHtml(skill)}</span>`).join("")}
          </div>
          <button
            type="button"
            id="detail-enroll-btn"
            class="btn ${enrolled ? "btn-enrolled" : "btn-primary"}"
          >
            ${enrolled ? "Enrolled (Click to Unenroll)" : "Enroll for Free"}
          </button>
        </section>

        <section class="syllabus-box">
          <div class="syllabus-header">
            <h2>Course Syllabus</h2>
            <span>${completed.length} of ${total} lessons completed (${pct}%)</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${pct}%;"></div>
          </div>
          <ul class="lesson-list">
            ${course.lessons
              .map((lesson, idx) => {
                const checked = completed.includes(idx);
                return `
                  <li class="lesson-item">
                    <label>
                      <input type="checkbox" data-lesson-index="${idx}" ${checked ? "checked" : ""} />
                      <span class="${checked ? "lesson-done" : ""}">${escapeHtml(lesson)}</span>
                    </label>
                  </li>
                `;
              })
              .join("")}
          </ul>
        </section>
      </div>
    `;

    if (window.SenseEffects) {
      window.SenseEffects.initTiltCards(container);
    }

    const enrollBtn = document.getElementById("detail-enroll-btn");
    if (enrollBtn) {
      enrollBtn.addEventListener("click", () => {
        toggleEnroll(course.id);
        renderDetail();
      });
    }

    container.querySelectorAll("[data-lesson-index]").forEach((box) => {
      box.addEventListener("change", () => {
        toggleLessonDone(course.id, Number(box.dataset.lessonIndex));
        renderDetail();
      });
    });
  }

  renderDetail();
}

function initMyLearningPage() {
  setupNavbarSearch();
  const listEl = document.getElementById("my-learning-list");
  if (!listEl) return;

  function renderMyLearning() {
    const enrolledIds = getEnrolledIds();
    const enrolledCourses = COURSES.filter((c) => enrolledIds.includes(c.id));

    if (enrolledCourses.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <p>You have not enrolled in any courses yet.</p>
          <a href="index.html" class="btn btn-primary">Browse Courses</a>
        </div>
      `;
      return;
    }

    listEl.innerHTML = `
      <div class="learning-list">
        ${enrolledCourses
          .map((course) => {
            const completed = getCompletedLessons(course.id).length;
            const total = course.lessons.length;
            const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

            return `
              <article class="learning-item">
                <div class="learning-info">
                  <div class="card-provider">${escapeHtml(course.provider)} &middot; ${escapeHtml(course.category)}</div>
                  <h3>${escapeHtml(course.title)}</h3>
                  <p class="results-count" style="margin-bottom: 8px;">
                    ${completed} of ${total} lessons completed (${pct}%)
                  </p>
                  <div class="progress-track" style="margin-bottom: 0;">
                    <div class="progress-fill" style="width: ${pct}%;"></div>
                  </div>
                </div>
                <div class="learning-actions">
                  <a href="course.html?id=${encodeURIComponent(course.id)}" class="btn btn-primary">Continue</a>
                  <button
                    type="button"
                    class="btn btn-outline"
                    data-unenroll-id="${escapeHtml(course.id)}"
                  >
                    Remove
                  </button>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    `;

    listEl.querySelectorAll("[data-unenroll-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleEnroll(btn.dataset.unenrollId);
        renderMyLearning();
      });
    });

    if (window.SenseEffects) {
      window.SenseEffects.initTiltCards(listEl);
    }
  }

  renderMyLearning();
}

const LEARNING_PATHS = [
  {
    id: "web-dev-path",
    title: "Web Developer Foundation",
    bannerClass: "banner-cs",
    tag: "Computer Science",
    summary: "Start from basic HTML/CSS and add core programming skills for building simple websites.",
    courseIds: ["html-css-basics", "python-everybody"]
  },
  {
    id: "data-analyst-path",
    title: "Data & Machine Learning Starter",
    bannerClass: "banner-ds",
    tag: "Data Science",
    summary: "Learn how to clean and query data before stepping into introductory machine learning.",
    courseIds: ["data-analytics-intro", "machine-learning-intro"]
  },
  {
    id: "product-design-path",
    title: "Product Design & Delivery",
    bannerClass: "banner-des",
    tag: "Design & Business",
    summary: "Combine user interface basics, accessibility habits, and project planning.",
    courseIds: ["ui-ux-design", "accessibility-design", "project-management-101"]
  }
];

function initPathsPage() {
  setupNavbarSearch();
  const listEl = document.getElementById("paths-list");
  if (!listEl) return;

  listEl.innerHTML = LEARNING_PATHS.map((path) => {
    const stepsHtml = path.courseIds
      .map((cid, index) => {
        const course = COURSES.find((c) => c.id === cid);
        if (!course) return "";
        const enrolled = isEnrolled(course.id);
        return `
          <li class="path-step">
            <div>
              <div class="path-step-title">Step ${index + 1}: ${escapeHtml(course.title)}</div>
              <div class="path-step-meta">${escapeHtml(course.provider)} &middot; ${escapeHtml(course.level)} &middot; ${escapeHtml(course.duration)}</div>
            </div>
            <a href="course.html?id=${encodeURIComponent(course.id)}" class="btn ${enrolled ? "btn-enrolled" : "btn-outline"}">
              ${enrolled ? "Enrolled - Open" : "Open Course"}
            </a>
          </li>
        `;
      })
      .join("");

    return `
      <div class="tilt-card" data-rotate-amplitude="6" data-scale="1.015">
        <div class="tilt-card-inner">
          <article class="path-card">
            <div class="card-banner ${escapeHtml(path.bannerClass)}">${escapeHtml(path.tag)}</div>
            <div class="path-body">
              <h2>${escapeHtml(path.title)}</h2>
              <p class="path-summary">${escapeHtml(path.summary)}</p>
              <ul class="path-steps">${stepsHtml}</ul>
            </div>
          </article>
        </div>
      </div>
    `;
  }).join("");

  if (window.SenseEffects) {
    window.SenseEffects.initTiltCards(listEl);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  updateEnrolledBadge();
  const page = document.body.dataset.page;
  if (page === "home") initHomePage();
  if (page === "course") initCoursePage();
  if (page === "my-learning") initMyLearningPage();
  if (page === "paths") initPathsPage();
});
