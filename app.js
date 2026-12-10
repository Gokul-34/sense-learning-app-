// Sense Learning Platform — Course Catalog, Paths, Progress Tracker & Center-Screen SPA Router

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

const LEARNING_PATHS = [
  {
    id: "web-dev-path",
    title: "Web Developer Foundation",
    bannerClass: "banner-cs",
    tag: "Computer Science",
    summary: "Start from basic HTML/CSS and add core programming skills for building modern websites.",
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
    summary: "Combine user interface basics, accessibility habits, and structured project planning.",
    courseIds: ["ui-ux-design", "accessibility-design", "project-management-101"]
  }
];

window.SENSE_COURSES = COURSES;

const ENROLLED_KEY = "sense_enrolled_courses";
const PROGRESS_KEY = "sense_lesson_progress";

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text == null ? "" : String(text);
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
  updateEnrolledBadge(true);
  if (window.SenseMotion) window.SenseMotion.renderProfileDropdown();
}

function isEnrolled(courseId) {
  return getEnrolledIds().includes(courseId);
}

function toggleEnroll(courseId) {
  const ids = getEnrolledIds();
  const index = ids.indexOf(courseId);
  const course = COURSES.find((c) => c.id === courseId);
  const title = course ? course.title : courseId;

  if (index === -1) {
    ids.push(courseId);
    saveEnrolledIds(ids);
    if (window.SenseMotion) {
      window.SenseMotion.logActivity(`Enrolled in "${title}"`);
      window.SenseMotion.showToast(`Enrolled in ${title}`, "success");
    }
    return true;
  }

  ids.splice(index, 1);
  saveEnrolledIds(ids);
  if (window.SenseMotion) {
    window.SenseMotion.logActivity(`Removed "${title}" from My Learning`);
    window.SenseMotion.showToast(`Removed ${title} from My Learning`);
  }
  return false;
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
  const course = COURSES.find((c) => c.id === courseId);
  const lessonName = course && course.lessons[lessonIndex] ? course.lessons[lessonIndex] : `Lesson ${lessonIndex + 1}`;

  if (pos === -1) {
    list.push(lessonIndex);
  } else {
    list.splice(pos, 1);
  }
  map[courseId] = list;
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));

  if (pos === -1 && !isEnrolled(courseId)) {
    const ids = getEnrolledIds();
    ids.push(courseId);
    saveEnrolledIds(ids);
  } else if (window.SenseMotion) {
    window.SenseMotion.renderProfileDropdown();
  }

  if (window.SenseMotion) {
    if (pos === -1) {
      const total = course ? course.lessons.length : 0;
      if (total > 0 && list.length === total) {
        window.SenseMotion.logActivity(`Completed course "${course.title}"!`);
        window.SenseMotion.showToast(`Course completed: ${course.title}!`, "success");
      } else {
        window.SenseMotion.logActivity(`Completed "${lessonName}"`);
        window.SenseMotion.showToast(`Marked "${lessonName}" complete`, "success");
      }
    } else {
      window.SenseMotion.showToast(`Marked "${lessonName}" incomplete`);
    }
  }
}

function updateEnrolledBadge(animate = false) {
  const count = String(getEnrolledIds().length);
  const el = document.getElementById("enrolled-count");
  if (el) {
    el.textContent = count;
    if (animate) {
      el.classList.remove("bump");
      void el.offsetWidth;
      el.classList.add("bump");
      setTimeout(() => el.classList.remove("bump"), 350);
    }
  }
}

let activeCoursesSearchHandler = null;
let navbarSearchBound = false;

function setupNavbarSearch(onSearchCourses) {
  activeCoursesSearchHandler = onSearchCourses || null;
  if (navbarSearchBound) return;

  const form = document.getElementById("search-form");
  const input = document.getElementById("search-input");
  if (!form || !input) return;

  navbarSearchBound = true;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = input.value.trim();
    const page = document.body.dataset.page;
    if ((page === "courses" || page === "home") && activeCoursesSearchHandler) {
      activeCoursesSearchHandler(query);
      const catalog = document.getElementById("catalog");
      if (catalog) catalog.scrollIntoView({ behavior: "smooth" });
    } else {
      const target = query ? `courses.html?q=${encodeURIComponent(query)}` : "courses.html";
      navigateTo(target);
    }
  });
}

function renderCourseCardHtml(course, index = 0, colClass = "col-12 col-md-6 col-xl-4 col-xxl-3") {
  const enrolled = isEnrolled(course.id);
  const completed = getCompletedLessons(course.id).length;
  const total = course.lessons.length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  return `
    <div class="${colClass}">
      <article
        class="course-card"
        data-tilt
        data-reveal="fade-up"
        data-reveal-delay="${Math.min(index * 70, 350)}"
      >
        <div class="card-banner ${escapeHtml(course.bannerClass)}">
          <div class="card-banner-pattern"></div>
          <div class="card-banner-top">
            <span class="card-category-pill">${escapeHtml(course.category)}</span>
            <span class="card-rating-pill">&#9733; ${escapeHtml(course.rating)}</span>
          </div>
        </div>
        <div class="card-body">
          <div class="card-provider">${escapeHtml(course.provider)}</div>
          <h3 class="card-title">${escapeHtml(course.title)}</h3>
          <p class="card-summary">${escapeHtml(course.summary)}</p>
          <div class="card-skills-mini">
            ${course.skills
              .slice(0, 3)
              .map((s) => `<span class="skill-chip">${escapeHtml(s)}</span>`)
              .join("")}
          </div>
          <div class="card-meta">
            <span>${escapeHtml(course.level)}</span>
            <span>&middot;</span>
            <span>${escapeHtml(course.duration)}</span>
            <span>&middot;</span>
            <span>${total} lessons</span>
          </div>
          ${
            enrolled
              ? `
            <div class="card-progress-mini">
              <div class="card-progress-label">
                <span>${pct === 100 ? "Completed" : "In Progress"}</span>
                <span>${pct}%</span>
              </div>
              <div class="progress-track" style="height:6px;margin-bottom:0;">
                <div class="progress-fill" style="width:${pct}%;"></div>
              </div>
            </div>
          `
              : ""
          }
          <div class="card-actions">
            <a href="course.html?id=${encodeURIComponent(course.id)}" class="btn btn-sm btn-outline">View Course</a>
            <button
              type="button"
              class="btn btn-sm ${enrolled ? "btn-enrolled" : "btn-primary"}"
              data-enroll-id="${escapeHtml(course.id)}"
            >
              ${enrolled ? "&#10003; Enrolled" : "Enroll Free"}
            </button>
          </div>
        </div>
      </article>
    </div>
  `;
}

// =========================================================================
// Center-Screen View Templates (for Zero-Refresh Sidebar/Internal Routing)
// =========================================================================
function getSharedFooterHtml() {
  return `
    <footer class="site-footer">
      <div class="container-fluid px-3 px-md-4 px-xl-5 d-flex justify-content-between align-items-center flex-wrap gap-3">
        <div class="footer-brand">
          <strong>Sense</strong> &mdash; Modern self-paced online learning platform.
        </div>
        <div class="footer-links d-flex flex-wrap gap-3">
          <a href="index.html">Welcome</a>
          <a href="courses.html">Browse Courses</a>
          <a href="paths.html">Learning Paths</a>
          <a href="my-learning.html">My Learning</a>
        </div>
      </div>
    </footer>
  `;
}

