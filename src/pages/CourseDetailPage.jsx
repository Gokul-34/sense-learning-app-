import React, { useEffect } from "react";
import { useApp } from "../context/AppContext";
import { COURSES } from "../data/courses";
import { useMotionEngine } from "../hooks/useMotionEngine";
import CourseCard from "../components/CourseCard";
import Footer from "../components/Footer";

export default function CourseDetailPage() {
  const { route, isEnrolled, getCompletedLessons, toggleEnroll, toggleLessonDone, navigateTo } = useApp();

  const courseId = route.params.get("id");
  const course = COURSES.find((c) => c.id === courseId) || COURSES[0];

  useEffect(() => {
    document.title = `${course.title} - Sense`;
  }, [course.title]);

  useMotionEngine([course.id]);

  const enrolled = isEnrolled(course.id);
  const completed = getCompletedLessons(course.id);
  const total = course.lessons.length;
  const pct = total > 0 ? Math.round((completed.length / total) * 100) : 0;

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  const related = COURSES.filter((c) => c.id !== course.id && c.category === course.category).slice(0, 2);
  const nextIdx = course.lessons.findIndex((_, i) => !completed.includes(i));

  const handleLink = (e, href) => {
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <div className="bg-grid-pattern" data-parallax="0.1" />
          <div className="aurora-orb orb-1" style={{ width: "340px", height: "340px" }} data-parallax="-0.18" />
          <div className="aurora-orb orb-3" style={{ width: "280px", height: "280px" }} data-parallax="0.16" />
        </div>
        <div className="container-fluid px-3 px-md-4 px-xl-5 page-hero-inner d-flex justify-content-between align-items-end flex-wrap gap-3">
          <div data-reveal="fade-up">
            <div className="hero-breadcrumb">
              <a href="index.html" onClick={(e) => handleLink(e, "index.html")}>
                Welcome
              </a>
              <span>/</span>
              <a href="courses.html" onClick={(e) => handleLink(e, "courses.html")}>
                Courses
              </a>
              <span>/</span>
              <span id="course-hero-category">{course.category}</span>
            </div>
            <h1 id="course-hero-title" className="h2 fw-bold mb-1">
              {course.title}
            </h1>
            <p id="course-hero-sub" className="text-secondary mb-0">
              {course.provider} • {course.level} • {course.duration} • ★ {course.rating}
            </p>
          </div>
          <div data-reveal="fade-left" data-reveal-delay="80">
            <a href="courses.html" className="btn btn-outline" onClick={(e) => handleLink(e, "courses.html")}>
              &larr; Back to All Courses
            </a>
          </div>
        </div>
      </section>

      <main className="container-fluid px-3 px-md-4 px-xl-5 page-body">
        <div id="course-detail">
          <div className="row g-4 align-items-start">
            <div className="col-12 col-lg-8">
              <section className="detail-card mb-4" data-reveal="fade-up">
                <span className={`detail-badge ${course.bannerClass}`}>{course.category}</span>
                <h2 className="h4 fw-bold mb-2">About This Course</h2>
                <p className="detail-description">{course.description}</p>
                <h3 className="h6 fw-bold mb-2">Skills You Will Gain</h3>
                <div className="skills-list">
                  {course.skills.map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </section>

              <section className="syllabus-box" data-reveal="fade-up" data-reveal-delay="100">
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
                  <h2 className="h5 fw-bold mb-0">Course Syllabus</h2>
                  <span className="small fw-semibold text-primary">
                    {completed.length} of {total} lessons completed ({pct}%)
                  </span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
                <ul className="lesson-list">
                  {course.lessons.map((lesson, idx) => {
                    const checked = completed.includes(idx);
                    return (
                      <li key={lesson} className="lesson-item">
                        <label className={`lesson-label ${checked ? "checked" : ""}`}>
                          <input
                            type="checkbox"
                            className="lesson-checkbox"
                            data-lesson-index={idx}
                            checked={checked}
                            onChange={() => toggleLessonDone(course.id, idx)}
                          />
                          <span className="lesson-custom-check">
                            {checked && (
                              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            )}
                          </span>
                          <span className={`lesson-text ${checked ? "lesson-done" : ""}`}>{lesson}</span>
                          <span
                            style={{
                              fontSize: "11.5px",
                              fontWeight: 600,
                              color: checked ? "var(--brand-emerald)" : "var(--text-muted)"
                            }}
                          >
                            {checked ? "Completed" : "Self-paced"}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </section>
            </div>

            <aside className="col-12 col-lg-4">
              <div className="sticky-enroll-card" data-reveal="fade-left" data-reveal-delay="120">
                <div className="progress-ring-wrap">
                  <div className="progress-ring-box">
                    <svg className="progress-ring-svg" width="112" height="112" viewBox="0 0 112 112">
                      <defs>
                        <linearGradient id="senseRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#2563eb" />
                          <stop offset="100%" stopColor="#06b6d4" />
                        </linearGradient>
                      </defs>
                      <circle className="progress-ring-bg" cx="56" cy="56" r={radius} />
                      <circle
                        className="progress-ring-fg"
                        cx="56"
                        cy="56"
                        r={radius}
                        strokeDasharray={circumference.toFixed(2)}
                        strokeDashoffset={offset.toFixed(2)}
                      />
                    </svg>
                    <div className="progress-ring-text">
                      <span>{pct}%</span>
                    </div>
                  </div>
                  <span style={{ fontSize: "13px", fontWeight: 600, color: "var(--text-muted)" }}>
                    {pct === 100 ? "All lessons completed!" : "Your course completion"}
                  </span>
                </div>

                <button
                  type="button"
                  id="detail-enroll-btn"
                  className={`btn btn-lg w-100 mb-2 ${enrolled ? "btn-enrolled" : "btn-primary"}`}
                  onClick={() => toggleEnroll(course.id)}
                >
                  {enrolled ? "✓ Enrolled (Click to Unenroll)" : "Enroll for Free"}
                </button>

                {nextIdx !== -1 ? (
                  <button
                    type="button"
                    id="quick-complete-next-btn"
                    className="btn btn-outline w-100"
                    onClick={() => toggleLessonDone(course.id, nextIdx)}
                  >
                    Complete Next Lesson (#{nextIdx + 1})
                  </button>
                ) : (
                  <a
                    href="my-learning.html"
                    className="btn btn-outline w-100"
                    onClick={(e) => handleLink(e, "my-learning.html")}
                  >
                    View in My Learning
                  </a>
                )}

                <ul className="sidebar-facts">
                  <li>
                    <span>Provider</span>
                    <strong>{course.provider}</strong>
                  </li>
                  <li>
                    <span>Level</span>
                    <strong>{course.level}</strong>
                  </li>
                  <li>
                    <span>Duration</span>
                    <strong>{course.duration}</strong>
                  </li>
                  <li>
                    <span>Rating</span>
                    <strong>&#9733; {course.rating} / 5.0</strong>
                  </li>
                  <li>
                    <span>Lessons</span>
                    <strong>{total} modules</strong>
                  </li>
                </ul>
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <section className="related-section mt-5">
              <div className="mb-3" data-reveal="fade-up">
                <span className="section-tag">Keep Exploring</span>
                <h2 className="h4 fw-bold">More in {course.category}</h2>
              </div>
              <div className="row g-4" id="related-course-grid">
                {related.map((c, idx) => (
                  <CourseCard key={c.id} course={c} index={idx} colClass="col-12 col-md-6" />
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
