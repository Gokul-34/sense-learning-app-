# LearnSphere Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build LearnSphere, a complete Coursera-inspired multi-page educational website using pure static HTML5, CSS3, and Vanilla JavaScript with persistent `localStorage` state.

**Architecture:** Five classic static HTML pages (`index.html`, `catalog.html`, `course.html`, `learn.html`, `dashboard.html`) sharing modular CSS (`tokens.css`, `base.css`, `pages.css`) and ordered `<script defer>` JavaScript modules (`data.js`, `store.js`, `ui.js`, plus one page controller per page). Classic deferred scripts ensure 100% compatibility both when opened via `file://` and when served over HTTP without CORS errors or build tooling.

**Tech Stack:** HTML5, CSS3 (Custom Properties, Grid, Flexbox, `@media print`), Vanilla JavaScript, `localStorage`, Node.js v24 built-in test runner (`node --test`) for unit/integration verification.

## Global Constraints

- Pure static HTML, CSS, and Vanilla JS only — zero frameworks, zero bundlers, zero external runtime JS/CSS dependencies.
- Must work identically via `file://` and static HTTP servers (no `<script type="module">` and no `fetch()` for local data).
- All user state persists in `localStorage` under key `learnsphere_state_v1` wrapped in `try/catch` fallbacks.
- All dynamic strings inserted into DOM HTML must be escaped with `LearnUI.escapeHtml` to prevent XSS.
- Quiz passing threshold is `>= 70%`; passing auto-marks the lesson complete.
- Completing 100% of lessons in a course issues a unique certificate ID formatted `LS-XXXX-XXXX`.
- All files live in `E:\face prep\sense-learning-app-` on Git branch `feat/learnsphere-site`.

---

## File Structure Map

| File | Responsibility |
|------|---------------|
| `js/data.js` | `COURSE_CATALOG` (9 courses across 5 categories, 3 modules each) and read-only catalog query helpers |
| `js/store.js` | `AppStore` `localStorage` wrapper for auth/profile, enrollments, lesson completion, notes, quizzes, bookmarks, certificates |
| `css/tokens.css` | Design tokens (Coursera-inspired `#0056D2` palette, typography scale, spacing, radii, shadows) |
| `css/base.css` | Reset, layout containers, navbar, mobile drawer, footer, buttons, course cards, modals, toasts |
| `css/pages.css` | Page-specific styles: Home hero & partner strip, Catalog filter sidebar, Course syllabus accordion, Split-pane player & quiz, Dashboard & Certificate print layout |
| `js/ui.js` | `LearnUI` shared renderer (navbar, footer, SVG course artwork, course card HTML, auth modal, toast notifications, `escapeHtml`) |
| `index.html` + `js/home.js` | Home & discovery landing page with live category filter tabs |
| `catalog.html` + `js/catalog.js` | Searchable, multi-facet filterable & sortable course catalog synced with URL query params |
| `course.html` + `js/course.js` | Course detail, outcomes, skills, expandable syllabus accordion, reviews, enroll/save actions |
| `learn.html` + `js/learn.js` | Interactive split-pane course player (simulated video + transcript + notes, reading, graded quizzes, completion bar) |
| `dashboard.html` + `js/dashboard.js` | My Learning tabs (In Progress, Completed, Saved), unenroll flow, printable certificate modal |
| `tests/*.test.js` | Node.js `node --test` suite testing data integrity, store persistence, UI helpers, and page controllers |

---

### Task 1: Course Catalog Data & Query Helpers (`js/data.js`)

**Files:**
- Create: `js/data.js`
- Test: `tests/data.test.js`

**Interfaces:**
- Consumes: None
- Produces:
  - `window.COURSE_CATALOG`: Array of 9 course objects (`id`, `title`, `subtitle`, `category`, `level`, `durationHours`, `rating`, `reviewCount`, `enrolledCount`, `isNew`, `partner: { name, color }`, `instructor: { name, role, bio, initials }`, `thumbnailTheme: { gradient, icon, label }`, `skills: string[]`, `outcomes: string[]`, `reviews: Array<{ author, rating, date, text }>`, `modules: Array<{ id, title, lessons: Array<Lesson> }>`)
  - `window.CatalogData`: `{ getAllCourses(), getCategories(), getCourseById(id), getAllLessons(course), getTotalLessonCount(course), getLessonById(course, lessonId) }`

- [ ] **Step 1: Write the failing test (`tests/data.test.js`)**