function getMainShellHtml(page) {
  if (page === "welcome") {
    return `
      <main class="w-100">
        <section class="welcome-hero" data-mouse-scene>
          <div class="hero-parallax-bg">
            <div class="bg-grid-pattern" data-parallax="0.12"></div>
            <div class="aurora-orb orb-1" data-parallax="-0.22" data-parallax-x="0.08"></div>
            <div class="aurora-orb orb-2" data-parallax="0.24" data-parallax-x="-0.08"></div>
            <div class="aurora-orb orb-3" data-parallax="-0.16"></div>
          </div>

          <div class="container-fluid px-3 px-md-4 px-xl-5 position-relative" style="z-index:2;">
            <div class="row g-4 g-xl-5 align-items-center">
              <div class="col-12 col-lg-7">
                <div class="hero-eyebrow" data-reveal="fade-down">
                  <span class="pulse-dot"></span>
                  <span id="welcome-eyebrow-text">Welcome — Self-paced mastery starts here</span>
                </div>

                <h1 class="hero-title" data-reveal="fade-up" data-reveal-delay="70">
                  Learn Modern Skills with <span class="text-gradient">Clarity &amp; Momentum</span>
                </h1>

                <p class="hero-subtitle" data-reveal="fade-up" data-reveal-delay="140">
                  Master Computer Science, Data Science, Business, and Design through structured university-grade syllabi, guided career paths, and real-time lesson tracking.
                </p>

                <div class="d-flex flex-wrap gap-3 mb-4" data-reveal="fade-up" data-reveal-delay="210">
                  <a href="courses.html" class="btn btn-primary btn-lg px-4">
                    Explore Courses
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                  </a>
                  <a href="paths.html" class="btn btn-outline btn-lg px-4">View Learning Paths</a>
                  <a href="my-learning.html" id="welcome-resume-btn" class="btn btn-enrolled btn-lg px-4" style="display:none;">
                    Resume My Learning
                  </a>
                </div>

                <div class="hero-trust-row" data-reveal="fade-up" data-reveal-delay="270">
                  <span class="hero-trust-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    100% Free &amp; Self-Paced
                  </span>
                  <span class="hero-trust-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    Instant Progress Tracking
                  </span>
                  <span class="hero-trust-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    3 Curated Career Paths
                  </span>
                </div>
              </div>

              <div class="col-12 col-lg-5">
                <div class="hero-visual" data-reveal="zoom-in" data-reveal-delay="160">
                  <div class="hero-stack" data-parallax="-0.08">
                    <div class="hero-float-wrap-1" data-mouse-depth="-18">
                      <div class="hero-float-card hero-sub-card-1">
                        <div class="float-icon-box">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        </div>
                        <div>
                          <div style="font-size:13px;font-weight:700;">4.8 / 5.0 Avg Rating</div>
                          <div style="font-size:11px;color:var(--text-muted);">Top University Curricula</div>
                        </div>
                      </div>
                    </div>

                    <div data-mouse-depth="10">
                      <div id="hero-live-course-card" class="hero-main-card" data-tilt></div>
                    </div>

                    <div class="hero-float-wrap-2" data-mouse-depth="22">
                      <div class="hero-float-card hero-sub-card-2">
                        <div class="float-icon-box emerald">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                        </div>
                        <div>
                          <div style="font-size:13px;font-weight:700;">Structured Milestones</div>
                          <div style="font-size:11px;color:var(--text-muted);">Syncs automatically in browser</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="metrics-band">
          <div class="container-fluid px-3 px-md-4 px-xl-5">
            <div class="row g-3" data-reveal-stagger="80">
              <div class="col-6 col-xl-3">
                <div class="metric-card" data-reveal="fade-up" data-tilt>
                  <div class="metric-value" data-count-to="8" data-count-suffix="+">8+</div>
                  <div class="metric-label">Curated Self-Paced Courses</div>
                </div>
              </div>
              <div class="col-6 col-xl-3">
                <div class="metric-card" data-reveal="fade-up" data-tilt>
                  <div class="metric-value" data-count-to="32">32</div>
                  <div class="metric-label">Actionable Video &amp; Lab Modules</div>
                </div>
              </div>
              <div class="col-6 col-xl-3">
                <div class="metric-card" data-reveal="fade-up" data-tilt>
                  <div class="metric-value" data-count-to="3">3</div>
                  <div class="metric-label">Guided Career Learning Paths</div>
                </div>
              </div>
              <div class="col-6 col-xl-3">
                <div class="metric-card" data-reveal="fade-up" data-tilt>
                  <div class="metric-value" data-count-to="4.8" data-count-decimals="1" data-count-suffix=" ★">4.8 ★</div>
                  <div class="metric-label">Average Course Quality</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="section-pad" data-scroll-container>
          <div class="container-fluid px-3 px-md-4 px-xl-5">
            <div class="row g-4 g-xl-5 align-items-start">
              <div class="col-12 col-lg-5">
                <div class="story-sticky" data-reveal="fade-right">
                  <span class="section-tag">How Sense Works</span>
                  <h2 class="h2 fw-bold mb-3">Built for focus, designed to keep you moving forward.</h2>
                  <p class="text-secondary mb-4" style="line-height:1.7;">
                    No overwhelming clutter or paywalls. Pick a track, follow clear weekly modules, check off every lesson as you master it, and watch your progress compound across paths.
                  </p>
                  <a href="courses.html" class="btn btn-primary">Start Exploring Now</a>
                </div>
              </div>

              <div class="col-12 col-lg-7">
                <div class="story-timeline">
                  <div class="story-progress-track">
                    <div class="story-progress-fill" data-scroll-line></div>
                  </div>

                  <article class="story-step" data-reveal="fade-left">
                    <div class="step-num">STEP 01</div>
                    <h3 class="h5 fw-bold mb-2">Choose Your Discipline or Career Path</h3>
                    <p class="text-secondary mb-0">Browse courses by category and difficulty, or follow a curated Learning Path combining complementary skills from foundations to mastery.</p>
                  </article>

                  <article class="story-step" data-reveal="fade-left" data-reveal-delay="80">
                    <div class="step-num">STEP 02</div>
                    <h3 class="h5 fw-bold mb-2">Enroll in One Click &amp; Set Daily Goals</h3>
                    <p class="text-secondary mb-0">Open your Profile dropdown inside the sidebar anytime to configure your daily study target, track focus, and light/dark workspace theme.</p>
                  </article>

                  <article class="story-step" data-reveal="fade-left" data-reveal-delay="140">
                    <div class="step-num">STEP 03</div>
                    <h3 class="h5 fw-bold mb-2">Check Off Lessons &amp; Track Mastery</h3>
                    <p class="text-secondary mb-0">Every completed lesson updates your circular progress ring, path completion meter, and My Learning dashboard in real time.</p>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="section-pad pt-2">
          <div class="container-fluid px-3 px-md-4 px-xl-5">
            <div class="text-center mx-auto mb-4" style="max-width:640px;" data-reveal="fade-up">
              <span class="section-tag">Explore Disciplines</span>
              <h2 class="h2 fw-bold mb-2">Four High-Impact Tracks</h2>
              <p class="text-secondary">Jump straight into the domain that aligns with your goals.</p>
            </div>

            <div class="row g-3 g-md-4" data-reveal-stagger="80">
              <div class="col-12 col-sm-6 col-xl-3">
                <a href="courses.html?category=Computer%20Science" class="cat-card" data-tilt data-reveal="fade-up">
                  <div class="cat-icon banner-cs">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                  </div>
                  <h3 class="h5 fw-bold mb-2">Computer Science</h3>
                  <p>HTML, CSS, JavaScript, and Python fundamentals from zero to building real projects.</p>
                  <div class="cat-footer">
                    <span data-cat-count="Computer Science">2 courses</span>
                    <span>Explore &rarr;</span>
                  </div>
                </a>
              </div>

              <div class="col-12 col-sm-6 col-xl-3">
                <a href="courses.html?category=Data%20Science" class="cat-card" data-tilt data-reveal="fade-up">
                  <div class="cat-icon banner-ds">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
                  </div>
                  <h3 class="h5 fw-bold mb-2">Data Science</h3>
                  <p>SQL querying, clean data storytelling, and supervised machine learning intuition.</p>
                  <div class="cat-footer">
                    <span data-cat-count="Data Science">2 courses</span>
                    <span>Explore &rarr;</span>
                  </div>
                </a>
              </div>

              <div class="col-12 col-sm-6 col-xl-3">
                <a href="courses.html?category=Business" class="cat-card" data-tilt data-reveal="fade-up">
                  <div class="cat-icon banner-biz">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
                  </div>
                  <h3 class="h5 fw-bold mb-2">Business</h3>
                  <p>Agile project leadership, milestones, SEO fundamentals, and campaign metrics.</p>
                  <div class="cat-footer">
                    <span data-cat-count="Business">2 courses</span>
                    <span>Explore &rarr;</span>
                  </div>
                </a>
              </div>

              <div class="col-12 col-sm-6 col-xl-3">
                <a href="courses.html?category=Design" class="cat-card" data-tilt data-reveal="fade-up">
                  <div class="cat-icon banner-des">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="13.5" cy="6.5" r=".5"></circle><circle cx="17.5" cy="10.5" r=".5"></circle><circle cx="8.5" cy="7.5" r=".5"></circle><circle cx="6.5" cy="12.5" r=".5"></circle><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path></svg>
                  </div>
                  <h3 class="h5 fw-bold mb-2">Design</h3>
                  <p>UI/UX wireframing, visual hierarchy, color contrast, and inclusive web accessibility.</p>
                  <div class="cat-footer">
                    <span data-cat-count="Design">2 courses</span>
                    <span>Explore &rarr;</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section class="section-pad pt-2">
          <div class="container-fluid px-3 px-md-4 px-xl-5">
            <div class="d-flex justify-content-between align-items-end flex-wrap gap-3 mb-4" data-reveal="fade-up">
              <div>
                <span class="section-tag">Featured Courses</span>
                <h2 class="h2 fw-bold mb-1">Start With Learner Favorites</h2>
                <p class="text-secondary mb-0">Enroll directly or inspect full syllabi and skill tags.</p>
              </div>
              <a href="courses.html" class="btn btn-outline">View All 8 Courses &rarr;</a>
            </div>

            <div id="welcome-featured-courses" class="row g-4"></div>
          </div>
        </section>

        <section class="marquee-section">
          <div class="container-fluid px-3 px-md-4 px-xl-5 mb-3" data-reveal="fade-up">
            <span class="section-tag">Learner Momentum</span>
            <h2 class="h4 fw-bold">Skills That Compound Every Week</h2>
          </div>
          <div class="marquee-wrapper">
            <div class="marquee-track">
              <article class="outcome-card">
                <p class="outcome-quote">“The structured 4-lesson format made Flexbox, Grid, and JS DOM events click in a single weekend.”</p>
                <div class="outcome-author"><span class="outcome-badge">RP</span><span>Riya Patel &middot; Web Foundation</span></div>
              </article>
              <article class="outcome-card">
                <p class="outcome-quote">“Going from spreadsheet cleaning straight into SQL queries and regression models felt seamless.”</p>
                <div class="outcome-author"><span class="outcome-badge">DK</span><span>David Kim &middot; Data &amp; ML Path</span></div>
              </article>
              <article class="outcome-card">
                <p class="outcome-quote">“Accessibility habits + UI hierarchy transformed how I design buttons, focus rings, and forms.”</p>
                <div class="outcome-author"><span class="outcome-badge">AL</span><span>Ananya Rao &middot; Product Design</span></div>
              </article>
              <article class="outcome-card">
                <p class="outcome-quote">“Setting a 30 min/day target and watching my Learning Path percentage climb keeps me consistent.”</p>
                <div class="outcome-author"><span class="outcome-badge">MJ</span><span>Marcus Jones &middot; Business Track</span></div>
              </article>
              <article class="outcome-card" aria-hidden="true">
                <p class="outcome-quote">“The structured 4-lesson format made Flexbox, Grid, and JS DOM events click in a single weekend.”</p>
                <div class="outcome-author"><span class="outcome-badge">RP</span><span>Riya Patel &middot; Web Foundation</span></div>
              </article>
              <article class="outcome-card" aria-hidden="true">
                <p class="outcome-quote">“Going from spreadsheet cleaning straight into SQL queries and regression models felt seamless.”</p>
                <div class="outcome-author"><span class="outcome-badge">DK</span><span>David Kim &middot; Data &amp; ML Path</span></div>
              </article>
              <article class="outcome-card" aria-hidden="true">
                <p class="outcome-quote">“Accessibility habits + UI hierarchy transformed how I design buttons, focus rings, and forms.”</p>
                <div class="outcome-author"><span class="outcome-badge">AL</span><span>Ananya Rao &middot; Product Design</span></div>
              </article>
              <article class="outcome-card" aria-hidden="true">
                <p class="outcome-quote">“Setting a 30 min/day target and watching my Learning Path percentage climb keeps me consistent.”</p>
                <div class="outcome-author"><span class="outcome-badge">MJ</span><span>Marcus Jones &middot; Business Track</span></div>
              </article>
            </div>
          </div>
        </section>

        <section class="section-pad">
          <div class="container-fluid px-3 px-md-4 px-xl-5">
            <div data-parallax="-0.06">
              <div class="cta-card" data-reveal="zoom-in">
                <h2>Ready to Build Your Next Skill?</h2>
                <p>Jump into the full catalog or pick a step-by-step Learning Path tailored to your career goals.</p>
                <div class="d-flex justify-content-center flex-wrap gap-3">
                  <a href="courses.html" class="btn btn-lg btn-white">Browse All Courses</a>
                  <a href="paths.html" class="btn btn-lg btn-white-outline">Explore Learning Paths</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      ${getSharedFooterHtml()}
    `;
  }

  if (page === "courses") {
    return `
      <section class="page-hero">
        <div class="page-hero-bg">
          <div class="bg-grid-pattern" data-parallax="0.1"></div>
          <div class="aurora-orb orb-1" style="width:320px;height:320px;" data-parallax="-0.18"></div>
          <div class="aurora-orb orb-2" style="width:280px;height:280px;" data-parallax="0.18"></div>
        </div>
        <div class="container-fluid px-3 px-md-4 px-xl-5 page-hero-inner d-flex justify-content-between align-items-end flex-wrap gap-3">
          <div data-reveal="fade-up">
            <div class="hero-breadcrumb">
              <a href="index.html">Welcome</a>
              <span>/</span>
              <span>Browse Courses</span>
            </div>
            <h1 class="h2 fw-bold mb-1">Browse Courses</h1>
            <p class="text-secondary mb-0">Simple, self-paced courses across programming, data science, business, and design.</p>
          </div>
          <div data-reveal="fade-left" data-reveal-delay="80">
            <a href="paths.html" class="btn btn-outline">Explore Guided Paths &rarr;</a>
          </div>
        </div>
      </section>

      <main class="container-fluid px-3 px-md-4 px-xl-5 page-body">
        <section id="catalog">
          <div class="catalog-toolbar d-flex justify-content-between align-items-center flex-wrap gap-3" data-reveal="fade-up">
            <div id="category-filters" class="d-flex flex-wrap gap-2">
              <button type="button" class="pill active" data-category="All">All</button>
              <button type="button" class="pill" data-category="Computer Science">Computer Science</button>
              <button type="button" class="pill" data-category="Data Science">Data Science</button>
              <button type="button" class="pill" data-category="Business">Business</button>
              <button type="button" class="pill" data-category="Design">Design</button>
            </div>

            <div class="d-flex align-items-center gap-2 flex-wrap">
              <label for="level-filter" class="sr-only">Filter by level</label>
              <select id="level-filter" class="form-select form-select-sm w-auto">
                <option value="All">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
              </select>

              <label for="sort-filter" class="sr-only">Sort courses</label>
              <select id="sort-filter" class="form-select form-select-sm w-auto">
                <option value="featured">Sort: Featured</option>
                <option value="rating">Highest Rated</option>
                <option value="duration">Shortest Duration</option>
                <option value="title">Title (A-Z)</option>
              </select>
            </div>
          </div>

          <div class="mb-3">
            <p id="results-count" class="results-count mb-0"></p>
          </div>

          <div id="course-grid" class="row g-4"></div>
        </section>
      </main>
      ${getSharedFooterHtml()}
    `;
  }

  if (page === "paths") {
    return `
      <section class="page-hero">
        <div class="page-hero-bg">
          <div class="bg-grid-pattern" data-parallax="0.1"></div>
          <div class="aurora-orb orb-2" style="width:330px;height:330px;" data-parallax="-0.16"></div>
          <div class="aurora-orb orb-3" style="width:260px;height:260px;" data-parallax="0.16"></div>
        </div>
        <div class="container-fluid px-3 px-md-4 px-xl-5 page-hero-inner d-flex justify-content-between align-items-end flex-wrap gap-3">
          <div data-reveal="fade-up">
            <div class="hero-breadcrumb">
              <a href="index.html">Welcome</a>
              <span>/</span>
              <span>Learning Paths</span>
            </div>
            <h1 class="h2 fw-bold mb-1">Learning Paths</h1>
            <p class="text-secondary mb-0">Follow a step-by-step sequence of courses to build a complete, job-ready skill set.</p>
          </div>
          <div data-reveal="fade-left" data-reveal-delay="80">
            <a href="courses.html" class="btn btn-outline">Browse Individual Courses &rarr;</a>
          </div>
        </div>
      </section>

      <main class="container-fluid px-3 px-md-4 px-xl-5 page-body">
        <div id="paths-list" class="row g-4"></div>
      </main>
      ${getSharedFooterHtml()}
    `;
  }

  if (page === "course") {
    return `
      <section class="page-hero">
        <div class="page-hero-bg">
          <div class="bg-grid-pattern" data-parallax="0.1"></div>
          <div class="aurora-orb orb-1" style="width:340px;height:340px;" data-parallax="-0.18"></div>
          <div class="aurora-orb orb-3" style="width:280px;height:280px;" data-parallax="0.16"></div>
        </div>
        <div class="container-fluid px-3 px-md-4 px-xl-5 page-hero-inner d-flex justify-content-between align-items-end flex-wrap gap-3">
          <div data-reveal="fade-up">
            <div class="hero-breadcrumb">
              <a href="index.html">Welcome</a>
              <span>/</span>
              <a href="courses.html">Courses</a>
              <span>/</span>
              <span id="course-hero-category">Course</span>
            </div>
            <h1 id="course-hero-title" class="h2 fw-bold mb-1">Course Details</h1>
            <p id="course-hero-sub" class="text-secondary mb-0">Structured syllabus &amp; progress tracker</p>
          </div>
          <div data-reveal="fade-left" data-reveal-delay="80">
            <a href="courses.html" class="btn btn-outline">&larr; Back to All Courses</a>
          </div>
        </div>
      </section>

      <main class="container-fluid px-3 px-md-4 px-xl-5 page-body">
        <div id="course-detail"></div>
      </main>
      ${getSharedFooterHtml()}
    `;
  }

  return `
    <section class="page-hero">
      <div class="page-hero-bg">
        <div class="bg-grid-pattern" data-parallax="0.1"></div>
        <div class="aurora-orb orb-1" style="width:320px;height:320px;" data-parallax="-0.16"></div>
        <div class="aurora-orb orb-2" style="width:280px;height:280px;" data-parallax="0.16"></div>
      </div>
      <div class="container-fluid px-3 px-md-4 px-xl-5 page-hero-inner d-flex justify-content-between align-items-end flex-wrap gap-3">
        <div data-reveal="fade-up">
          <div class="hero-breadcrumb">
            <a href="index.html">Welcome</a>
            <span>/</span>
            <span>My Learning</span>
          </div>
          <h1 class="h2 fw-bold mb-1">My Learning Dashboard</h1>
          <p class="text-secondary mb-0">Keep track of your enrolled courses, lesson completion, and next milestones.</p>
        </div>
        <div data-reveal="fade-left" data-reveal-delay="80">
          <a href="courses.html" class="btn btn-primary">+ Discover More Courses</a>
        </div>
      </div>
    </section>

    <main class="container-fluid px-3 px-md-4 px-xl-5 page-body">
      <div id="my-learning-list"></div>
    </main>
    ${getSharedFooterHtml()}
  `;
}

