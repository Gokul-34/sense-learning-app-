import React from "react";
import { useApp } from "../context/AppContext";

export default function Footer() {
  const { navigateTo } = useApp();

  const handleLink = (e, href) => {
    e.preventDefault();
    navigateTo(href);
  };

  return (
    <footer className="site-footer">
      <div className="container-fluid px-3 px-md-4 px-xl-5 d-flex justify-content-between align-items-center flex-wrap gap-3">
        <div className="footer-brand">
          <strong>Sense</strong> &mdash; Modern self-paced online learning platform.
        </div>
        <div className="footer-links d-flex flex-wrap gap-3">
          <a href="index.html" onClick={(e) => handleLink(e, "index.html")}>
            Welcome
          </a>
          <a href="courses.html" onClick={(e) => handleLink(e, "courses.html")}>
            Browse Courses
          </a>
          <a href="paths.html" onClick={(e) => handleLink(e, "paths.html")}>
            Learning Paths
          </a>
          <a href="my-learning.html" onClick={(e) => handleLink(e, "my-learning.html")}>
            My Learning
          </a>
          <a href="ai-studio.html" onClick={(e) => handleLink(e, "ai-studio.html")}>
            AI Studio
          </a>
        </div>
      </div>
    </footer>
  );
}
