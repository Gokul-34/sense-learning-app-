import React from "react";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const {
    route,
    navigateTo,
    searchInput,
    setSearchInput,
    sidebarCollapsed,
    setSidebarCollapsed,
    sidebarMobileOpen,
    setSidebarMobileOpen
  } = useApp();

  const handleSidebarToggle = () => {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 992;
    if (isMobile) {
      setSidebarMobileOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = searchInput.trim();
    if (route.page === "courses") {
      const catalog = document.getElementById("catalog");
      if (catalog) catalog.scrollIntoView({ behavior: "smooth" });
    } else {
      const target = query ? `courses.html?q=${encodeURIComponent(query)}` : "courses.html";
      navigateTo(target);
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    navigateTo("index.html");
  };

  const isExpanded =
    typeof window !== "undefined" && window.innerWidth < 992
      ? sidebarMobileOpen
      : !sidebarCollapsed;

  return (
    <header className="sense-navbar sticky-top">
      <div className="container-fluid ps-2 pe-3 ps-md-3 pe-md-4 d-flex align-items-center justify-content-between flex-wrap gap-3">
        <div className="d-flex align-items-center gap-2 gap-sm-3">
          <button
            type="button"
            id="sidebar-toggle-btn"
            className="sidebar-toggle-btn"
            aria-label="Toggle navigation sidebar"
            aria-expanded={String(isExpanded)}
            onClick={handleSidebarToggle}
          >
            <span className="hamburger-lines">
              <span />
              <span />
              <span />
            </span>
          </button>

          <a
            href="index.html"
            className="sense-logo"
            aria-label="Sense Home"
            onClick={handleLogoClick}
          >
            <span className="sense-logo-word">Sense</span>
          </a>
        </div>

        <form id="search-form" className="search-bar flex-grow-1" onSubmit={handleSearchSubmit}>
          <span className="search-icon">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>
          <input
            type="text"
            id="search-input"
            placeholder="Search courses, skills..."
            aria-label="Search courses"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <span className="search-kbd">/</span>
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>
      </div>
    </header>
  );
}