function resolveRoute(href) {
  const cleanHref = String(href || "index.html");
  const [rawPath, rawSearch = ""] = cleanHref.split("?");
  const file = rawPath.split("/").pop().toLowerCase() || "index.html";

  let page = "welcome";
  if (file === "courses.html") page = "courses";
  else if (file === "paths.html") page = "paths";
  else if (file === "course.html") page = "course";
  else if (file === "my-learning.html") page = "my-learning";

  return {
    page,
    file,
    params: new URLSearchParams(rawSearch.split("#")[0]),
    url: rawSearch ? `${file}?${rawSearch}` : file
  };
}

function updateSidebarActiveState(page) {
  const targetHref =
    page === "courses" || page === "course"
      ? "courses.html"
      : page === "paths"
      ? "paths.html"
      : page === "my-learning"
      ? "my-learning.html"
      : "index.html";

  document.querySelectorAll(".sidebar-link").forEach((link) => {
    const href = (link.getAttribute("href") || "").split("?")[0];
    link.classList.toggle("active", href === targetHref);
  });
}

function runPageInit(page, params) {
  if (page === "welcome") {
    document.title = "Sense — Welcome to Self-Paced Mastery";
    initWelcomePage();
  } else if (page === "courses" || page === "home") {
    document.title = "Browse Courses - Sense";
    initCoursesPage(params);
  } else if (page === "course") {
    initCoursePage(params);
  } else if (page === "my-learning") {
    document.title = "My Learning - Sense";
    initMyLearningPage();
  } else if (page === "paths") {
    document.title = "Learning Paths - Sense";
    initPathsPage();
  }
}

