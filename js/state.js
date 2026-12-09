/* ==========================================================================
   Sense Learning Platform — Persistent State Store (localStorage-backed)
   ========================================================================== */

window.SenseState = (function () {
  const STORAGE_KEY = "sense_learning_state_v1";

  const DEFAULT_STATE = {
    user: null, // { name, email, role }
    isPlusMember: false,
    enrolled: {
      // Pre-seed 1 active course so My Learning feels rich out-of-the-box if user visits,
      // or wait: let's keep a clean user flow, OR pre-seed 1 sample course when user logs in?
      // Actually pre-seeding 1 enrolled course "google-data-analytics" with 1 completed lesson
      // lets visitors test "My Learning" and "Resume" right away, while still letting them enroll in any other course!
      "google-data-analytics": {
        enrolledAt: "2026-12-01",
        mode: "certificate",
        completedLessons: ["gda-1"]
      }
    },
    saved: ["ml-specialization", "google-ux-design"],
    notes: {
      "gda-1": [
        { time: "0:22", text: "Six phases of analysis: Ask, Prepare, Process, Analyze, Share, Act." }
      ]
    },
    discussions: {
      "gda-1": [
        {
          author: "Elena M.",
          time: "2 days ago",
          text: "Tip for anyone starting Module 1: try framing a business question on a public dataset before jumping into spreadsheets — makes the 'Ask' phase click!"
        }
      ]
    },
    quizScores: {}, // { lessonId: { score, total, passed } }
    customReviews: {}, // { courseId: [{ author, rating, date, comment }] }
    catalogFilters: {
      search: "",
      domain: "All",
      level: "All",
      type: "All",
      duration: "All",
      partner: "All",
      freeOnly: false,
      sort: "popular"
    }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        catalogFilters: {
          ...DEFAULT_STATE.catalogFilters,
          ...(parsed.catalogFilters || {})
        }
      };
    } catch (e) {
      return structuredClone(DEFAULT_STATE);
    }
  }

  let state = loadState();
  const listeners = new Set();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors gracefully
    }
    listeners.forEach((fn) => fn(state));
  }

  function get() {
    return state;
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function login(name, email) {
    state.user = {
      name: name.trim() || "Alex Morgan",
      email: email.trim() || "alex.morgan@sense.edu"
    };
    save();
  }

  function logout() {
    state.user = null;
    save();
  }

  function activatePlus() {
    state.isPlusMember = true;
    save();
  }

  function enroll(courseId, mode = "certificate") {
    if (!state.enrolled[courseId]) {
      state.enrolled[courseId] = {
        enrolledAt: new Date().toISOString().slice(0, 10),
        mode,
        completedLessons: []
      };
      save();
    }
  }

  function isEnrolled(courseId) {
    return Boolean(state.enrolled[courseId]);
  }

  function toggleSave(courseId) {
    const idx = state.saved.indexOf(courseId);
    if (idx === -1) {
      state.saved.push(courseId);
    } else {
      state.saved.splice(idx, 1);
    }
    save();
    return idx === -1;
  }

  function isSaved(courseId) {
    return state.saved.includes(courseId);
  }

  function toggleLessonComplete(courseId, lessonId, forceDone = null) {
    if (!state.enrolled[courseId]) {
      enroll(courseId, "audit");
    }
    const list = state.enrolled[courseId].completedLessons;
    const exists = list.includes(lessonId);
    if (forceDone === true && !exists) {
      list.push(lessonId);
    } else if (forceDone === false && exists) {
      list.splice(list.indexOf(lessonId), 1);
    } else if (forceDone === null) {
      if (exists) list.splice(list.indexOf(lessonId), 1);
      else list.push(lessonId);
    }
    save();
  }

  function isLessonComplete(courseId, lessonId) {
    const entry = state.enrolled[courseId];
    return Boolean(entry && entry.completedLessons.includes(lessonId));
  }

  function getCourseProgress(course) {
    const entry = state.enrolled[course.id];
    const allLessons = course.modules.flatMap((m) => m.lessons);
    if (!entry || allLessons.length === 0) {
      return { completed: 0, total: allLessons.length, percent: 0, nextLessonId: allLessons[0]?.id || null };
    }
    const completedSet = new Set(entry.completedLessons);
    const completed = allLessons.filter((l) => completedSet.has(l.id)).length;
    const nextLesson = allLessons.find((l) => !completedSet.has(l.id)) || allLessons[0];
    return {
      completed,
      total: allLessons.length,
      percent: Math.round((completed / allLessons.length) * 100),
      nextLessonId: nextLesson ? nextLesson.id : null
    };
  }

  function addNote(lessonId, time, text) {
    if (!text.trim()) return;
    if (!state.notes[lessonId]) state.notes[lessonId] = [];
    state.notes[lessonId].unshift({ time, text: text.trim() });
    save();
  }

  function addDiscussionPost(lessonId, text) {
    if (!text.trim()) return;
    if (!state.discussions[lessonId]) state.discussions[lessonId] = [];
    state.discussions[lessonId].unshift({
      author: state.user ? state.user.name : "Sense Learner",
      time: "Just now",
      text: text.trim()
    });
    save();
  }

  function saveQuizResult(lessonId, score, total) {
    const passed = total > 0 && score / total >= 0.7;
    state.quizScores[lessonId] = { score, total, passed };
    save();
    return passed;
  }

  function addReview(courseId, rating, comment) {
    if (!state.customReviews[courseId]) state.customReviews[courseId] = [];
    state.customReviews[courseId].unshift({
      author: state.user ? state.user.name : "Verified Learner",
      rating: Number(rating),
      date: "Just now",
      comment: comment.trim()
    });
    save();
  }

  function setFilters(patch) {
    state.catalogFilters = { ...state.catalogFilters, ...patch };
    save();
  }

  function resetFilters() {
    state.catalogFilters = { ...DEFAULT_STATE.catalogFilters };
    save();
  }

  return {
    get,
    subscribe,
    login,
    logout,
    activatePlus,
    enroll,
    isEnrolled,
    toggleSave,
    isSaved,
    toggleLessonComplete,
    isLessonComplete,
    getCourseProgress,
    addNote,
    addDiscussionPost,
    saveQuizResult,
    addReview,
    setFilters,
    resetFilters
  };
})();