```javascript
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadDataModule() {
  const code = fs.readFileSync(path.join(__dirname, '..', 'js', 'data.js'), 'utf8');
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  return sandbox.window;
}

test('COURSE_CATALOG contains 9 valid courses across 5 categories', () => {
  const win = loadDataModule();
  assert.ok(Array.isArray(win.COURSE_CATALOG));
  assert.equal(win.COURSE_CATALOG.length, 9);

  const categories = new Set(win.COURSE_CATALOG.map((c) => c.category));
  assert.deepEqual(
    [...categories].sort(),
    ['AI & Machine Learning', 'Business', 'Data Science', 'UX Design', 'Web Development']
  );

  const ids = new Set();
  for (const course of win.COURSE_CATALOG) {
    assert.ok(!ids.has(course.id), `Duplicate course id: ${course.id}`);
    ids.add(course.id);
    assert.equal(course.modules.length, 3, `${course.id} must have 3 modules`);
    const lessons = win.CatalogData.getAllLessons(course);
    assert.ok(lessons.length >= 9, `${course.id} must have at least 9 lessons`);
    assert.ok(lessons.some((l) => l.type === 'quiz'), `${course.id} must include a quiz`);
    assert.ok(lessons.some((l) => l.type === 'reading'), `${course.id} must include a reading`);
    for (const lesson of lessons) {
      if (lesson.type === 'quiz') {
        assert.ok(Array.isArray(lesson.questions) && lesson.questions.length >= 3);
        for (const q of lesson.questions) {
          assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
        }
      }
    }
  }
});

test('CatalogData helpers resolve courses and lessons accurately', () => {
  const win = loadDataModule();
  const first = win.COURSE_CATALOG[0];
  assert.equal(win.CatalogData.getCourseById(first.id).title, first.title);
  assert.equal(win.CatalogData.getCourseById('does-not-exist'), null);

  const lessons = win.CatalogData.getAllLessons(first);
  assert.equal(win.CatalogData.getTotalLessonCount(first), lessons.length);
  const found = win.CatalogData.getLessonById(first, lessons[1].id);
  assert.equal(found.lesson.id, lessons[1].id);
  assert.equal(found.module.id, first.modules[0].id);
  assert.equal(win.CatalogData.getLessonById(first, 'missing'), null);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/data.test.js`
Expected: FAIL with `ENOENT: no such file or directory, open '.../js/data.js'`

- [ ] **Step 3: Implement `js/data.js`**

Write `js/data.js` defining `window.COURSE_CATALOG` with 9 complete courses (`python-data-science`, `sql-analytics-mastery`, `applied-machine-learning`, `generative-ai-engineering`, `modern-fullstack-web`, `javascript-algorithms`, `product-strategy-growth`, `financial-modeling-foundations`, `ui-ux-design-systems`), each with 3 modules of 3 lessons (video + reading + quiz per course, 9 lessons each) and `window.CatalogData` helper methods. Ensure every quiz has 3 questions with `prompt`, `options`, `correctIndex`, and `explanation`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/data.test.js`
Expected: PASS (2 tests passing)

- [ ] **Step 5: Commit**

```bash
git add js/data.js tests/data.test.js
git commit -m "feat: add structured course catalog data and query helpers"
```

---

### Task 2: Persistent State Store (`js/store.js`)

**Files:**
- Create: `js/store.js`
- Test: `tests/store.test.js`

**Interfaces:**
- Consumes: `window.CatalogData` (optional fallback if loaded; `getCourseProgress(courseId, totalLessons)` takes `totalLessons` explicitly so store remains decoupled)
- Produces: `window.AppStore`:
  - `getState()` -> `{ user, enrollments, savedCourseIds }`
  - `signIn(name, email, role)` -> updated `user`
  - `signOut()` -> default guest `user`
  - `enrollCourse(courseId, firstLessonId)` -> enrollment record
  - `unenrollCourse(courseId)` -> boolean
  - `isEnrolled(courseId)` -> boolean
  - `getEnrollment(courseId)` -> enrollment object or `null`
  - `toggleSaveCourse(courseId)` -> boolean (new saved state)
  - `isSaved(courseId)` -> boolean
  - `setLessonComplete(courseId, lessonId, completed, totalLessons)` -> `{ completedLessons, percent, certificateId }`
  - `toggleLessonComplete(courseId, lessonId, totalLessons)` -> `{ completed, percent, certificateId }`
  - `saveQuizScore(courseId, lessonId, scorePercent, totalLessons)` -> `{ scorePercent, passed, certificateId }`
  - `saveLessonNote(courseId, lessonId, noteText)` -> void
  - `setLastLesson(courseId, lessonId)` -> void
  - `getCourseProgress(courseId, totalLessons)` -> `{ completedCount, totalLessons, percent, isCompleted, certificateId }`
  - `resetAll()` -> void

- [ ] **Step 1: Write the failing test (`tests/store.test.js`)**

```javascript
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function createStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  };
}

