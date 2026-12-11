import React, { useEffect, useMemo, useState } from "react";
import { useApp } from "../context/AppContext";
import { COURSES } from "../data/courses";
import { useMotionEngine } from "../hooks/useMotionEngine";
import CourseCard from "../components/CourseCard";
import Footer from "../components/Footer";

const CATEGORIES = ["All", "Computer Science", "Data Science", "Business", "Design"];

function parseWeeks(str) {
  const num = parseInt(str, 10);
  return Number.isNaN(num) ? 99 : num;
}

export default function CoursesPage() {
  const { route, navigateTo, searchInput, setSearchInput } = useApp();

  const [activeCategory, setActiveCategory] = useState(() => route.params.get("category") || "All");
  const [activeLevel, setActiveLevel] = useState("All");
  const [activeSort, setActiveSort] = useState("featured");

  useEffect(() => {
    const cat = route.params.get("category") || "All";
    setActiveCategory(cat);
  }, [route]);

  const filteredCourses = useMemo(() => {
    const q = searchInput.trim().toLowerCase();
    let list = COURSES.filter((course) => {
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
      list = [...list].sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
    } else if (activeSort === "duration") {
      list = [...list].sort((a, b) => parseWeeks(a.duration) - parseWeeks(b.duration));
    } else if (activeSort === "title") {
      list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    }
    return list;
  }, [activeCategory, activeLevel, activeSort, searchInput]);

  useMotionEngine([activeCategory, activeLevel, activeSort, searchInput]);

  const handleResetFilters = () => {
    setActiveCategory("All");
    setActiveLevel("All");
    setActiveSort("featured");
    setSearchInput("");
  };

  const suffix = filteredCourses.length === 1 ? "course" : "courses";

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-bg">
          <div className="bg-grid-pattern" data-parallax="0.1" />
          <div className="aurora-orb orb-1" style={{ width: "320px", height: "320px" }} data-parallax="-0.18" />
          <div className="aurora-orb orb-2" style={{ width: "280px", height: "280px" }} data-parallax="0.18" />
        </div>
        <div className="container-fluid px-3 px-md-4 px-xl-5 page-hero-inner d-flex justify-content-between align-items-end flex-wrap gap-3">
          <div data-reveal="fade-up">
            <div className="hero-breadcrumb">
              <a
                href="index.html"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo("index.html");
                }}
              >
                Welcome
              </a>
              <span>/</span>
              <span>Browse Courses</span>
            </div>
            <h1 className="h2 fw-bold mb-1">Browse Courses</h1>
            <p className="text-secondary mb-0">
              Simple, self-paced courses across programming, data science, business, and design.
            </p>
          </div>
          <div data-reveal="fade-left" data-reveal-delay="80">
            <a
              href="paths.html"
              className="btn btn-outline"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("paths.html");
              }}
            >
              Explore Guided Paths &rarr;
            </a>
          </div>
        </div>
      </section>

      <main className="container-fluid px-3 px-md-4 px-xl-5 page-body">
        <section id="catalog">
          <div
            className="catalog-toolbar d-flex justify-content-between align-items-center flex-wrap gap-3"
            data-reveal="fade-up"
          >
            <div id="category-filters" className="d-flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`pill ${activeCategory === cat ? "active" : ""}`}
                  data-category={cat}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="d-flex align-items-center gap-2 flex-wrap">
              <label htmlFor="level-filter" className="sr-only">
                Filter by level
              </label>
              <select
                id="level-filter"
                className="form-select form-select-sm w-auto"
                value={activeLevel}
                onChange={(e) => setActiveLevel(e.target.value)}
              >
                <option value="All">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
              </select>

              <label htmlFor="sort-filter" className="sr-only">
                Sort courses
              </label>
              <select
                id="sort-filter"
                className="form-select form-select-sm w-auto"
                value={activeSort}
                onChange={(e) => setActiveSort(e.target.value)}
              >
                <option value="featured">Sort: Featured</option>
                <option value="rating">Highest Rated</option>
                <option value="duration">Shortest Duration</option>
                <option value="title">Title (A-Z)</option>
              </select>
            </div>
          </div>

          <div className="mb-3">
            <p id="results-count" className="results-count mb-0">
              Showing {filteredCourses.length} {suffix}
            </p>
          </div>

          <div id="course-grid" className="row g-4">
            {filteredCourses.length === 0 ? (
              <div className="col-12">
                <div className="empty-state" data-reveal="zoom-in">
                  <h3>No matching courses found</h3>
                  <p>Try clearing a filter or searching for a different skill like Python, SQL, or Design.</p>
                  <button type="button" id="reset-filters-btn" className="btn btn-primary" onClick={handleResetFilters}>
                    Reset All Filters
                  </button>
                </div>
              </div>
            ) : (
              filteredCourses.map((course, idx) => <CourseCard key={course.id} course={course} index={idx} />)
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
