# LearnSphere — Coursera-Inspired Educational Platform Design Spec

**Date:** 2026-12-09  
**Target Directory:** `E:\face prep\sense-learning-app-`  
**Tech Stack:** Pure Static HTML5, CSS3, and Vanilla JavaScript (ES5/ES6 compatible with `file://` and static HTTP hosting; zero build tools or external runtime dependencies)  
**Git Branch:** `feat/learnsphere-site`

---

## 1. Overview & Goals

LearnSphere is an interactive, Coursera-inspired multi-subject online learning platform built entirely with static HTML, CSS, and JavaScript. It delivers the complete learner journey—from discovering courses in a searchable catalog, inspecting detailed syllabi, enrolling, watching/reading interactive lessons, taking graded quizzes, saving personal notes, and earning verifiable completion certificates—with all user state persisted locally via `localStorage`.

---

## 2. File & Directory Architecture

```text
learnsphere/
├── index.html                  # Home & discovery landing page
├── catalog.html                # Full searchable & filterable course catalog
├── course.html                 # Course detail, syllabus, outcomes & reviews (?id=<courseId>)
├── learn.html                  # Interactive course player & quiz engine (?id=<courseId>&lesson=<lessonId>)
├── dashboard.html              # My Learning dashboard, saved courses & certificates
├── css/
│   ├── tokens.css              # Color palette, typography, spacing, shadows, radii
│   ├── base.css                # Reset, containers, navbar, footer, cards, buttons, modals, toasts
│   └── pages.css               # Page-specific layouts (home hero, catalog sidebar, player split-view, certificate)
├── js/
│   ├── data.js                 # Structured course catalog (COURSE_CATALOG global constant)
│   ├── store.js                # localStorage state management (AppStore global API)
│   ├── ui.js                   # Shared navbar, footer, auth modal, course card renderer, toast helpers
│   ├── home.js                 # Home page category tabs, featured carousel/grid, partner strip
│   ├── catalog.js              # Search, multi-facet filtering, sorting, URL query sync
│   ├── course.js               # Course hero, enroll/save actions, accordion syllabus, reviews
│   ├── learn.js                # Split-pane player, simulated video controls, notes, quiz grader
│   └── dashboard.js            # Progress tabs (In Progress, Completed, Saved), certificate modal & print
└── docs/
    └── superpowers/
        └── specs/
            └── 2026-12-09-learnsphere-design.md
```

**Why classic `<script defer>` tags instead of ES modules (`type="module"`):**  
Opening `index.html` directly from the Windows filesystem (`file://`) blocks ES module imports and `fetch()` calls due to browser CORS policies. Loading `data.js`, `store.js`, `ui.js`, and the page script in order guarantees 100% functionality both via `file://` and over any static HTTP server.

---

## 3. Visual System & Responsiveness

- **Color Palette (`css/tokens.css`):**
  - Primary Academic Blue: `#0056D2` (hover `#00419E`, soft tint `#EEF4FF`)
  - Surfaces: `#FFFFFF` (cards/navbar), `#F5F7FA` (page background), `#0F172A` (video stage & dark footer)
  - Text: `#1F2937` (primary ink), `#4B5563` (secondary), `#6B7280` (muted)
  - Borders: `#E5E7EB`
  - Semantic: `#0D9488` (success/completion), `#D97706` (star ratings), `#DC2626` (error/incorrect quiz)
- **Typography:** `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` with clear display/heading/body scale.
- **Responsive Breakpoints:**
  - Desktop (`>= 1024px`): 3–4 column grids, persistent catalog filter sidebar, split-pane course player (`320px` module sidebar + main content stage).
  - Tablet (`768px–1023px`): 2-column grids, collapsible filter/lesson drawers.
  - Mobile (`< 768px`): Single-column stacked layout, hamburger navigation drawer, slide-over filters & syllabus drawer.

---

## 4. Page Specifications

### 4.1 `index.html` (Home & Discovery)
- **Sticky Navbar (`ui.js`):** Brand logo (`LearnSphere`), Explore dropdown/link, live search input (submitting redirects to `catalog.html?q=...`), `My Learning` link with enrolled badge count, and `Sign In` / User Avatar pill.
- **Hero Section:** Headline, value proposition, dual CTA (`Explore Courses` -> `catalog.html`, `My Learning` -> `dashboard.html`), and a clean Coursera-inspired SVG illustration/feature card cluster.
- **Partner Strip:** Academic/industry partner badges (e.g., *Stanford OpenLab*, *DeepMind Academy*, *CloudScale Institute*, *MITx Studio*, *DesignCraft Guild*).
- **Category Filter Pills & Featured Grid:** Interactive category tabs (`All`, `Data Science`, `AI & Machine Learning`, `Web Development`, `Business`, `UX Design`) filtering featured course cards live on the homepage.
- **Learning Outcomes Section & Footer:** Platform stats, learner testimonials, and structured footer links.

### 4.2 `catalog.html` (Course Catalog)
- **Search & Query Sync:** Reads initial `?q=` and `?category=` URL parameters.
- **Filter Sidebar:** Checkboxes/radios for **Category**, **Level** (`Beginner`, `Intermediate`, `Advanced`), **Duration** (`Under 10 hrs`, `10–25 hrs`, `25+ hrs`), and **Minimum Rating** (`4.5+`, `4.0+`).
- **Sorting & Status Bar:** Sort by `Most Popular`, `Highest Rated`, `Shortest Duration`, or `Newest`. Displays active filter chips with one-click removal and a `Clear All` reset button.
- **Empty State:** Friendly zero-results message with a `Reset Filters` action.

