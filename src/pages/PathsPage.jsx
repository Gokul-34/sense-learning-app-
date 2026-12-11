import React from "react";
import { useApp } from "../context/AppContext";
import { COURSES, LEARNING_PATHS } from "../data/courses";
import { useMotionEngine } from "../hooks/useMotionEngine";
import Footer from "../components/Footer";

export default function PathsPage() {
  const { isEnrolled, getCompletedLessons, navigateTo } = useApp();

  useMotionEngine([]);

  const handleLink = (e, href) => {
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <div className="bg-grid-pattern" data-parallax="0.1" />
          <div className="aurora-orb orb-2" style={{ width: "330px", height: "330px" }} data-parallax="-0.16" />
          <div className="aurora-orb orb-3" style={{ width: "260px", height: "260px" }} data-parallax="0.16" />
        </div>
        <div className="container-fluid px-3 px-md-4 px-xl-5 page-hero-inner d-flex justify-content-between align-items-end flex-wrap gap-3">
          <div data-reveal="fade-up">
            <div className="hero-breadcrumb">
              <a href="index.html" onClick={(e) => handleLink(e, "index.html")}>
                Welcome
              </a>
              <span>/</span>
              <span>Learning Paths</span>
            </div>
            <h1 className="h2 fw-bold mb-1">Learning Paths</h1>
            <p className="text-secondary mb-0">
              Follow a step-by-step sequence of courses to build a complete, job-ready skill set.
            </p>
          </div>
          <div data-reveal="fade-left" data-reveal-delay="80">
            <a href="courses.html" className="btn btn-outline" onClick={(e) => handleLink(e, "courses.html")}>
              Browse Individual Courses &rarr;
            </a>
          </div>
        </div>
      </section>

      <main className="container-fluid px-3 px-md-4 px-xl-5 page-body">
        <div id="paths-list" className="row g-4">
          {LEARNING_PATHS.map((path, pIdx) => {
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

            return (
              <div key={path.id} className="col-12 col-lg-6 col-xxl-4">
                <article
                  className="path-card"
                  data-tilt=""
                  data-reveal="fade-up"
                  data-reveal-delay={String(pIdx * 90)}
                >
                  <div className={`card-banner ${path.bannerClass}`}>
                    <div className="card-banner-pattern" />
                    <div className="card-banner-top">
                      <span className="card-category-pill">{path.tag}</span>
                      <span className="card-rating-pill">{pathCourses.length} Courses</span>
                    </div>
                  </div>
                  <div className="path-body">
                    <h2 className="h5 fw-bold mb-2">{path.title}</h2>
                    <p className="small text-secondary mb-3">{path.summary}</p>
                    <div className="mb-3">
                      <div className="d-flex justify-content-between small fw-semibold text-muted mb-1">
                        <span>Path Completion</span>
                        <span className="text-primary">{pathPct}%</span>
                      </div>
                      <div className="progress-track" style={{ height: "7px", marginBottom: 0 }}>
                        <div className="progress-fill" style={{ width: `${pathPct}%` }} />
                      </div>
                    </div>
                    <ul className="path-steps">
                      {pathCourses.map((course, index) => {
                        const enrolled = isEnrolled(course.id);
                        const done = getCompletedLessons(course.id).length;
                        const total = course.lessons.length;
                        const completedCourse = total > 0 && done === total;
                        const href = `course.html?id=${encodeURIComponent(course.id)}`;

                        return (
                          <li key={course.id} className={`path-step ${completedCourse ? "completed" : ""}`}>
                            <span className="path-step-dot" />
                            <div>
                              <div className="path-step-title">
                                Step {index + 1}: {course.title}
                              </div>
                              <div className="path-step-meta">
                                {course.provider} &middot; {course.level} &middot; {done}/{total} lessons
                              </div>
                            </div>
                            <a
                              href={href}
                              className={`btn btn-sm ${enrolled ? "btn-enrolled" : "btn-outline"}`}
                              onClick={(e) => handleLink(e, href)}
                            >
                              {completedCourse ? "✓ Completed" : enrolled ? "Continue" : "Open Course"}
                            </a>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </main>
      <Footer />
    </>
  );
}