function loadStore(initialStorage = {}) {
  const code = fs.readFileSync(path.join(__dirname, '..', 'js', 'store.js'), 'utf8');
  const storage = createStorage(initialStorage);
  const sandbox = { window: {}, localStorage: storage, Date, Math, JSON };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  return { store: sandbox.window.AppStore, storage };
}

test('AppStore recovers gracefully from corrupted localStorage', () => {
  const { store } = loadStore({ learnsphere_state_v1: '{not-valid-json' });
  const state = store.getState();
  assert.equal(state.user.name, 'Guest Learner');
  assert.equal(state.user.signedIn, false);
  assert.deepEqual(state.savedCourseIds, []);
});

test('AppStore handles auth, enrollment, lesson completion, quizzes, notes, and certificate issuance', () => {
  const { store, storage } = loadStore();

  const user = store.signIn('Aarav Patel', 'aarav@example.com', 'Data Analyst');
  assert.equal(user.signedIn, true);
  assert.equal(user.name, 'Aarav Patel');

  assert.equal(store.toggleSaveCourse('python-data-science'), true);
  assert.equal(store.isSaved('python-data-science'), true);
  assert.equal(store.toggleSaveCourse('python-data-science'), false);

  store.enrollCourse('python-data-science', 'l1');
  assert.equal(store.isEnrolled('python-data-science'), true);

  store.saveLessonNote('python-data-science', 'l1', 'Remember vectorization');
  assert.equal(store.getEnrollment('python-data-science').lessonNotes.l1, 'Remember vectorization');

  let prog = store.setLessonComplete('python-data-science', 'l1', true, 2);
  assert.equal(prog.percent, 50);
  assert.equal(prog.certificateId, null);

  const quizRes = store.saveQuizScore('python-data-science', 'l2', 100, 2);
  assert.equal(quizRes.passed, true);
  assert.match(quizRes.certificateId, /^LS-[A-Z0-9]{4}-[A-Z0-9]{4}$/);

  const finalProg = store.getCourseProgress('python-data-science', 2);
  assert.equal(finalProg.percent, 100);
  assert.equal(finalProg.isCompleted, true);

  const persisted = JSON.parse(storage.getItem('learnsphere_state_v1'));
  assert.equal(persisted.user.name, 'Aarav Patel');
  assert.equal(persisted.enrollments['python-data-science'].completedLessons.length, 2);

  store.unenrollCourse('python-data-science');
  assert.equal(store.isEnrolled('python-data-science'), false);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/store.test.js`
Expected: FAIL with `ENOENT: no such file or directory, open '.../js/store.js'`

- [ ] **Step 3: Write `js/store.js`**

Implement `window.AppStore` with safe `readState()` / `writeState()` `try/catch` wrappers, deterministic `generateCertificateId()`, quiz auto-completion at `>= 70`, and clean `unenrollCourse` / `signOut` state updates.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/store.test.js`
Expected: PASS (2 tests passing)

- [ ] **Step 5: Commit**

```bash
git add js/store.js tests/store.test.js
git commit -m "feat: add localStorage persistence store for learner progress and auth"
```

---

### Task 3: Design Tokens & Stylesheet System (`css/tokens.css`, `css/base.css`, `css/pages.css`)

**Files:**
- Create: `css/tokens.css`
- Create: `css/base.css`
- Create: `css/pages.css`
- Test: `tests/css.test.js`

**Interfaces:**
- Consumes: None
- Produces: Complete styling classes used by Tasks 4–9 (`.navbar`, `.nav-search`, `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.course-card`, `.badge`, `.modal-backdrop`, `.toast-container`, `.hero`, `.partner-strip`, `.catalog-layout`, `.filter-sidebar`, `.course-hero`, `.syllabus-accordion`, `.player-shell`, `.player-sidebar`, `.video-stage`, `.quiz-card`, `.dashboard-tabs`, `.certificate-sheet`, `@media print`)

- [ ] **Step 1: Write the failing test (`tests/css.test.js`)**

```javascript
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const cssFiles = ['tokens.css', 'base.css', 'pages.css'];

test('CSS files exist, contain core Coursera-inspired tokens, and have balanced braces', () => {
  for (const file of cssFiles) {
    const fullPath = path.join(__dirname, '..', 'css', file);
    const content = fs.readFileSync(fullPath, 'utf8');
    const open = (content.match(/\{/g) || []).length;
    const close = (content.match(/\}/g) || []).length;
    assert.equal(open, close, `${file} has unbalanced braces`);
  }

  const tokens = fs.readFileSync(path.join(__dirname, '..', 'css', 'tokens.css'), 'utf8');
  assert.match(tokens, /--color-primary:\s*#0056D2/i);
  assert.match(tokens, /--color-bg:\s*#F5F7FA/i);

  const pages = fs.readFileSync(path.join(__dirname, '..', 'css', 'pages.css'), 'utf8');
  assert.match(pages, /@media print/);
  assert.match(pages, /\.player-shell/);
  assert.match(pages, /\.certificate-sheet/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/css.test.js`
Expected: FAIL with `ENOENT` for `css/tokens.css`

- [ ] **Step 3: Write `css/tokens.css`, `css/base.css`, and `css/pages.css`**

Implement clean, responsive Coursera-style stylesheets with crisp white cards, `#0056D2` academic blue primary actions, smooth hover states, accessible focus outlines, mobile drawers, split-pane player styling, and `@media print` rules that isolate `.certificate-sheet` when printing.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/css.test.js`
Expected: PASS (1 test passing)

- [ ] **Step 5: Commit**

```bash
git add css/tokens.css css/base.css css/pages.css tests/css.test.js
git commit -m "feat: add design tokens, base styles, and page stylesheets"
```

---

### Task 4: Shared UI Components & Auth Modal (`js/ui.js`)

**Files:**
- Create: `js/ui.js`
- Test: `tests/ui.test.js`

**Interfaces:**
- Consumes: `window.AppStore`
- Produces: `window.LearnUI`:
  - `escapeHtml(str)` -> escaped string
  - `formatCount(n)` -> formatted string (e.g. `"142.5k"`)
  - `renderArtworkSvg(theme)` -> inline SVG string
  - `renderCourseCard(course, options)` -> HTML string (includes partner badge, title, rating, level, duration, enrolled/completed/saved indicators, and link to `course.html?id=...`)
  - `initChrome(activePage)` -> mounts navbar (`#site-navbar`), footer (`#site-footer`), auth modal, and binds search + sign-in/out + mobile drawer
  - `openAuthModal()` / `closeAuthModal()`
  - `showToast(message, type)`

- [ ] **Step 1: Write the failing test (`tests/ui.test.js`)**

```javascript
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadUIWithStore() {
  const dataCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'data.js'), 'utf8');
  const storeCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'store.js'), 'utf8');
  const uiCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'ui.js'), 'utf8');

  const map = new Map();
  const sandbox = {
    window: { location: { href: 'index.html', search: '' } },
    document: { getElementById: () => null, addEventListener: () => {} },
    localStorage: {
      getItem: (k) => (map.has(k) ? map.get(k) : null),
      setItem: (k, v) => map.set(k, String(v)),
      removeItem: (k) => map.delete(k),
    },
    Date,
    Math,
    JSON,
    encodeURIComponent,
  };
  vm.createContext(sandbox);
  vm.runInContext(dataCode, sandbox);
  vm.runInContext(storeCode, sandbox);
  vm.runInContext(uiCode, sandbox);
  return sandbox.window;
}

test('LearnUI escapes HTML and formats counts cleanly', () => {
  const win = loadUIWithStore();
  assert.equal(win.LearnUI.escapeHtml('<script>"x"&\'y\'</script>'), '&lt;script&gt;&quot;x&quot;&amp;&#39;y&#39;&lt;/script&gt;');
  assert.equal(win.LearnUI.formatCount(142500), '142.5k');
  assert.equal(win.LearnUI.formatCount(850), '850');
});

test('LearnUI.renderCourseCard reflects enrollment and bookmark state', () => {
  const win = loadUIWithStore();
  const course = win.COURSE_CATALOG[0];
  win.AppStore.enrollCourse(course.id, course.modules[0].lessons[0].id);
  win.AppStore.toggleSaveCourse(course.id);

  const html = win.LearnUI.renderCourseCard(course);
  assert.match(html, new RegExp(`course\\.html\\?id=${course.id}`));
  assert.match(html, /Enrolled/);
  assert.match(html, /aria-pressed="true"/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/ui.test.js`
Expected: FAIL with `ENOENT: no such file or directory, open '.../js/ui.js'`

- [ ] **Step 3: Write `js/ui.js`**

Implement `window.LearnUI` with navbar/footer injection, live search redirect (`catalog.html?q=...`), delegated bookmark toggle buttons on course cards, Sign In / Sign Up modal backed by `AppStore.signIn`, mobile drawer toggle, and toast notifications.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/ui.test.js`
Expected: PASS (2 tests passing)

- [ ] **Step 5: Commit**

```bash
git add js/ui.js tests/ui.test.js
git commit -m "feat: add shared UI chrome, course cards, auth modal, and toast helpers"
```

---

### Task 5: Home Page (`index.html`, `js/home.js`)

**Files:**
- Create: `index.html`
- Create: `js/home.js`
- Test: `tests/pages-home.test.js`

**Interfaces:**
- Consumes: `window.COURSE_CATALOG`, `window.CatalogData`, `window.AppStore`, `window.LearnUI`
- Produces: `window.HomePage`: `{ filterCoursesByCategory(courses, category), init() }`

- [ ] **Step 1: Write the failing test (`tests/pages-home.test.js`)**

```javascript
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

test('index.html references required stylesheets and deferred scripts in order', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.match(html, /css\/tokens\.css/);
  assert.match(html, /css\/base\.css/);
  assert.match(html, /css\/pages\.css/);
  assert.match(html, /js\/data\.js/);
  assert.match(html, /js\/store\.js/);
  assert.match(html, /js\/ui\.js/);
  assert.match(html, /js\/home\.js/);
});

test('HomePage.filterCoursesByCategory filters by All and specific categories', () => {
  const dataCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'data.js'), 'utf8');
  const homeCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'home.js'), 'utf8');
  const sandbox = {
    window: {},
    document: { addEventListener: () => {} },
  };
  vm.createContext(sandbox);
  vm.runInContext(dataCode, sandbox);
  vm.runInContext(homeCode, sandbox);

  const all = sandbox.window.HomePage.filterCoursesByCategory(sandbox.window.COURSE_CATALOG, 'All');
  assert.equal(all.length, 6);
  const ds = sandbox.window.HomePage.filterCoursesByCategory(sandbox.window.COURSE_CATALOG, 'Data Science');
  assert.ok(ds.length >= 1);
  assert.ok(ds.every((c) => c.category === 'Data Science'));
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/pages-home.test.js`
Expected: FAIL with `ENOENT` for `index.html` / `js/home.js`

- [ ] **Step 3: Write `index.html` and `js/home.js`**

Build `index.html` with `#site-navbar`, Coursera-inspired hero with SVG artwork cluster and goal CTAs, partner strip, category pills + featured course grid (`#home-category-tabs`, `#home-course-grid`), learner outcomes section, and `#site-footer`. Implement `js/home.js` exporting `window.HomePage`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/pages-home.test.js`
Expected: PASS (2 tests passing)

