/* ==========================================================================
   Sense Learning Platform — Hash Router, Global Events & Bootstrap
   ========================================================================== */

(function () {
  function parseHash() {
    const raw = window.location.hash || "#/";
    const withoutHash = raw.startsWith("#") ? raw.slice(1) : raw;
    const [pathPart, queryPart] = withoutHash.split("?");
    const path = pathPart || "/";
    const params = {};
    if (queryPart) {
      new URLSearchParams(queryPart).forEach((val, key) => {
        params[key] = val;
      });
    }
    const segments = path.split("/").filter(Boolean);
    return { path, segments, params };
  }

  function updateActiveNav(routeName) {
    document.querySelectorAll(".header-right .nav-link").forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("data-nav") === routeName);
    });

    const isBusiness = routeName === "enterprise";
    const isUni = routeName === "degrees";
    document.querySelectorAll(".utility-link").forEach((u) => {
      const aud = u.getAttribute("data-audience");
      const active =
        (isBusiness && (aud === "businesses" || aud === "governments")) ||
        (isUni && aud === "universities") ||
        (!isBusiness && !isUni && aud === "individuals");
      u.classList.toggle("is-active", active);
    });
  }

  function renderRoute() {
    SensePlayer.clearTimer();
    const { segments, params } = parseHash();
    const head = segments[0] || "";

    if (head === "browse") {
      updateActiveNav("browse");
      SensePages.renderBrowse(params);
    } else if (head === "course" && segments[1]) {
      updateActiveNav("browse");
      SensePages.renderCourseDetail(segments[1]);
    } else if (head === "learn" && segments[1]) {
      updateActiveNav("my-learning");
      SensePlayer.renderClassroom(segments[1], segments[2] || null);
    } else if (head === "my-learning") {
      updateActiveNav("my-learning");
      SensePages.renderMyLearning(params);
    } else if (head === "degrees") {
      updateActiveNav("degrees");
      SensePages.renderDegrees();
    } else if (head === "careers") {
      updateActiveNav("careers");
      SensePages.renderCareers();
    } else if (head === "enterprise") {
      updateActiveNav("enterprise");
      SensePages.renderEnterprise();
    } else {
      updateActiveNav("");
      SensePages.renderHome();
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function bindGlobalEvents() {
    // Delegate global buttons, cards, and modal triggers
    document.addEventListener("click", (e) => {
      const actionEl = e.target.closest("[data-action]");
      if (actionEl) {
        const action = actionEl.getAttribute("data-action");
        if (action === "open-login") {
          SenseUI.openAuthModal("login");
          return;
        }
        if (action === "open-signup") {
          SenseUI.openAuthModal("signup");
          return;
        }
        if (action === "open-plus") {
          e.preventDefault();
          SenseUI.openPlusModal();
          return;
        }
        if (action === "close-modal") {
          SenseUI.closeModal();
          return;
        }
        if (action === "show-toast") {
          SenseUI.showToast(actionEl.getAttribute("data-message") || "Done", "info");
          return;
        }
        if (action === "toggle-save") {
          e.stopPropagation();
          const cid = actionEl.getAttribute("data-course-id");
          const saved = SenseState.toggleSave(cid);
          actionEl.classList.toggle("is-saved", saved);
          const svg = actionEl.querySelector("svg");
          if (svg) svg.setAttribute("fill", saved ? "currentColor" : "none");
          SenseUI.showToast(saved ? "Saved to your list" : "Removed from saved list");
          return;
        }
      }

      // Navigate when clicking a course card (excluding interactive child links/buttons)
      const card = e.target.closest("[data-course-card]");
      if (card && !e.target.closest("button") && !e.target.closest("a")) {
        const cid = card.getAttribute("data-course-card");
        window.location.hash = `#/course/${cid}`;
        return;
      }

      // Close modal on backdrop click
      if (e.target.id === "modal-backdrop") {
        SenseUI.closeModal();
      }
    });

    // Keyboard activation for course cards & Escape to close modals/menus
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        SenseUI.closeModal();
        const menu = document.getElementById("explore-megamenu");
        const btn = document.getElementById("explore-btn");
        if (menu && !menu.hidden) {
          menu.hidden = true;
          btn?.setAttribute("aria-expanded", "false");
        }
        const auto = document.getElementById("search-autocomplete");
        if (auto && !auto.hidden) auto.hidden = true;
      }
      if (e.key === "Enter" && document.activeElement?.hasAttribute("data-course-card")) {
        const cid = document.activeElement.getAttribute("data-course-card");
        window.location.hash = `#/course/${cid}`;
      }
    });

    // Mobile drawer toggle
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileDrawer = document.getElementById("mobile-drawer");
    mobileBtn?.addEventListener("click", () => {
      if (!mobileDrawer) return;
      const willOpen = mobileDrawer.hidden;
      mobileDrawer.hidden = !willOpen;
      mobileBtn.setAttribute("aria-expanded", String(willOpen));
    });
    mobileDrawer?.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        mobileDrawer.hidden = true;
        mobileBtn?.setAttribute("aria-expanded", "false");
      }
    });

    // Sync header auth and active page state when user/enrollment updates
    let lastUserKey = JSON.stringify(SenseState.get().user) + String(SenseState.get().isPlusMember);
    SenseState.subscribe((st) => {
      SenseUI.renderHeaderAuth();
      const nextUserKey = JSON.stringify(st.user) + String(st.isPlusMember);
      const { segments } = parseHash();
      const head = segments[0] || "";
      if (nextUserKey !== lastUserKey) {
        lastUserKey = nextUserKey;
        if (head !== "learn") renderRoute();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    SenseUI.initExploreMenu();
    SenseUI.initHeaderSearch();
    SenseUI.renderHeaderAuth();
    bindGlobalEvents();
    window.addEventListener("hashchange", renderRoute);
    renderRoute();
  });
})();
