import React from "react";
import { useApp } from "../context/AppContext";
import { COURSES } from "../data/courses";
import { useMotionEngine } from "../hooks/useMotionEngine";
import CourseCard from "../components/CourseCard";
import Footer from "../components/Footer";

export default function WelcomePage() {
  const { profile, enrolledIds, getCompletedLessons, navigateTo } = useApp();

  useMotionEngine([enrolledIds.length]);

  const firstName = profile.signedIn ? String(profile.name).split(" ")[0] : "Guest";
  const eyebrowText =
    enrolledIds.length > 0
      ? `Welcome back, ${firstName} — ${enrolledIds.length} active course${enrolledIds.length === 1 ? "" : "s"}`
      : `Welcome, ${firstName} — Self-paced mastery starts here`;

  const activeCourse =
    (enrolledIds.length > 0 && COURSES.find((c) => c.id === enrolledIds[0])) || COURSES[0];
  const completed = getCompletedLessons(activeCourse.id);
  const total = activeCourse.lessons.length;
  const pct = total > 0 ? Math.round((completed.length / total) * 100) : 50;

  const featuredIds = ["html-css-basics", "machine-learning-intro", "ui-ux-design"];
  const featured = featuredIds.map((id) => COURSES.find((c) => c.id === id)).filter(Boolean);

  const countByCat = (cat) => {
    const count = COURSES.filter((c) => c.category === cat).length;
    return `${count} course${count === 1 ? "" : "s"}`;
  };

  const handleLink = (e, href) => {
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <>
      <main className="w-100">
        {/* Multi-Layer Parallax Hero Section */}
        <section className="welcome-hero" data-mouse-scene="">
          <div className="hero-parallax-bg">
            <div className="bg-grid-pattern" data-parallax="0.12" />
            <div className="aurora-orb orb-1" data-parallax="-0.22" data-parallax-x="0.08" />
            <div className="aurora-orb orb-2" data-parallax="0.24" data-parallax-x="-0.08" />
            <div className="aurora-orb orb-3" data-parallax="-0.16" />
          </div>

          <div className="container-fluid px-3 px-md-4 px-xl-5 position-relative" style={{ zIndex: 2 }}>
            <div className="row g-4 g-xl-5 align-items-center">
              <div className="col-12 col-lg-7">
                <div className="hero-eyebrow" data-reveal="fade-down">
                  <span className="pulse-dot" />
                  <span id="welcome-eyebrow-text">{eyebrowText}</span>
                </div>

                <h1 className="hero-title" data-reveal="fade-up" data-reveal-delay="70">
                  Learn Modern Skills with <span className="text-gradient">Clarity &amp; Momentum</span>
                </h1>

                <p className="hero-subtitle" data-reveal="fade-up" data-reveal-delay="140">
                  Master Computer Science, Data Science, Business, and Design through structured university-grade syllabi, guided career paths, and real-time lesson tracking.
                </p>

                <div className="d-flex flex-wrap gap-3 mb-4" data-reveal="fade-up" data-reveal-delay="210">
                  <a
                    href="courses.html"
                    className="btn btn-primary btn-lg px-4"
                    onClick={(e) => handleLink(e, "courses.html")}
                  >
                    Explore Courses
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </a>
                  <a
                    href="paths.html"
                    className="btn btn-outline btn-lg px-4"
                    onClick={(e) => handleLink(e, "paths.html")}
                  >
                    View Learning Paths
                  </a>
                  {enrolledIds.length > 0 && (
                    <a
                      href="my-learning.html"
                      id="welcome-resume-btn"
                      className="btn btn-enrolled btn-lg px-4"
                      onClick={(e) => handleLink(e, "my-learning.html")}
                    >
                      Resume My Learning
                    </a>
                  )}
                </div>

                <div className="hero-trust-row" data-reveal="fade-up" data-reveal-delay="270">
                  <span className="hero-trust-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    100% Free &amp; Self-Paced
                  </span>
                  <span className="hero-trust-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Instant Progress Tracking
                  </span>
                  <span className="hero-trust-item">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    3 Curated Career Paths
                  </span>
                </div>
              </div>

              <div className="col-12 col-lg-5">
                <div className="hero-visual" data-reveal="zoom-in" data-reveal-delay="160">
                  <div className="hero-stack" data-parallax="-0.08">
                    <div className="hero-float-wrap-1" data-mouse-depth="-18">
                      <div className="hero-float-card hero-sub-card-1">
                        <div className="float-icon-box">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                          </svg>
                        </div>
                        <div>
                          <div style={{ fontSize: "13px", fontWeight: 700 }}>4.8 / 5.0 Avg Rating</div>
                          <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>Top University Curricula</div>
                        </div>
                      </div>
                    </div>

                    <div data-mouse-depth="10">
                      <div id="hero-live-course-card" className="hero-main-card" data-tilt="">
                        <div className="hero-card-top">
                          <span className="hero-card-tag">{activeCourse.category}</span>
                          <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--brand-emerald)" }}>
                            {enrolledIds.length > 0 ? "Active Course" : "Featured Track"}
                          </span>
                        </div>
                        <h3 style={{ fontSize: "18px", marginBottom: "4px" }}>{activeCourse.title}</h3>
                        <p style={{ fontSize: "12.5px", color: "var(--text-muted)", marginBottom: "14px" }}>
                          {activeCourse.provider} &middot; {activeCourse.duration}
                        </p>
                        <div className="progress-track" style={{ height: "8px", marginBottom: "6px" }}>
                          <div className="progress-fill" style={{ width: `${pct}%` }} />
                        </div>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: "11.5px",
                            color: "var(--text-muted)",
                            marginBottom: "12px"
                          }}
                        >
                          <span>
                            {enrolledIds.length > 0
                              ? `${completed.length} of ${total} lessons`
                              : "Interactive syllabus preview"}
                          </span>
                          <strong style={{ color: "var(--brand-primary)" }}>{pct}%</strong>
                        </div>
                        <div className="hero-live-lessons">
                          {activeCourse.lessons.slice(0, 3).map((lesson, idx) => {
                            const done = enrolledIds.length > 0 ? completed.includes(idx) : idx < 2;
                            return (
                              <div key={lesson} className={`hero-lesson-pill ${done ? "done" : ""}`}>
                                <span
                                  style={{
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap",
                                    paddingRight: "8px"
                                  }}
                                >
                                  {lesson}
                                </span>
                                <span
                                  style={{
                                    fontSize: "11px",
                                    fontWeight: 700,
                                    color: done ? "var(--brand-emerald)" : "var(--text-muted)"
                                  }}
                                >
                                  {done ? "Done" : "Next"}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                        <a
                          href={`course.html?id=${encodeURIComponent(activeCourse.id)}`}
                          className="btn btn-primary w-100"
                          onClick={(e) => handleLink(e, `course.html?id=${encodeURIComponent(activeCourse.id)}`)}
                        >
                          {enrolledIds.length > 0 ? "Continue Learning →" : "Preview Course →"}
                        </a>
                      </div>
                    </div>

                    <div className="hero-float-wrap-2" data-mouse-depth="22">
                      <div className="hero-float-card hero-sub-card-2">
                        <div className="float-icon-box emerald">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                            <polyline points="22 4 12 14.01 9 11.01" />
                          </svg>
                        </div>
                        <div>
                          <div style={{ fontSize: "13px", fontWeight: 700 }}>Structured Milestones</div>
                          <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>Syncs automatically in browser</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Animated Count-Up Metrics Band */}
        <section className="metrics-band">
          <div className="container-fluid px-3 px-md-4 px-xl-5">
            <div className="row g-3" data-reveal-stagger="80">
              <div className="col-6 col-xl-3">
                <div className="metric-card" data-reveal="fade-up" data-tilt="">
                  <div className="metric-value" data-count-to="8" data-count-suffix="+">
                    8+
                  </div>
                  <div className="metric-label">Curated Self-Paced Courses</div>
                </div>
              </div>
              <div className="col-6 col-xl-3">
                <div className="metric-card" data-reveal="fade-up" data-tilt="">
                  <div className="metric-value" data-count-to="32">
                    32
                  </div>
                  <div className="metric-label">Actionable Video &amp; Lab Modules</div>
                </div>
              </div>
              <div className="col-6 col-xl-3">
                <div className="metric-card" data-reveal="fade-up" data-tilt="">
                  <div className="metric-value" data-count-to="3">
                    3
                  </div>
                  <div className="metric-label">Guided Career Learning Paths</div>
                </div>
              </div>
              <div className="col-6 col-xl-3">
                <div className="metric-card" data-reveal="fade-up" data-tilt="">
                  <div className="metric-value" data-count-to="4.8" data-count-decimals="1" data-count-suffix=" ★">
                    4.8 ★
                  </div>
                  <div className="metric-label">Average Course Quality</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scroll-Linked Storytelling: How Sense Works */}
        <section className="section-pad" data-scroll-container="">
          <div className="container-fluid px-3 px-md-4 px-xl-5">
            <div className="row g-4 g-xl-5 align-items-start">
              <div className="col-12 col-lg-5">
                <div className="story-sticky" data-reveal="fade-right">
                  <span className="section-tag">How Sense Works</span>
                  <h2 className="h2 fw-bold mb-3">Built for focus, designed to keep you moving forward.</h2>
                  <p className="text-secondary mb-4" style={{ lineHeight: 1.7 }}>
                    No overwhelming clutter or paywalls. Pick a track, follow clear weekly modules, check off every lesson as you master it, and watch your progress compound across paths.
                  </p>
                  <a
                    href="courses.html"
                    className="btn btn-primary"
                    onClick={(e) => handleLink(e, "courses.html")}
                  >
                    Start Exploring Now
                  </a>
                </div>
              </div>

              <div className="col-12 col-lg-7">
                <div className="story-timeline">
                  <div className="story-progress-track">
                    <div className="story-progress-fill" data-scroll-line="" />
                  </div>

                  <article className="story-step" data-reveal="fade-left">
                    <div className="step-num">STEP 01</div>
                    <h3 className="h5 fw-bold mb-2">Choose Your Discipline or Career Path</h3>
                    <p className="text-secondary mb-0">
                      Browse courses by category and difficulty, or follow a curated Learning Path combining complementary skills from foundations to mastery.
                    </p>
                  </article>

                  <article className="story-step" data-reveal="fade-left" data-reveal-delay="80">
                    <div className="step-num">STEP 02</div>
                    <h3 className="h5 fw-bold mb-2">Enroll in One Click &amp; Set Daily Goals</h3>
                    <p className="text-secondary mb-0">
                      Open your Profile dropdown inside the sidebar anytime to configure your daily study target, track focus, and light/dark workspace theme.
                    </p>
                  </article>

                  <article className="story-step" data-reveal="fade-left" data-reveal-delay="140">
                    <div className="step-num">STEP 03</div>
                    <h3 className="h5 fw-bold mb-2">Check Off Lessons &amp; Track Mastery</h3>
                    <p className="text-secondary mb-0">
                      Every completed lesson updates your circular progress ring, path completion meter, and My Learning dashboard in real time.
                    </p>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic Category Showcase */}
        <section className="section-pad pt-2">
          <div className="container-fluid px-3 px-md-4 px-xl-5">
            <div className="text-center mx-auto mb-4" style={{ maxWidth: "640px" }} data-reveal="fade-up">
              <span className="section-tag">Explore Disciplines</span>
              <h2 className="h2 fw-bold mb-2">Four High-Impact Tracks</h2>
              <p className="text-secondary">Jump straight into the domain that aligns with your goals.</p>
            </div>

            <div className="row g-3 g-md-4" data-reveal-stagger="80">
              <div className="col-12 col-sm-6 col-xl-3">
                <a
                  href="courses.html?category=Computer%20Science"
                  className="cat-card"
                  data-tilt=""
                  data-reveal="fade-up"
                  onClick={(e) => handleLink(e, "courses.html?category=Computer%20Science")}
                >
                  <div className="cat-icon banner-cs">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" />
                    </svg>
                  </div>
                  <h3 className="h5 fw-bold mb-2">Computer Science</h3>
                  <p>HTML, CSS, JavaScript, and Python fundamentals from zero to building real projects.</p>
                  <div className="cat-footer">
                    <span data-cat-count="Computer Science">{countByCat("Computer Science")}</span>
                    <span>Explore &rarr;</span>
                  </div>
                </a>
              </div>

              <div className="col-12 col-sm-6 col-xl-3">
                <a
                  href="courses.html?category=Data%20Science"
                  className="cat-card"
                  data-tilt=""
                  data-reveal="fade-up"
                  onClick={(e) => handleLink(e, "courses.html?category=Data%20Science")}
                >
                  <div className="cat-icon banner-ds">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <line x1="18" y1="20" x2="18" y2="10" />
                      <line x1="12" y1="20" x2="12" y2="4" />
                      <line x1="6" y1="20" x2="6" y2="14" />
                    </svg>
                  </div>
                  <h3 className="h5 fw-bold mb-2">Data Science</h3>
                  <p>SQL querying, clean data storytelling, and supervised machine learning intuition.</p>
                  <div className="cat-footer">
                    <span data-cat-count="Data Science">{countByCat("Data Science")}</span>
                    <span>Explore &rarr;</span>
                  </div>
                </a>
              </div>

              <div className="col-12 col-sm-6 col-xl-3">
                <a
                  href="courses.html?category=Business"
                  className="cat-card"
                  data-tilt=""
                  data-reveal="fade-up"
                  onClick={(e) => handleLink(e, "courses.html?category=Business")}
                >
                  <div className="cat-icon banner-biz">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    </svg>
                  </div>
                  <h3 className="h5 fw-bold mb-2">Business</h3>
                  <p>Agile project leadership, milestones, SEO fundamentals, and campaign metrics.</p>
                  <div className="cat-footer">
                    <span data-cat-count="Business">{countByCat("Business")}</span>
                    <span>Explore &rarr;</span>
                  </div>
                </a>
              </div>

              <div className="col-12 col-sm-6 col-xl-3">
                <a
                  href="courses.html?category=Design"
                  className="cat-card"
                  data-tilt=""
                  data-reveal="fade-up"
                  onClick={(e) => handleLink(e, "courses.html?category=Design")}
                >
                  <div className="cat-icon banner-des">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <circle cx="13.5" cy="6.5" r=".5" />
                      <circle cx="17.5" cy="10.5" r=".5" />
                      <circle cx="8.5" cy="7.5" r=".5" />
                      <circle cx="6.5" cy="12.5" r=".5" />
                      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
                    </svg>
                  </div>
                  <h3 className="h5 fw-bold mb-2">Design</h3>
                  <p>UI/UX wireframing, visual hierarchy, color contrast, and inclusive web accessibility.</p>
                  <div className="cat-footer">
                    <span data-cat-count="Design">{countByCat("Design")}</span>
                    <span>Explore &rarr;</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Courses Preview */}
        <section className="section-pad pt-2">
          <div className="container-fluid px-3 px-md-4 px-xl-5">
            <div className="d-flex justify-content-between align-items-end flex-wrap gap-3 mb-4" data-reveal="fade-up">
              <div>
                <span className="section-tag">Featured Courses</span>
                <h2 className="h2 fw-bold mb-1">Start With Learner Favorites</h2>
                <p className="text-secondary mb-0">Enroll directly or inspect full syllabi and skill tags.</p>
              </div>
              <a
                href="courses.html"
                className="btn btn-outline"
                onClick={(e) => handleLink(e, "courses.html")}
              >
                View All 8 Courses &rarr;
              </a>
            </div>

            <div id="welcome-featured-courses" className="row g-4">
              {featured.map((c, idx) => (
                <CourseCard key={c.id} course={c} index={idx} colClass="col-12 col-md-6 col-xl-4" />
              ))}
            </div>
          </div>
        </section>

        {/* Dynamic Learner Outcomes Marquee */}
        <section className="marquee-section">
          <div className="container-fluid px-3 px-md-4 px-xl-5 mb-3" data-reveal="fade-up">
            <span className="section-tag">Learner Momentum</span>
            <h2 className="h4 fw-bold">Skills That Compound Every Week</h2>
          </div>
          <div className="marquee-wrapper">
            <div className="marquee-track">
              <article className="outcome-card">
                <p className="outcome-quote">
                  &ldquo;The structured 4-lesson format made Flexbox, Grid, and JS DOM events click in a single weekend.&rdquo;
                </p>
                <div className="outcome-author">
                  <span className="outcome-badge">RP</span>
                  <span>Riya Patel &middot; Web Foundation</span>
                </div>
              </article>
              <article className="outcome-card">
                <p className="outcome-quote">
                  &ldquo;Going from spreadsheet cleaning straight into SQL queries and regression models felt seamless.&rdquo;
                </p>
                <div className="outcome-author">
                  <span className="outcome-badge">DK</span>
                  <span>David Kim &middot; Data &amp; ML Path</span>
                </div>
              </article>
              <article className="outcome-card">
                <p className="outcome-quote">
                  &ldquo;Accessibility habits + UI hierarchy transformed how I design buttons, focus rings, and forms.&rdquo;
                </p>
                <div className="outcome-author">
                  <span className="outcome-badge">AL</span>
                  <span>Ananya Rao &middot; Product Design</span>
                </div>
              </article>
              <article className="outcome-card">
                <p className="outcome-quote">
                  &ldquo;Setting a 30 min/day target and watching my Learning Path percentage climb keeps me consistent.&rdquo;
                </p>
                <div className="outcome-author">
                  <span className="outcome-badge">MJ</span>
                  <span>Marcus Jones &middot; Business Track</span>
                </div>
              </article>

              <article className="outcome-card" aria-hidden="true">
                <p className="outcome-quote">
                  &ldquo;The structured 4-lesson format made Flexbox, Grid, and JS DOM events click in a single weekend.&rdquo;
                </p>
                <div className="outcome-author">
                  <span className="outcome-badge">RP</span>
                  <span>Riya Patel &middot; Web Foundation</span>
                </div>
              </article>
              <article className="outcome-card" aria-hidden="true">
                <p className="outcome-quote">
                  &ldquo;Going from spreadsheet cleaning straight into SQL queries and regression models felt seamless.&rdquo;
                </p>
                <div className="outcome-author">
                  <span className="outcome-badge">DK</span>
                  <span>David Kim &middot; Data &amp; ML Path</span>
                </div>
              </article>
              <article className="outcome-card" aria-hidden="true">
                <p className="outcome-quote">
                  &ldquo;Accessibility habits + UI hierarchy transformed how I design buttons, focus rings, and forms.&rdquo;
                </p>
                <div className="outcome-author">
                  <span className="outcome-badge">AL</span>
                  <span>Ananya Rao &middot; Product Design</span>
                </div>
              </article>
              <article className="outcome-card" aria-hidden="true">
                <p className="outcome-quote">
                  &ldquo;Setting a 30 min/day target and watching my Learning Path percentage climb keeps me consistent.&rdquo;
                </p>
                <div className="outcome-author">
                  <span className="outcome-badge">MJ</span>
                  <span>Marcus Jones &middot; Business Track</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Parallax Final CTA */}
        <section className="section-pad">
          <div className="container-fluid px-3 px-md-4 px-xl-5">
            <div data-parallax="-0.06">
              <div className="cta-card" data-reveal="zoom-in">
                <h2>Ready to Build Your Next Skill?</h2>
                <p>Jump into the full catalog or pick a step-by-step Learning Path tailored to your career goals.</p>
                <div className="d-flex justify-content-center flex-wrap gap-3">
                  <a
                    href="courses.html"
                    className="btn btn-lg btn-white"
                    onClick={(e) => handleLink(e, "courses.html")}
                  >
                    Browse All Courses
                  </a>
                  <a
                    href="paths.html"
                    className="btn btn-lg btn-white-outline"
                    onClick={(e) => handleLink(e, "paths.html")}
                  >
                    Explore Learning Paths
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
