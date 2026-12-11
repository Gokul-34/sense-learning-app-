import React from "react";
import { useApp } from "../context/AppContext";

export default function CourseCard({
  course,
  index = 0,
  colClass = "col-12 col-md-6 col-xl-4 col-xxl-3"
}) {
  const { isEnrolled, getCompletedLessons, toggleEnroll, navigateTo } = useApp();

  const enrolled = isEnrolled(course.id);
  const completed = getCompletedLessons(course.id).length;
  const total = course.lessons.length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  const courseHref = `course.html?id=${encodeURIComponent(course.id)}`;

  return (
    <div className={colClass}>
      <article
        className="course-card"
        data-tilt=""
        data-reveal="fade-up"
        data-reveal-delay={String(Math.min(index * 70, 350))}
      >
        <div className={`card-banner ${course.bannerClass}`}>
          <div className="card-banner-pattern" />
          <div className="card-banner-top">
            <span className="card-category-pill">{course.category}</span>
            <span className="card-rating-pill">&#9733; {course.rating}</span>
          </div>
        </div>

        <div className="card-body">
          <div className="card-provider">{course.provider}</div>
          <h3 className="card-title">{course.title}</h3>
          <p className="card-summary">{course.summary}</p>
          <div className="card-skills-mini">
            {course.skills.slice(0, 3).map((s) => (
              <span key={s} className="skill-chip">
                {s}
              </span>
            ))}
          </div>
          <div className="card-meta">
            <span>{course.level}</span>
            <span>&middot;</span>
            <span>{course.duration}</span>
            <span>&middot;</span>
            <span>{total} lessons</span>
          </div>

          {enrolled && (
            <div className="card-progress-mini">
              <div className="card-progress-label">
                <span>{pct === 100 ? "Completed" : "In Progress"}</span>
                <span>{pct}%</span>
              </div>
              <div className="progress-track" style={{ height: "6px", marginBottom: 0 }}>
                <div className="progress-fill" style={{ width: `${pct}%` }} />
              </div>
            </div>
          )}

          <div className="card-actions">
            <a
              href={courseHref}
              className="btn btn-sm btn-outline"
              onClick={(e) => {
                e.preventDefault();
                navigateTo(courseHref);
              }}
            >
              View Course
            </a>
            <button
              type="button"
              className={`btn btn-sm ${enrolled ? "btn-enrolled" : "btn-primary"}`}
              data-enroll-id={course.id}
              onClick={() => toggleEnroll(course.id)}
            >
              {enrolled ? "✓ Enrolled" : "Enroll Free"}
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