- [ ] **Step 5: Commit**

```bash
git add index.html js/home.js tests/pages-home.test.js
git commit -m "feat: add Coursera-inspired Home landing page with category tabs"
```

---

### Task 6: Course Catalog Page (`catalog.html`, `js/catalog.js`)

**Files:**
- Create: `catalog.html`
- Create: `js/catalog.js`
- Test: `tests/pages-catalog.test.js`

**Interfaces:**
- Consumes: `window.COURSE_CATALOG`, `window.AppStore`, `window.LearnUI`
- Produces: `window.CatalogPage`: `{ applyFilters(courses, filters), sortCourses(courses, sortBy), init() }`

- [ ] **Step 1: Write the failing test (`tests/pages-catalog.test.js`)**

```javascript
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadCatalog() {
  const dataCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'data.js'), 'utf8');
  const catCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'catalog.js'), 'utf8');
  const sandbox = {
    window: { location: { search: '' } },
    document: { addEventListener: () => {} },
    URLSearchParams,
  };
  vm.createContext(sandbox);
  vm.runInContext(dataCode, sandbox);
  vm.runInContext(catCode, sandbox);
  return sandbox.window;
}

test('CatalogPage filters by query, category, level, duration, rating, and sorts accurately', () => {
  const win = loadCatalog();
  const res = win.CatalogPage.applyFilters(win.COURSE_CATALOG, {
    query: 'python',
    categories: ['Data Science'],
    levels: ['Beginner'],
    duration: 'all',
    minRating: 4.5,
  });
  assert.ok(res.length >= 1);
  assert.ok(res.every((c) => c.category === 'Data Science' && c.level === 'Beginner'));

  const empty = win.CatalogPage.applyFilters(win.COURSE_CATALOG, {
    query: 'zzzzzz-no-match',
    categories: [],
    levels: [],
    duration: 'all',
    minRating: 0,
  });
  assert.equal(empty.length, 0);

  const sortedByRating = win.CatalogPage.sortCourses(win.COURSE_CATALOG, 'rating');
  for (let i = 1; i < sortedByRating.length; i++) {
    assert.ok(sortedByRating[i - 1].rating >= sortedByRating[i].rating);
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/pages-catalog.test.js`
Expected: FAIL with `ENOENT` for `js/catalog.js`