let navTransitionTimer = null;

function navigateTo(href, pushHistory = true) {
  const appMain = document.querySelector(".app-main");
  const route = resolveRoute(href);

  // Close mobile sidebar drawer automatically after selecting a route
  const shell = document.querySelector(".app-shell");
  if (shell) shell.classList.remove("sidebar-mobile-open");

  if (!appMain) {
    window.location.href = href;
    return;
  }

  document.body.dataset.page = route.page;
  updateSidebarActiveState(route.page);

  if (pushHistory) {
    try {
      window.history.pushState({ url: route.url }, "", route.url);
    } catch {
      // Ignore if pushState is restricted in embedded file contexts
    }
  }

  const swapView = () => {
    appMain.innerHTML = getMainShellHtml(route.page);
    if (window.scrollTo) window.scrollTo({ top: 0, behavior: "instant" });
    runPageInit(route.page, route.params);
    if (window.SenseMotion) window.SenseMotion.refreshMotion(appMain);
    appMain.classList.remove("page-leaving");
  };

  if (navTransitionTimer) clearTimeout(navTransitionTimer);

  const reduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    swapView();
    return;
  }

  appMain.classList.add("page-leaving");
  navTransitionTimer = setTimeout(swapView, 145);
}

function setupSpaRouting() {
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const link = event.target.closest("a[href]");
    if (!link) return;
    if (link.target && link.target !== "_self") return;
    if (link.hasAttribute("download")) return;

    const href = link.getAttribute("href") || "";
    if (/^(https?:|mailto:|tel:|#)/i.test(href)) return;

    const file = href.split("?")[0].split("#")[0].split("/").pop().toLowerCase();
    if (!["", "index.html", "courses.html", "paths.html", "course.html", "my-learning.html"].includes(file)) {
      return;
    }

    event.preventDefault();
    navigateTo(href, true);
  });

  window.addEventListener("popstate", (event) => {
    const targetUrl =
      (event.state && event.state.url) ||
      `${window.location.pathname.split("/").pop() || "index.html"}${window.location.search || ""}`;
    navigateTo(targetUrl, false);
  });
}