### 4.3 `course.html` (Course Detail & Syllabus)
- **URL Resolution:** Reads `?id=<courseId>`. Displays a clean "Course Not Found" card with a link back to `catalog.html` if missing or invalid.
- **Course Hero:** Breadcrumb, partner badge, title, subtitle, star rating + review count, enrolled count, instructor avatar & bio, and primary action box (`Enroll for Free` or `Continue Learning` if already enrolled, plus `Save to Wishlist` toggle).
- **Content Sections:**
  - *What you'll learn* (4–6 concrete outcomes with checkmarks)
  - *Skills you'll gain* (pill tags)
  - *Syllabus Accordion* (expandable modules listing every lesson with type icon—Video, Reading, or Quiz—and duration; clicking an enrolled lesson jumps directly to `learn.html?id=...&lesson=...`)
  - *Learner Reviews* (rating breakdown bar + individual learner reviews)

### 4.4 `learn.html` (Interactive Course Player)
- **Enrollment Gate:** If the learner opens `learn.html?id=<courseId>` without enrolling first, displays an inline prompt card with a one-click `Enroll & Start Lesson` button.
- **Split-Pane Layout:**
  - **Left Sidebar:** Course title, overall progress bar (`X of Y lessons completed`), collapsible module list with lesson type icons, active highlight, and completion checkmarks.
  - **Main Stage:**
    - **Video Lesson:** Interactive simulated player stage (play/pause toggle, animated timeline scrubber, elapsed/total timer, `1x / 1.25x / 1.5x / 2x` speed selector, visual slide/code preview canvas) plus tabbed panels below for **Overview**, **Transcript**, and **Personal Notes** (auto-saved per lesson to `localStorage`).
    - **Reading Lesson:** Rich formatted article content with key takeaways and code/concept callouts.
    - **Quiz Lesson:** Interactive multiple-choice quiz (3–4 questions per quiz), option selection, `Submit Quiz` grader showing score percentage, pass/fail status (`>= 70%` passes and auto-marks the lesson complete), per-question explanations, and `Retake Quiz`.
  - **Footer Controls:** `Mark as Complete / Completed` toggle button and `Previous` / `Next Lesson` navigation. Reaching 100% triggers a celebration banner with a `View Certificate` CTA.

### 4.5 `dashboard.html` (My Learning & Certificates)
- **Learner Summary Header:** Displays learner name (editable via profile/auth modal), count of enrolled courses, completed courses, and saved bookmarks.
- **Tabs:**
  - **In Progress:** Cards with progress bars, last accessed lesson link (`Resume`), and unenroll option (with confirmation).
  - **Completed:** Completed course cards with `Review Course` and `View Certificate` buttons.
  - **Saved Courses:** Bookmarked courses with quick `Enroll` or `Remove` actions.
- **Certificate Modal:** Printable, styled academic certificate displaying learner name, course title, partner organization, completion date, and unique certificate ID (`LS-XXXX-XXXX`), with a `Print / Save as PDF` button (`window.print()` with `@media print` styling).

---

## 5. Data Model & State Persistence

### 5.1 `COURSE_CATALOG` (`js/data.js`)
Contains **9 complete courses** across 5 categories (`Data Science`, `AI & Machine Learning`, `Web Development`, `Business`, `UX Design`), each containing **3 modules** and **3–4 lessons per module** (including at least one reading and one graded quiz per course) so every course can be meaningfully completed end-to-end.

### 5.2 `AppStore` (`js/store.js`)
Persisted under `localStorage` key `learnsphere_state_v1`:
```json
{
  "user": {
    "name": "Guest Learner",
    "email": "",
    "role": "Learner",
    "signedIn": false
  },
  "enrollments": {
    "python-data-science": {
      "enrolledAt": "2026-12-09T10:00:00.000Z",
      "completedLessons": ["m1-l1", "m1-l2"],
      "quizScores": { "m1-l3": 100 },
      "lessonNotes": { "m1-l1": "Key pandas dataframe methods" },
      "lastLessonId": "m1-l2",
      "certificateId": null,
      "completedAt": null
    }
  },
  "savedCourseIds": ["ui-ux-foundations"]
}
```
All `localStorage` reads and writes are wrapped in `try/catch` with clean fallback to default in-memory state if storage is unavailable or corrupted.

---

## 6. Verification Plan

1. **Automated / Browser End-to-End Verification:** Serve the site locally (or open via headless browser) and verify across desktop and mobile viewports:
   - All 5 pages (`index.html`, `catalog.html`, `course.html`, `learn.html`, `dashboard.html`) render cleanly with zero console errors or uncaught exceptions.
   - Catalog search, category/level/duration/rating filters, and sorting update results accurately.
   - Mock Sign In updates navbar and certificate recipient name across pages.
   - Enrolling, saving/bookmarking, playing/completing lessons, saving lesson notes, passing a quiz, and earning a certificate persist across full page reloads.
   - Edge cases: invalid `?id=` shows a clean not-found UI; zero search results show a reset button; unenrolled `learn.html` access prompts cleanly.