- [ ] **Step 3: Write `catalog.html` and `js/catalog.js`**

Build `catalog.html` with search bar, collapsible filter sidebar (Category, Level, Duration, Minimum Rating), active filter chips bar, sort selector, course grid, and empty-state reset card. Implement `js/catalog.js` syncing initial `?q=` and `?category=` params and exporting `window.CatalogPage`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/pages-catalog.test.js`
Expected: PASS (1 test passing)

- [ ] **Step 5: Commit**

```bash
git add catalog.html js/catalog.js tests/pages-catalog.test.js
git commit -m "feat: add searchable and multi-facet filterable course catalog page"
```

---

### Task 7: Course Detail & Syllabus Page (`course.html`, `js/course.js`)

**Files:**
- Create: `course.html`
- Create: `js/course.js`
- Test: `tests/pages-course.test.js`

**Interfaces:**
- Consumes: `window.CatalogData`, `window.AppStore`, `window.LearnUI`
- Produces: `window.CoursePage`: `{ getCourseIdFromSearch(search), buildSyllabusHtml(course, enrollment), init() }`

- [ ] **Step 1: Write the failing test (`tests/pages-course.test.js`)**

```javascript
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadCoursePage() {
  const dataCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'data.js'), 'utf8');
  const storeCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'store.js'), 'utf8');
  const uiCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'ui.js'), 'utf8');
  const courseCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'course.js'), 'utf8');

  const map = new Map();
  const sandbox = {
    window: { location: { search: '?id=python-data-science' } },
    document: { addEventListener: () => {}, getElementById: () => null },
    localStorage: {
      getItem: (k) => (map.has(k) ? map.get(k) : null),
      setItem: (k, v) => map.set(k, String(v)),
      removeItem: (k) => map.delete(k),
    },
    URLSearchParams,
    Date,
    Math,
    JSON,
    encodeURIComponent,
  };
  vm.createContext(sandbox);
  vm.runInContext(dataCode, sandbox);
  vm.runInContext(storeCode, sandbox);
  vm.runInContext(uiCode, sandbox);
  vm.runInContext(courseCode, sandbox);
  return sandbox.window;
}