window.SenseRouter = { navigateTo };

// =========================================================================
// Welcome Page (index.html)
// =========================================================================
function initWelcomePage() {
  setupNavbarSearch();

  function syncHeroGreeting() {
    const greetingEl = document.getElementById("welcome-eyebrow-text");
    const ctaResume = document.getElementById("welcome-resume-btn");
    const enrolled = getEnrolledIds();
    const profile = window.SenseMotion ? window.SenseMotion.getProfile() : { name: "Learner", signedIn: true };
    const firstName = profile.signedIn ? String(profile.name).split(" ")[0] : "Guest";

    if (greetingEl) {
      if (enrolled.length > 0) {
        greetingEl.textContent = `Welcome back, ${firstName} — ${enrolled.length} active course${enrolled.length === 1 ? "" : "s"}`;
      } else {
        greetingEl.textContent = `Welcome, ${firstName} — Self-paced mastery starts here`;
      }
    }

    if (ctaResume) {
      ctaResume.style.display = enrolled.length > 0 ? "inline-flex" : "none";
    }
  }

  function renderFeaturedCourses() {
    const grid = document.getElementById("welcome-featured-courses");
    if (!grid) return;
    const featuredIds = ["html-css-basics", "machine-learning-intro", "ui-ux-design"];
    const featured = featuredIds
      .map((id) => COURSES.find((c) => c.id === id))
      .filter(Boolean);

    grid.innerHTML = featured.map((c, idx) => renderCourseCardHtml(c, idx, "col-12 col-md-6 col-xl-4")).join("");
    if (window.SenseMotion) window.SenseMotion.refreshMotion(grid);
  }

  function renderCategoryCounts() {
    document.querySelectorAll("[data-cat-count]").forEach((el) => {
      const cat = el.dataset.catCount;
      const count = COURSES.filter((c) => c.category === cat).length;
      el.textContent = `${count} course${count === 1 ? "" : "s"}`;
    });
  }

  function renderHeroLivePreview() {
    const container = document.getElementById("hero-live-course-card");
    if (!container) return;
    const enrolled = getEnrolledIds();
    const activeCourse =
      (enrolled.length > 0 && COURSES.find((c) => c.id === enrolled[0])) || COURSES[0];
    const completed = getCompletedLessons(activeCourse.id);
    const total = activeCourse.lessons.length;
    const pct = total > 0 ? Math.round((completed.length / total) * 100) : 50;

    container.innerHTML = `
      <div class="hero-card-top">
        <span class="hero-card-tag">${escapeHtml(activeCourse.category)}</span>
        <span style="font-size:12px;font-weight:700;color:var(--brand-emerald);">${enrolled.length > 0 ? "Active Course" : "Featured Track"}</span>
      </div>
      <h3 style="font-size:18px;margin-bottom:4px;">${escapeHtml(activeCourse.title)}</h3>
      <p style="font-size:12.5px;color:var(--text-muted);margin-bottom:14px;">${escapeHtml(activeCourse.provider)} &middot; ${escapeHtml(activeCourse.duration)}</p>
      <div class="progress-track" style="height:8px;margin-bottom:6px;">
        <div class="progress-fill" style="width:${pct}%;"></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--text-muted);margin-bottom:12px;">
        <span>${enrolled.length > 0 ? `${completed.length} of ${total} lessons` : "Interactive syllabus preview"}</span>
        <strong style="color:var(--brand-primary);">${pct}%</strong>
      </div>
      <div class="hero-live-lessons">
        ${activeCourse.lessons
          .slice(0, 3)
          .map((lesson, idx) => {
            const done = enrolled.length > 0 ? completed.includes(idx) : idx < 2;
            return `
              <div class="hero-lesson-pill ${done ? "done" : ""}">
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding-right:8px;">${escapeHtml(lesson)}</span>
                <span style="font-size:11px;font-weight:700;color:${done ? "var(--brand-emerald)" : "var(--text-muted)"};">${done ? "Done" : "Next"}</span>
              </div>
            `;
          })
          .join("")}
      </div>
      <a href="course.html?id=${encodeURIComponent(activeCourse.id)}" class="btn btn-primary w-100">
        ${enrolled.length > 0 ? "Continue Learning &rarr;" : "Preview Course &rarr;"}
      </a>
    `;
  }

  const featuredGrid = document.getElementById("welcome-featured-courses");
  if (featuredGrid) {
    featuredGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-enroll-id]");
      if (!btn) return;
      toggleEnroll(btn.dataset.enrollId);
      renderFeaturedCourses();
      renderHeroLivePreview();
      syncHeroGreeting();
    });
  }

  window.addEventListener("sense:profile-updated", syncHeroGreeting);

  syncHeroGreeting();
  renderCategoryCounts();
  renderHeroLivePreview();
  renderFeaturedCourses();
}

