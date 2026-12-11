import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { COURSES, DEFAULT_PROFILE, STORAGE_KEYS } from "../data/courses";

const AppContext = createContext(null);

function safeParse(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function resolveRoute(href) {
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

function getInitialRoute() {
  if (typeof window === "undefined") return resolveRoute("index.html");
  const file = window.location.pathname.split("/").pop() || "index.html";
  const search = window.location.search || "";
  return resolveRoute(`${file}${search}`);
}

export function AppProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    const saved = typeof localStorage !== "undefined" ? localStorage.getItem(STORAGE_KEYS.THEME) : null;
    return saved === "dark" ? "dark" : "light";
  });

  const [profile, setProfileState] = useState(() => ({
    ...DEFAULT_PROFILE,
    ...safeParse(STORAGE_KEYS.PROFILE, {})
  }));

  const [enrolledIds, setEnrolledIds] = useState(() => {
    const list = safeParse(STORAGE_KEYS.ENROLLED, []);
    return Array.isArray(list) ? list : [];
  });

  const [progressMap, setProgressMap] = useState(() => {
    const map = safeParse(STORAGE_KEYS.PROGRESS, {});
    return map && typeof map === "object" ? map : {};
  });

  const [activityLog, setActivityLog] = useState(() => {
    const list = safeParse(STORAGE_KEYS.ACTIVITY, []);
    return Array.isArray(list) ? list : [];
  });

  const [toasts, setToasts] = useState([]);
  const [badgeBump, setBadgeBump] = useState(false);

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarMobileOpen, setSidebarMobileOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);

  const [route, setRoute] = useState(getInitialRoute);
  const [pageLeaving, setPageLeaving] = useState(false);
  const [searchInput, setSearchInput] = useState(() => route.params.get("q") || "");
  const transitionTimerRef = useRef(null);

  // Sync light/dark theme attribute on documentElement
  useEffect(() => {
    const mode = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", mode);
    document.documentElement.setAttribute("data-bs-theme", mode);
    localStorage.setItem(STORAGE_KEYS.THEME, mode);
  }, [theme]);

  // Sync avatar CSS custom property
  useEffect(() => {
    document.documentElement.style.setProperty("--user-avatar-bg", profile.avatarGradient);
  }, [profile.avatarGradient]);

  // Sync body dataset.page and document title
  useEffect(() => {
    document.body.dataset.page = route.page;
    if (route.page === "welcome") document.title = "Sense — Welcome to Self-Paced Mastery";
    else if (route.page === "courses") document.title = "Browse Courses - Sense";
    else if (route.page === "paths") document.title = "Learning Paths - Sense";
    else if (route.page === "my-learning") document.title = "My Learning - Sense";
  }, [route]);

  const showToast = useCallback((message, type = "info") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type, visible: false }]);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, visible: true } : t)));
      });
    });

    setTimeout(() => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, visible: false } : t)));
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 350);
    }, 3200);
  }, []);

  const logActivity = useCallback((text) => {
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setActivityLog((prev) => {
      const next = [{ text, time }, ...prev].slice(0, 10);
      localStorage.setItem(STORAGE_KEYS.ACTIVITY, JSON.stringify(next));
      return next;
    });
  }, []);

  const applyTheme = useCallback((nextTheme) => {
    setThemeState(nextTheme === "dark" ? "dark" : "light");
  }, []);

  const saveProfile = useCallback((updates) => {
    setProfileState((prev) => {
      const next = { ...prev, ...updates };
      localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(next));
      return next;
    });
  }, []);

  const isEnrolled = useCallback((courseId) => enrolledIds.includes(courseId), [enrolledIds]);

  const getCompletedLessons = useCallback(
    (courseId) => (Array.isArray(progressMap[courseId]) ? progressMap[courseId] : []),
    [progressMap]
  );

  const triggerBadgeBump = useCallback(() => {
    setBadgeBump(false);
    requestAnimationFrame(() => {
      setBadgeBump(true);
      setTimeout(() => setBadgeBump(false), 350);
    });
  }, []);

  const toggleEnroll = useCallback(
    (courseId) => {
      const course = COURSES.find((c) => c.id === courseId);
      const title = course ? course.title : courseId;
      const currentlyEnrolled = enrolledIds.includes(courseId);

      const nextIds = currentlyEnrolled
        ? enrolledIds.filter((id) => id !== courseId)
        : [...enrolledIds, courseId];

      setEnrolledIds(nextIds);
      localStorage.setItem(STORAGE_KEYS.ENROLLED, JSON.stringify(nextIds));
      triggerBadgeBump();

      if (!currentlyEnrolled) {
        logActivity(`Enrolled in "${title}"`);
        showToast(`Enrolled in ${title}`, "success");
        return true;
      }

      logActivity(`Removed "${title}" from My Learning`);
      showToast(`Removed ${title} from My Learning`);
      return false;
    },
    [enrolledIds, logActivity, showToast, triggerBadgeBump]
  );

  const toggleLessonDone = useCallback(
    (courseId, lessonIndex) => {
      const course = COURSES.find((c) => c.id === courseId);
      const lessonName =
        course && course.lessons[lessonIndex] ? course.lessons[lessonIndex] : `Lesson ${lessonIndex + 1}`;
      const existing = Array.isArray(progressMap[courseId]) ? [...progressMap[courseId]] : [];
      const pos = existing.indexOf(lessonIndex);

      if (pos === -1) existing.push(lessonIndex);
      else existing.splice(pos, 1);

      const nextMap = { ...progressMap, [courseId]: existing };
      setProgressMap(nextMap);
      localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(nextMap));

      if (pos === -1 && !enrolledIds.includes(courseId)) {
        const nextEnrolled = [...enrolledIds, courseId];
        setEnrolledIds(nextEnrolled);
        localStorage.setItem(STORAGE_KEYS.ENROLLED, JSON.stringify(nextEnrolled));
        triggerBadgeBump();
      }

      if (pos === -1) {
        const total = course ? course.lessons.length : 0;
        if (total > 0 && existing.length === total) {
          logActivity(`Completed course "${course.title}"!`);
          showToast(`Course completed: ${course.title}!`, "success");
        } else {
          logActivity(`Completed "${lessonName}"`);
          showToast(`Marked "${lessonName}" complete`, "success");
        }
      } else {
        showToast(`Marked "${lessonName}" incomplete`);
      }
    },
    [enrolledIds, logActivity, progressMap, showToast, triggerBadgeBump]
  );

  const navigateTo = useCallback((href, pushHistory = true) => {
    const nextRoute = resolveRoute(href);
    setSidebarMobileOpen(false);

    if (pushHistory) {
      try {
        window.history.pushState({ url: nextRoute.url }, "", nextRoute.url);
      } catch {
        // Ignore in restricted file contexts
      }
    }

    const qParam = nextRoute.params.get("q");
    if (nextRoute.page === "courses" && qParam !== null) {
      setSearchInput(qParam);
    }

    const applyRoute = () => {
      if (window.scrollTo) window.scrollTo({ top: 0, behavior: "instant" });
      setRoute(nextRoute);
      setPageLeaving(false);
    };

    if (transitionTimerRef.current) clearTimeout(transitionTimerRef.current);

    const reduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      applyRoute();
      return;
    }

    setPageLeaving(true);
    transitionTimerRef.current = setTimeout(applyRoute, 145);
  }, []);

  // Browser back/forward SPA handling
  useEffect(() => {
    const onPopState = (event) => {
      const targetUrl =
        (event.state && event.state.url) ||
        `${window.location.pathname.split("/").pop() || "index.html"}${window.location.search || ""}`;
      navigateTo(targetUrl, false);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [navigateTo]);

  // Global keyboard shortcuts (Escape & /)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSidebarMobileOpen(false);
        setProfileModalOpen(false);
      }
      if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
        const input = document.getElementById("search-input");
        if (input) {
          e.preventDefault();
          input.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const liveStats = useMemo(() => {
    const totalCourses = enrolledIds.length;
    let completedLessons = 0;
    Object.values(progressMap).forEach((arr) => {
      if (Array.isArray(arr)) completedLessons += arr.length;
    });

    let avgPct = 0;
    if (totalCourses > 0) {
      let sumPct = 0;
      enrolledIds.forEach((cid) => {
        const course = COURSES.find((c) => c.id === cid);
        if (course && course.lessons.length > 0) {
          const done = Array.isArray(progressMap[cid]) ? progressMap[cid].length : 0;
          sumPct += Math.round((done / course.lessons.length) * 100);
        }
      });
      avgPct = Math.round(sumPct / totalCourses);
    }

    let rank = "New Explorer";
    if (completedLessons >= 10) rank = "Master Scholar";
    else if (completedLessons >= 5) rank = "Focused Builder";
    else if (completedLessons >= 1 || totalCourses >= 1) rank = "Active Learner";

    return { totalCourses, completedLessons, avgPct, rank };
  }, [enrolledIds, progressMap]);

  const value = {
    theme,
    applyTheme,
    profile,
    saveProfile,
    enrolledIds,
    progressMap,
    activityLog,
    logActivity,
    liveStats,
    toasts,
    showToast,
    badgeBump,
    sidebarCollapsed,
    setSidebarCollapsed,
    sidebarMobileOpen,
    setSidebarMobileOpen,
    profileModalOpen,
    setProfileModalOpen,
    route,
    pageLeaving,
    navigateTo,
    searchInput,
    setSearchInput,
    isEnrolled,
    getCompletedLessons,
    toggleEnroll,
    toggleLessonDone
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