test('CoursePage parses query id and builds expandable syllabus HTML with deep links', () => {
  const win = loadCoursePage();
  assert.equal(win.CoursePage.getCourseIdFromSearch('?id=python-data-science'), 'python-data-science');
  assert.equal(win.CoursePage.getCourseIdFromSearch(''), null);

  const course = win.CatalogData.getCourseById('python-data-science');
  const firstLesson = course.modules[0].lessons[0];
  const html = win.CoursePage.buildSyllabusHtml(course, { completedLessons: [firstLesson.id] });
  assert.match(html, new RegExp(course.modules[0].title));
  assert.match(html, new RegExp(`learn\\.html\\?id=${course.id}&lesson=${firstLesson.id}`));
  assert.match(html, /Completed/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/pages-course.test.js`
Expected: FAIL with `ENOENT` for `js/course.js`

- [ ] **Step 3: Write `course.html` and `js/course.js`**

Build `course.html` with `#course-root` container and `js/course.js` rendering either a friendly Course Not Found state or the full course hero (breadcrumb, partner badge, rating/reviews, enroll/continue CTA, save bookmark button), outcomes grid, skills pills, interactive expandable syllabus accordion, and learner reviews.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/pages-course.test.js`
Expected: PASS (1 test passing)

- [ ] **Step 5: Commit**

```bash
git add course.html js/course.js tests/pages-course.test.js
git commit -m "feat: add course detail, syllabus accordion, and enrollment actions"
```

---

### Task 8: Interactive Course Player & Quiz Engine (`learn.html`, `js/learn.js`)

**Files:**
- Create: `learn.html`
- Create: `js/learn.js`
- Test: `tests/pages-learn.test.js`

**Interfaces:**
- Consumes: `window.CatalogData`, `window.AppStore`, `window.LearnUI`
- Produces: `window.LearnPage`: `{ gradeQuiz(questions, selectedIndices), getAdjacentLessons(course, lessonId), init() }`

- [ ] **Step 1: Write the failing test (`tests/pages-learn.test.js`)**

```javascript
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadLearnPage() {
  const dataCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'data.js'), 'utf8');
  const learnCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'learn.js'), 'utf8');
  const sandbox = {
    window: { location: { search: '' } },
    document: { addEventListener: () => {} },
    URLSearchParams,
    Math,
  };
  vm.createContext(sandbox);
  vm.runInContext(dataCode, sandbox);
  vm.runInContext(learnCode, sandbox);
  return sandbox.window;
}

test('LearnPage.gradeQuiz computes exact percentages and pass status at >= 70%', () => {
  const win = loadLearnPage();
  const course = win.COURSE_CATALOG[0];
  const quizLesson = win.CatalogData.getAllLessons(course).find((l) => l.type === 'quiz');

  const perfect = win.LearnPage.gradeQuiz(
    quizLesson.questions,
    quizLesson.questions.map((q) => q.correctIndex)
  );
  assert.equal(perfect.scorePercent, 100);
  assert.equal(perfect.passed, true);

  const fail = win.LearnPage.gradeQuiz(
    quizLesson.questions,
    quizLesson.questions.map((q) => (q.correctIndex + 1) % q.options.length)
  );
  assert.equal(fail.scorePercent, 0);
  assert.equal(fail.passed, false);
});

test('LearnPage.getAdjacentLessons resolves previous and next lessons across modules', () => {
  const win = loadLearnPage();
  const course = win.COURSE_CATALOG[0];
  const all = win.CatalogData.getAllLessons(course);

  const firstAdj = win.LearnPage.getAdjacentLessons(course, all[0].id);
  assert.equal(firstAdj.prev, null);
  assert.equal(firstAdj.next.id, all[1].id);

  const lastAdj = win.LearnPage.getAdjacentLessons(course, all[all.length - 1].id);
  assert.equal(lastAdj.prev.id, all[all.length - 2].id);
  assert.equal(lastAdj.next, null);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/pages-learn.test.js`
Expected: FAIL with `ENOENT` for `js/learn.js`

- [ ] **Step 3: Write `learn.html` and `js/learn.js`**

Build `learn.html` and `js/learn.js`:
- Enrollment gate if the user visits `learn.html?id=...` before enrolling (one-click `Enroll & Start Learning`).
- Collapsible left sidebar with module accordions, lesson icons, active indicator, completion checkmarks, and progress bar.
- Main stage supporting:
  - **Video:** Play/pause toggle, animated timeline scrubber, speed selector (`1x`, `1.25x`, `1.5x`, `2x`), visual slide canvas, plus tabs for **Overview**, **Transcript**, and **Personal Notes** (auto-saved to `AppStore.saveLessonNote`).
  - **Reading:** Rich article HTML + key takeaways.
  - **Quiz:** Multiple-choice radio questions, validation requiring all answered, `Submit Quiz` grader showing score + pass/fail (`>= 70%` auto-completes lesson) + per-question explanations + `Retake Quiz`.
- Footer bar with `Mark Complete / Completed` toggle and `Previous` / `Next` buttons, plus 100% completion celebration banner linking to `dashboard.html?certificate=<courseId>`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/pages-learn.test.js`
Expected: PASS (2 tests passing)

- [ ] **Step 5: Commit**

```bash
git add learn.html js/learn.js tests/pages-learn.test.js
git commit -m "feat: add interactive course player, notes, and graded quiz engine"
```

---

### Task 9: My Learning Dashboard, Certificate Modal & Full End-to-End Verification (`dashboard.html`, `js/dashboard.js`)

**Files:**
- Create: `dashboard.html`
- Create: `js/dashboard.js`
- Test: `tests/pages-dashboard.test.js`

**Interfaces:**
- Consumes: `window.CatalogData`, `window.AppStore`, `window.LearnUI`
- Produces: `window.DashboardPage`: `{ categorizeCourses(courses, state), buildCertificateHtml(course, enrollment, user), init() }`

- [ ] **Step 1: Write the failing test (`tests/pages-dashboard.test.js`)**

```javascript
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadDashboard() {
  const dataCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'data.js'), 'utf8');
  const storeCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'store.js'), 'utf8');
  const uiCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'ui.js'), 'utf8');
  const dashCode = fs.readFileSync(path.join(__dirname, '..', 'js', 'dashboard.js'), 'utf8');

  const map = new Map();
  const sandbox = {
    window: { location: { search: '' }, print: () => {} },
    document: { addEventListener: () => {}, getElementById: () => null },
    localStorage: {
      getItem: (k) => (map.has(k) ? map.get(k) : null),
      setItem: (k, v) => map.set(k, String(v)),
      removeItem: (k) => map.delete(k),
    },
    URLSearchParams,
    Date,
    Math,
    JSON,
    encodeURIComponent,
  };
  vm.createContext(sandbox);
  vm.runInContext(dataCode, sandbox);
  vm.runInContext(storeCode, sandbox);
  vm.runInContext(uiCode, sandbox);
  vm.runInContext(dashCode, sandbox);
  return sandbox.window;
}