// =========================================================================
// Browse Courses Page (courses.html)
// =========================================================================
function initCoursesPage(routeParams) {
  const grid = document.getElementById("course-grid");
  const countEl = document.getElementById("results-count");
  const pillsContainer = document.getElementById("category-filters");
  const levelSelect = document.getElementById("level-filter");
  const sortSelect = document.getElementById("sort-filter");
  const searchInput = document.getElementById("search-input");

  const params = routeParams || new URLSearchParams(window.location.search);
  let activeCategory = params.get("category") || "All";
  let activeLevel = "All";
  let activeSort = "featured";
  let searchQuery = (params.get("q") || "").trim();

  if (searchInput) {
    searchInput.value = searchQuery;
  }

  if (pillsContainer) {
    pillsContainer.querySelectorAll(".pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.category === activeCategory);
    });
  }

  function parseWeeks(str) {
    const num = parseInt(str, 10);
    return Number.isNaN(num) ? 99 : num;
  }

  function renderCourses() {
    const q = searchQuery.toLowerCase();
    let filtered = COURSES.filter((course) => {
      const matchesCat = activeCategory === "All" || course.category === activeCategory;
      const matchesLevel = activeLevel === "All" || course.level === activeLevel;
      const matchesQuery =
        !q ||
        course.title.toLowerCase().includes(q) ||
        course.provider.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q) ||
        course.skills.some((s) => s.toLowerCase().includes(q));
      return matchesCat && matchesLevel && matchesQuery;
    });

    if (activeSort === "rating") {
      filtered = [...filtered].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    } else if (activeSort === "duration") {
      filtered = [...filtered].sort((a, b) => parseWeeks(a.duration) - parseWeeks(b.duration));
    } else if (activeSort === "title") {
      filtered = [...filtered].sort((a, b) => a.title.localeCompare(b.title));
    }

    if (countEl) {
      const suffix = filtered.length === 1 ? "course" : "courses";
      countEl.textContent = `Showing ${filtered.length} ${suffix}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="col-12">
          <div class="empty-state" data-reveal="zoom-in">
            <h3>No matching courses found</h3>
            <p>Try clearing a filter or searching for a different skill like Python, SQL, or Design.</p>
            <button type="button" id="reset-filters-btn" class="btn btn-primary">Reset All Filters</button>
          </div>
        </div>
      `;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          activeCategory = "All";
          activeLevel = "All";
          activeSort = "featured";
          searchQuery = "";
          if (searchInput) searchInput.value = "";
          if (levelSelect) levelSelect.value = "All";
          if (sortSelect) sortSelect.value = "featured";
          pillsContainer.querySelectorAll(".pill").forEach((p) => {
            p.classList.toggle("active", p.dataset.category === "All");
          });
          renderCourses();
        });
      }
      if (window.SenseMotion) window.SenseMotion.refreshMotion(grid);
      return;
    }

    grid.innerHTML = filtered.map((course, idx) => renderCourseCardHtml(course, idx)).join("");
    if (window.SenseMotion) window.SenseMotion.refreshMotion(grid);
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

  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      activeSort = sortSelect.value;
      renderCourses();
    });
  }

  if (searchInput) {
    searchInput.oninput = () => {
      if (document.body.dataset.page === "courses") {
        searchQuery = searchInput.value.trim();
        renderCourses();
      }
    };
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

// =========================================================================
// Course Detail Page (course.html)
// =========================================================================
function initCoursePage(routeParams) {
  setupNavbarSearch();
  const container = document.getElementById("course-detail");
  if (!container) return;

  const params = routeParams || new URLSearchParams(window.location.search);
  const courseId = params.get("id");
  const course = COURSES.find((c) => c.id === courseId) || COURSES[0];

  document.title = `${course.title} - Sense`;

  const heroTitle = document.getElementById("course-hero-title");
  const heroSub = document.getElementById("course-hero-sub");
  const heroCategory = document.getElementById("course-hero-category");
  if (heroTitle) heroTitle.textContent = course.title;
  if (heroSub) heroSub.textContent = `${course.provider} • ${course.level} • ${course.duration} • ★ ${course.rating}`;
  if (heroCategory) heroCategory.textContent = course.category;

  function renderDetail() {
    const enrolled = isEnrolled(course.id);
    const completed = getCompletedLessons(course.id);
    const total = course.lessons.length;
    const pct = total > 0 ? Math.round((completed.length / total) * 100) : 0;

    const radius = 44;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (pct / 100) * circumference;

    const related = COURSES.filter((c) => c.id !== course.id && c.category === course.category).slice(0, 2);
    const nextIdx = course.lessons.findIndex((_, i) => !completed.includes(i));

    container.innerHTML = `
      <div class="row g-4 align-items-start">
        <div class="col-12 col-lg-8">
          <section class="detail-card mb-4" data-reveal="fade-up">
            <span class="detail-badge ${escapeHtml(course.bannerClass)}">${escapeHtml(course.category)}</span>
            <h2 class="h4 fw-bold mb-2">About This Course</h2>
            <p class="detail-description">${escapeHtml(course.description)}</p>
            <h3 class="h6 fw-bold mb-2">Skills You Will Gain</h3>
            <div class="skills-list">
              ${course.skills.map((skill) => `<span class="skill-tag">${escapeHtml(skill)}</span>`).join("")}
            </div>
          </section>

          <section class="syllabus-box" data-reveal="fade-up" data-reveal-delay="100">
            <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
              <h2 class="h5 fw-bold mb-0">Course Syllabus</h2>
              <span class="small fw-semibold text-primary">${completed.length} of ${total} lessons completed (${pct}%)</span>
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
                      <label class="lesson-label ${checked ? "checked" : ""}">
                        <input
                          type="checkbox"
                          class="lesson-checkbox"
                          data-lesson-index="${idx}"
                          ${checked ? "checked" : ""}
                        />
                        <span class="lesson-custom-check">
                          ${
                            checked
                              ? `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"></polyline></svg>`
                              : ""
                          }
                        </span>
                        <span class="lesson-text ${checked ? "lesson-done" : ""}">${escapeHtml(lesson)}</span>
                        <span style="font-size:11.5px;font-weight:600;color:${checked ? "var(--brand-emerald)" : "var(--text-muted)"};">
                          ${checked ? "Completed" : "Self-paced"}
                        </span>
                      </label>
                    </li>
                  `;
                })
                .join("")}
            </ul>
          </section>
        </div>

        <aside class="col-12 col-lg-4">
          <div class="sticky-enroll-card" data-reveal="fade-left" data-reveal-delay="120">
            <div class="progress-ring-wrap">
              <div class="progress-ring-box">
                <svg class="progress-ring-svg" width="112" height="112" viewBox="0 0 112 112">
                  <defs>
                    <linearGradient id="senseRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stop-color="#2563eb" />
                      <stop offset="100%" stop-color="#06b6d4" />
                    </linearGradient>
                  </defs>
                  <circle class="progress-ring-bg" cx="56" cy="56" r="${radius}"></circle>
                  <circle
                    class="progress-ring-fg"
                    cx="56"
                    cy="56"
                    r="${radius}"
                    stroke-dasharray="${circumference.toFixed(2)}"
                    stroke-dashoffset="${offset.toFixed(2)}"
                  ></circle>
                </svg>
                <div class="progress-ring-text">
                  <span>${pct}%</span>
                </div>
              </div>
              <span style="font-size:13px;font-weight:600;color:var(--text-muted);">
                ${pct === 100 ? "All lessons completed!" : "Your course completion"}
              </span>
            </div>

            <button
              type="button"
              id="detail-enroll-btn"
              class="btn btn-lg w-100 mb-2 ${enrolled ? "btn-enrolled" : "btn-primary"}"
            >
              ${enrolled ? "&#10003; Enrolled (Click to Unenroll)" : "Enroll for Free"}
            </button>

            ${
              nextIdx !== -1
                ? `<button type="button" id="quick-complete-next-btn" class="btn btn-outline w-100">
                    Complete Next Lesson (#${nextIdx + 1})
                  </button>`
                : `<a href="my-learning.html" class="btn btn-outline w-100">View in My Learning</a>`
            }

            <ul class="sidebar-facts">
              <li><span>Provider</span><strong>${escapeHtml(course.provider)}</strong></li>
              <li><span>Level</span><strong>${escapeHtml(course.level)}</strong></li>
              <li><span>Duration</span><strong>${escapeHtml(course.duration)}</strong></li>
              <li><span>Rating</span><strong>&#9733; ${escapeHtml(course.rating)} / 5.0</strong></li>
              <li><span>Lessons</span><strong>${total} modules</strong></li>
            </ul>
          </div>
        </aside>
      </div>

      ${
        related.length > 0
          ? `
        <section class="related-section mt-5">
          <div class="mb-3" data-reveal="fade-up">
            <span class="section-tag">Keep Exploring</span>
            <h2 class="h4 fw-bold">More in ${escapeHtml(course.category)}</h2>
          </div>
          <div class="row g-4" id="related-course-grid">
            ${related.map((c, idx) => renderCourseCardHtml(c, idx, "col-12 col-md-6")).join("")}
          </div>
        </section>
      `
          : ""
      }
    `;

    const enrollBtn = document.getElementById("detail-enroll-btn");
    if (enrollBtn) {
      enrollBtn.addEventListener("click", () => {
        toggleEnroll(course.id);
        renderDetail();
      });
    }

    const nextBtn = document.getElementById("quick-complete-next-btn");
    if (nextBtn && nextIdx !== -1) {
      nextBtn.addEventListener("click", () => {
        toggleLessonDone(course.id, nextIdx);
        renderDetail();
      });
    }

    container.querySelectorAll("[data-lesson-index]").forEach((box) => {
      box.addEventListener("change", () => {
        toggleLessonDone(course.id, Number(box.dataset.lessonIndex));
        renderDetail();
      });
    });

    const relatedGrid = document.getElementById("related-course-grid");
    if (relatedGrid) {
      relatedGrid.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-enroll-id]");
        if (!btn) return;
        toggleEnroll(btn.dataset.enrollId);
        renderDetail();
      });
    }

    if (window.SenseMotion) window.SenseMotion.refreshMotion(container);
  }

  renderDetail();
}

