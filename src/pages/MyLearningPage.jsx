import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { COURSES } from "../data/courses";
import { useMotionEngine } from "../hooks/useMotionEngine";
import CourseCard from "../components/CourseCard";
import Footer from "../components/Footer";

export default function MyLearningPage() {
  const { enrolledIds, getCompletedLessons, toggleEnroll, navigateTo } = useApp();
  const [activeTab, setActiveTab] = useState("all");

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

  useMotionEngine([activeTab, enrolledIds.length]);

  const handleLink = (e, href) => {
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <div className="bg-grid-pattern" data-parallax="0.1" />
          <div className="aurora-orb orb-1" style={{ width: "320px", height: "320px" }} data-parallax="-0.16" />
          <div className="aurora-orb orb-2" style={{ width: "280px", height: "280px" }} data-parallax="0.16" />
        </div>
        <div className="container-fluid px-3 px-md-4 px-xl-5 page-hero-inner d-flex justify-content-between align-items-end flex-wrap gap-3">
          <div data-reveal="fade-up">
            <div className="hero-breadcrumb">
              <a href="index.html" onClick={(e) => handleLink(e, "index.html")}>
                Welcome
              </a>
              <span>/</span>
              <span>My Learning</span>
            </div>
            <h1 className="h2 fw-bold mb-1">My Learning Dashboard</h1>
            <p className="text-secondary mb-0">
              Keep track of your enrolled courses, lesson completion, and next milestones.
            </p>
          </div>
          <div data-reveal="fade-left" data-reveal-delay="80">
            <a href="courses.html" className="btn btn-primary" onClick={(e) => handleLink(e, "courses.html")}>
              + Discover More Courses
            </a>
          </div>
        </div>
      </section>

      <main className="container-fluid px-3 px-md-4 px-xl-5 page-body">
        <div id="my-learning-list">
          <div className="row g-3 mb-4" data-reveal-stagger="70">
            <div className="col-12 col-sm-6 col-xl-3">
              <div className="stat-card" data-reveal="fade-up" data-tilt="">
                <div className="stat-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                </div>
                <div>
                  <div className="stat-val" data-count-to={enrolledCourses.length}>
                    {enrolledCourses.length}
                  </div>
                  <div className="stat-lbl">Enrolled Courses</div>
                </div>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
              <div className="stat-card" data-reveal="fade-up" data-tilt="">
                <div className="stat-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <polyline points="9 11 12 14 22 4" />
                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                  </svg>
                </div>
                <div>
                  <div className="stat-val" data-count-to={totalLessonsDone}>
                    {totalLessonsDone}
                  </div>
                  <div className="stat-lbl">Lessons Completed</div>
                </div>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
              <div className="stat-card" data-reveal="fade-up" data-tilt="">
                <div className="stat-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                  </svg>
                </div>
                <div>
                  <div className="stat-val" data-count-to={avgPct} data-count-suffix="%">
                    {avgPct}%
                  </div>
                  <div className="stat-lbl">Average Progress</div>
                </div>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-xl-3">
              <div className="stat-card" data-reveal="fade-up" data-tilt="">
                <div className="stat-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <circle cx="12" cy="8" r="7" />
                    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                  </svg>
                </div>
                <div>
                  <div className="stat-val" data-count-to={completedCoursesCount}>
                    {completedCoursesCount}
                  </div>
                  <div className="stat-lbl">Courses Finished</div>
                </div>
              </div>
            </div>
          </div>

          {enrolledCourses.length > 0 && (
            <div className="d-flex flex-wrap gap-2 mb-4" data-reveal="fade-up">
              <button
                type="button"
                className={`tab-btn ${activeTab === "all" ? "active" : ""}`}
                onClick={() => setActiveTab("all")}
              >
                All ({enriched.length})
              </button>
              <button
                type="button"
                className={`tab-btn ${activeTab === "in-progress" ? "active" : ""}`}
                onClick={() => setActiveTab("in-progress")}
              >
                In Progress ({enriched.filter((i) => i.pct < 100).length})
              </button>
              <button
                type="button"
                className={`tab-btn ${activeTab === "completed" ? "active" : ""}`}
                onClick={() => setActiveTab("completed")}
              >
                Completed ({completedCoursesCount})
              </button>
            </div>
          )}

          {enrolledCourses.length === 0 ? (
            <div className="empty-state" data-reveal="zoom-in">
              <h3 className="h4 fw-bold">Your learning space is ready</h3>
              <p className="text-secondary mb-3">
                Enroll in any course from the catalog to track lessons, streaks, and progress here.
              </p>
              <a
                href="courses.html"
                className="btn btn-primary btn-lg"
                onClick={(e) => handleLink(e, "courses.html")}
              >
                Browse All Courses
              </a>
            </div>
          ) : filtered.length === 0 ? (
            <div className="empty-state" data-reveal="zoom-in">
              <h3 className="h4 fw-bold">No courses in this tab</h3>
              <p className="text-secondary mb-3">
                Switch tabs above or explore more courses to keep growing your skills.
              </p>
              <button type="button" className="btn btn-outline" id="show-all-tab-btn" onClick={() => setActiveTab("all")}>
                Show All Enrolled
              </button>
            </div>
          ) : (
            <div className="d-flex flex-column gap-3" data-reveal-stagger="70">
              {filtered.map(({ course, completed, total, pct, nextLesson }) => {
                const courseHref = `course.html?id=${encodeURIComponent(course.id)}`;
                return (
                  <article
                    key={course.id}
                    className="learning-item d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3"
                    data-reveal="fade-up"
                    data-tilt=""
                  >
                    <span className={`learning-accent ${course.bannerClass}`} />
                    <div className="flex-grow-1">
                      <div className="card-provider">
                        {course.provider} &middot; {course.category}
                      </div>
                      <h3 className="h5 fw-bold mb-1">{course.title}</h3>
                      <p className="results-count mb-2">
                        {completed} of {total} lessons completed ({pct}%)
                        {nextLesson ? ` · Next: ${nextLesson}` : " · Course Finished!"}
                      </p>
                      <div className="progress-track" style={{ marginBottom: 0, height: "8px" }}>
                        <div className="progress-fill" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                    <div className="d-flex gap-2 flex-shrink-0">
                      <a href={courseHref} className="btn btn-primary" onClick={(e) => handleLink(e, courseHref)}>
                        {pct === 100 ? "Review" : "Continue"}
                      </a>
                      <button
                        type="button"
                        className="btn btn-outline"
                        data-unenroll-id={course.id}
                        onClick={() => toggleEnroll(course.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {recommended.length > 0 && (
            <section className="mt-5">
              <div className="mb-3" data-reveal="fade-up">
                <span className="section-tag">Recommended Next</span>
                <h2 className="h4 fw-bold">Expand Your Skill Set</h2>
              </div>
              <div className="row g-4" id="my-learning-rec-grid">
                {recommended.map((c, idx) => (
                  <CourseCard key={c.id} course={c} index={idx} colClass="col-12 col-md-6 col-xl-4" />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