test('DashboardPage categorizes In Progress, Completed, and Saved courses and renders Certificate HTML', () => {
  const win = loadDashboard();
  const c1 = win.COURSE_CATALOG[0];
  const c2 = win.COURSE_CATALOG[1];
  const c3 = win.COURSE_CATALOG[2];

  win.AppStore.signIn('Maya Lin', 'maya@example.com', 'Engineer');
  win.AppStore.enrollCourse(c1.id, c1.modules[0].lessons[0].id);
  for (const lesson of win.CatalogData.getAllLessons(c1)) {
    win.AppStore.setLessonComplete(c1.id, lesson.id, true, win.CatalogData.getTotalLessonCount(c1));
  }
  win.AppStore.enrollCourse(c2.id, c2.modules[0].lessons[0].id);
  win.AppStore.toggleSaveCourse(c3.id);

  const grouped = win.DashboardPage.categorizeCourses(win.COURSE_CATALOG, win.AppStore.getState());
  assert.equal(grouped.completed.length, 1);
  assert.equal(grouped.completed[0].course.id, c1.id);
  assert.equal(grouped.inProgress.length, 1);
  assert.equal(grouped.inProgress[0].course.id, c2.id);
  assert.equal(grouped.saved.length, 1);
  assert.equal(grouped.saved[0].id, c3.id);

  const certHtml = win.DashboardPage.buildCertificateHtml(
    c1,
    win.AppStore.getEnrollment(c1.id),
    win.AppStore.getState().user
  );
  assert.match(certHtml, /Maya Lin/);
  assert.match(certHtml, new RegExp(c1.title));
  assert.match(certHtml, /LS-[A-Z0-9]{4}-[A-Z0-9]{4}/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/pages-dashboard.test.js`
Expected: FAIL with `ENOENT` for `js/dashboard.js`

- [ ] **Step 3: Write `dashboard.html` and `js/dashboard.js`**

Build `dashboard.html` and `js/dashboard.js` with learner stats header, `In Progress` / `Completed` / `Saved Courses` tabs, resume & unenroll buttons, and a printable Certificate Modal (`?certificate=<courseId>` auto-opens if present).

- [ ] **Step 4: Run full test suite & verify all tests pass**

Run: `node --test tests/*.test.js`
Expected: PASS (all tests across all 9 test files pass)

- [ ] **Step 5: Browser End-to-End Verification & Final Commit**

Serve `C:\Users\Asus\.gemini\antigravity\scratch\learnsphere` locally and verify in browser across desktop and mobile viewports:
- Zero console errors on `index.html`, `catalog.html`, `course.html`, `learn.html`, `dashboard.html`
- Search, filters, enroll, save, video scrubber/notes, quiz grading, and certificate generation persist across reloads.

```bash
git add dashboard.html js/dashboard.js tests/pages-dashboard.test.js
git commit -m "feat: add My Learning dashboard and printable completion certificates"
```

---

## Plan Self-Review

1. **Spec Coverage:**
   - 5 HTML pages (`index.html`, `catalog.html`, `course.html`, `learn.html`, `dashboard.html`) -> Tasks 5, 6, 7, 8, 9.
   - 3 CSS files (`tokens.css`, `base.css`, `pages.css`) -> Task 3.
   - Classic `<script defer>` architecture (`data.js`, `store.js`, `ui.js`, page JS) -> Tasks 1, 2, 4, 5–9.
   - 9 courses across 5 categories, 3 modules each, video + reading + quiz -> Task 1.
   - `localStorage` persistence (`learnsphere_state_v1`), error recovery, certificate IDs -> Task 2.
   - Auth modal, search, filters, syllabus accordion, video player + notes + quiz grading, dashboard + printable certificate -> Tasks 4–9.
   - End-to-end verification -> Task 9 Step 5.
2. **Placeholder Scan:** No TBDs, TODOs, or missing test assertions.
3. **Type & Interface Consistency:** `CatalogData`, `AppStore`, `LearnUI`, `HomePage`, `CatalogPage`, `CoursePage`, `LearnPage`, and `DashboardPage` signatures match across producer and consumer tasks.