// =========================================================================
// My Learning Dashboard (my-learning.html)
// =========================================================================
function initMyLearningPage() {
  setupNavbarSearch();
  const listEl = document.getElementById("my-learning-list");
  if (!listEl) return;

  let activeTab = "all";

  function renderMyLearning() {
    const enrolledIds = getEnrolledIds();
    const enrolledCourses = COURSES.filter((c) => enrolledIds.includes(c.id));

    let totalLessonsDone = 0;
    let completedCoursesCount = 0;
    let sumPct = 0;

    const enriched = enrolledCourses.map((course) => {
      const doneList = getCompletedLessons(course.id);
      const completed = doneList.length;
      const total = course.lessons.length;
      const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
      const nextLesson = course.lessons.find((_, idx) => !doneList.includes(idx));
      totalLessonsDone += completed;
      sumPct += pct;
      if (pct === 100) completedCoursesCount += 1;
      return { course, completed, total, pct, nextLesson };
    });

    const avgPct = enrolledCourses.length > 0 ? Math.round(sumPct / enrolledCourses.length) : 0;

    const filtered = enriched.filter((item) => {
      if (activeTab === "in-progress") return item.pct < 100;
      if (activeTab === "completed") return item.pct === 100;
      return true;
    });

    const recommended = COURSES.filter((c) => !enrolledIds.includes(c.id)).slice(0, 3);

    listEl.innerHTML = `
      <div class="row g-3 mb-4" data-reveal-stagger="70">
        <div class="col-12 col-sm-6 col-xl-3">
          <div class="stat-card" data-reveal="fade-up" data-tilt>
            <div class="stat-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
            </div>
            <div>
              <div class="stat-val" data-count-to="${enrolledCourses.length}">${enrolledCourses.length}</div>
              <div class="stat-lbl">Enrolled Courses</div>
            </div>
          </div>
        </div>
        <div class="col-12 col-sm-6 col-xl-3">
          <div class="stat-card" data-reveal="fade-up" data-tilt>
            <div class="stat-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>
            </div>
            <div>
              <div class="stat-val" data-count-to="${totalLessonsDone}">${totalLessonsDone}</div>
              <div class="stat-lbl">Lessons Completed</div>
            </div>
          </div>
        </div>
        <div class="col-12 col-sm-6 col-xl-3">
          <div class="stat-card" data-reveal="fade-up" data-tilt>
            <div class="stat-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
            </div>
            <div>
              <div class="stat-val" data-count-to="${avgPct}" data-count-suffix="%">${avgPct}%</div>
              <div class="stat-lbl">Average Progress</div>
            </div>
          </div>
        </div>
        <div class="col-12 col-sm-6 col-xl-3">
          <div class="stat-card" data-reveal="fade-up" data-tilt>
            <div class="stat-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
            </div>
            <div>
              <div class="stat-val" data-count-to="${completedCoursesCount}">${completedCoursesCount}</div>
              <div class="stat-lbl">Courses Finished</div>
            </div>
          </div>
        </div>
      </div>

      ${
        enrolledCourses.length > 0
          ? `
        <div class="d-flex flex-wrap gap-2 mb-4" data-reveal="fade-up">
          <button type="button" class="tab-btn ${activeTab === "all" ? "active" : ""}" data-learning-tab="all">All (${enriched.length})</button>
          <button type="button" class="tab-btn ${activeTab === "in-progress" ? "active" : ""}" data-learning-tab="in-progress">In Progress (${enriched.filter((i) => i.pct < 100).length})</button>
          <button type="button" class="tab-btn ${activeTab === "completed" ? "active" : ""}" data-learning-tab="completed">Completed (${completedCoursesCount})</button>
        </div>
      `
          : ""
      }

      ${
        enrolledCourses.length === 0
          ? `
        <div class="empty-state" data-reveal="zoom-in">
          <h3 class="h4 fw-bold">Your learning space is ready</h3>
          <p class="text-secondary mb-3">Enroll in any course from the catalog to track lessons, streaks, and progress here.</p>
          <a href="courses.html" class="btn btn-primary btn-lg">Browse All Courses</a>
        </div>
      `
          : filtered.length === 0
          ? `
        <div class="empty-state" data-reveal="zoom-in">
          <h3 class="h4 fw-bold">No courses in this tab</h3>
          <p class="text-secondary mb-3">Switch tabs above or explore more courses to keep growing your skills.</p>
          <button type="button" class="btn btn-outline" id="show-all-tab-btn">Show All Enrolled</button>
        </div>
      `
          : `
        <div class="d-flex flex-column gap-3" data-reveal-stagger="70">
          ${filtered
            .map(({ course, completed, total, pct, nextLesson }) => {
              return `
                <article class="learning-item d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3" data-reveal="fade-up" data-tilt>
                  <span class="learning-accent ${escapeHtml(course.bannerClass)}"></span>
                  <div class="flex-grow-1">
                    <div class="card-provider">${escapeHtml(course.provider)} &middot; ${escapeHtml(course.category)}</div>
                    <h3 class="h5 fw-bold mb-1">${escapeHtml(course.title)}</h3>
                    <p class="results-count mb-2">
                      ${completed} of ${total} lessons completed (${pct}%)
                      ${nextLesson ? ` &middot; Next: ${escapeHtml(nextLesson)}` : " &middot; Course Finished!"}
                    </p>
                    <div class="progress-track" style="margin-bottom: 0; height: 8px;">
                      <div class="progress-fill" style="width: ${pct}%;"></div>
                    </div>
                  </div>
                  <div class="d-flex gap-2 flex-shrink-0">
                    <a href="course.html?id=${encodeURIComponent(course.id)}" class="btn btn-primary">
                      ${pct === 100 ? "Review" : "Continue"}
                    </a>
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
      `
      }

      ${
        recommended.length > 0
          ? `
        <section class="mt-5">
          <div class="mb-3" data-reveal="fade-up">
            <span class="section-tag">Recommended Next</span>
            <h2 class="h4 fw-bold">Expand Your Skill Set</h2>
          </div>
          <div class="row g-4" id="my-learning-rec-grid">
            ${recommended.map((c, idx) => renderCourseCardHtml(c, idx, "col-12 col-md-6 col-xl-4")).join("")}
          </div>
        </section>
      `
          : ""
      }
    `;

    listEl.querySelectorAll("[data-learning-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.learningTab;
        renderMyLearning();
      });
    });

    const showAllBtn = document.getElementById("show-all-tab-btn");
    if (showAllBtn) {
      showAllBtn.addEventListener("click", () => {
        activeTab = "all";
        renderMyLearning();
      });
    }

    listEl.querySelectorAll("[data-unenroll-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleEnroll(btn.dataset.unenrollId);
        renderMyLearning();
      });
    });

    const recGrid = document.getElementById("my-learning-rec-grid");
    if (recGrid) {
      recGrid.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-enroll-id]");
        if (!btn) return;
        toggleEnroll(btn.dataset.enrollId);
        renderMyLearning();
      });
    }

    if (window.SenseMotion) window.SenseMotion.refreshMotion(listEl);
  }

  renderMyLearning();
}

// =========================================================================
// Learning Paths Page (paths.html)
// =========================================================================
function initPathsPage() {
  setupNavbarSearch();
  const listEl = document.getElementById("paths-list");
  if (!listEl) return;

  listEl.innerHTML = LEARNING_PATHS.map((path, pIdx) => {
    const pathCourses = path.courseIds
      .map((cid) => COURSES.find((c) => c.id === cid))
      .filter(Boolean);

    let totalLessons = 0;
    let doneLessons = 0;
    pathCourses.forEach((c) => {
      totalLessons += c.lessons.length;
      doneLessons += getCompletedLessons(c.id).length;
    });
    const pathPct = totalLessons > 0 ? Math.round((doneLessons / totalLessons) * 100) : 0;

    const stepsHtml = pathCourses
      .map((course, index) => {
        const enrolled = isEnrolled(course.id);
        const done = getCompletedLessons(course.id).length;
        const total = course.lessons.length;
        const completedCourse = total > 0 && done === total;

        return `
          <li class="path-step ${completedCourse ? "completed" : ""}">
            <span class="path-step-dot"></span>
            <div>
              <div class="path-step-title">Step ${index + 1}: ${escapeHtml(course.title)}</div>
              <div class="path-step-meta">${escapeHtml(course.provider)} &middot; ${escapeHtml(course.level)} &middot; ${done}/${total} lessons</div>
            </div>
            <a href="course.html?id=${encodeURIComponent(course.id)}" class="btn btn-sm ${enrolled ? "btn-enrolled" : "btn-outline"}">
              ${completedCourse ? "&#10003; Completed" : enrolled ? "Continue" : "Open Course"}
            </a>
          </li>
        `;
      })
      .join("");

    return `
      <div class="col-12 col-lg-6 col-xxl-4">
        <article class="path-card" data-tilt data-reveal="fade-up" data-reveal-delay="${pIdx * 90}">
          <div class="card-banner ${escapeHtml(path.bannerClass)}">
            <div class="card-banner-pattern"></div>
            <div class="card-banner-top">
              <span class="card-category-pill">${escapeHtml(path.tag)}</span>
              <span class="card-rating-pill">${pathCourses.length} Courses</span>
            </div>
          </div>
          <div class="path-body">
            <h2 class="h5 fw-bold mb-2">${escapeHtml(path.title)}</h2>
            <p class="small text-secondary mb-3">${escapeHtml(path.summary)}</p>
            <div class="mb-3">
              <div class="d-flex justify-content-between small fw-semibold text-muted mb-1">
                <span>Path Completion</span>
                <span class="text-primary">${pathPct}%</span>
              </div>
              <div class="progress-track" style="height:7px;margin-bottom:0;">
                <div class="progress-fill" style="width:${pathPct}%;"></div>
              </div>
            </div>
            <ul class="path-steps">${stepsHtml}</ul>
          </div>
        </article>
      </div>
    `;
  }).join("");

  if (window.SenseMotion) window.SenseMotion.refreshMotion(listEl);
}

document.addEventListener("DOMContentLoaded", () => {
  updateEnrolledBadge(false);
  setupSpaRouting();
  const page = document.body.dataset.page || "welcome";
  runPageInit(page, new URLSearchParams(window.location.search));
});
