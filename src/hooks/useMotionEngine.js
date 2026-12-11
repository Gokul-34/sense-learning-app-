import { useEffect } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useMotionEngine(deps = []) {
  useEffect(() => {
    const reduced = prefersReducedMotion();
    let scrollTicking = false;
    const cleanups = [];

    const updateScrollEffects = () => {
      scrollTicking = false;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const navbar = document.querySelector(".sense-navbar");
      if (navbar) {
        navbar.classList.toggle("scrolled", scrollY > 18);
      }

      if (reduced) return;
      const vh = window.innerHeight || 800;

      document.querySelectorAll("[data-parallax]").forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0.15");
        const speedX = parseFloat(el.dataset.parallaxX || "0");
        const rot = parseFloat(el.dataset.parallaxRotate || "0");
        const rect = el.getBoundingClientRect();
        const centerOffset = rect.top + rect.height / 2 - vh / 2;
        const moveY = Math.max(-140, Math.min(140, centerOffset * speed));
        const moveX = Math.max(-100, Math.min(100, centerOffset * speedX));
        const rotateDeg = rot ? Math.max(-18, Math.min(18, (centerOffset / vh) * rot)) : 0;

        el.style.transform = `translate3d(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px, 0)${
          rot ? ` rotate(${rotateDeg.toFixed(2)}deg)` : ""
        }`;
      });

      document.querySelectorAll("[data-scroll-line]").forEach((line) => {
        const container = line.closest("[data-scroll-container]") || line.parentElement;
        if (!container) return;
        const rect = container.getBoundingClientRect();
        const total = rect.height;
        const scrolledIn = vh * 0.65 - rect.top;
        const ratio = total > 0 ? Math.min(1, Math.max(0.08, scrolledIn / total)) : 1;
        line.style.transform = `scaleY(${ratio.toFixed(4)})`;
      });
    };

    const requestScrollUpdate = () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollEffects);
      }
    };

    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate, { passive: true });
    cleanups.push(() => {
      window.removeEventListener("scroll", requestScrollUpdate);
      window.removeEventListener("resize", requestScrollUpdate);
    });

    // Mouse parallax scenes
    if (!reduced) {
      document.querySelectorAll("[data-mouse-scene]").forEach((scene) => {
        const onMove = (e) => {
          const rect = scene.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          scene.querySelectorAll("[data-mouse-depth]").forEach((layer) => {
            const depth = parseFloat(layer.dataset.mouseDepth || "16");
            layer.style.transform = `translate3d(${(nx * depth).toFixed(1)}px, ${(ny * depth).toFixed(1)}px, 0)`;
          });
        };
        const onLeave = () => {
          scene.querySelectorAll("[data-mouse-depth]").forEach((layer) => {
            layer.style.transform = "translate3d(0, 0, 0)";
          });
        };
        scene.addEventListener("mousemove", onMove);
        scene.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          scene.removeEventListener("mousemove", onMove);
          scene.removeEventListener("mouseleave", onLeave);
        });
      });

      // 3D Tilt & Spotlight Cards
      document.querySelectorAll("[data-tilt]").forEach((card) => {
        const onMove = (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const px = (x / rect.width) * 100;
          const py = (y / rect.height) * 100;
          const rx = ((y / rect.height) - 0.5) * -7;
          const ry = ((x / rect.width) - 0.5) * 7;

          card.style.setProperty("--mx", `${px.toFixed(1)}%`);
          card.style.setProperty("--my", `${py.toFixed(1)}%`);
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        };
        const onLeave = () => {
          card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
        };
        card.addEventListener("mousemove", onMove);
        card.addEventListener("mouseleave", onLeave);
        cleanups.push(() => {
          card.removeEventListener("mousemove", onMove);
          card.removeEventListener("mouseleave", onLeave);
        });
      });
    }

    // Stagger children delays
    document.querySelectorAll("[data-reveal-stagger]").forEach((group) => {
      const step = Number(group.dataset.revealStagger || 70);
      group.querySelectorAll("[data-reveal]").forEach((child, idx) => {
        if (!child.dataset.revealDelay) {
          child.dataset.revealDelay = String(Math.min(idx * step, 420));
        }
      });
    });

    // Scroll Reveal Observer
    const revealItems = document.querySelectorAll("[data-reveal]");
    let revealObserver = null;
    const timers = [];

    if (reduced || typeof IntersectionObserver === "undefined") {
      revealItems.forEach((el) => el.classList.add("is-visible"));
    } else if (revealItems.length > 0) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const delay = Number(el.dataset.revealDelay || 0);
            if (delay > 0) el.style.transitionDelay = `${delay}ms`;
            el.classList.add("is-visible");
            revealObserver.unobserve(el);
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
      );

      const vh = window.innerHeight || 800;
      revealItems.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96) {
          const delay = Number(el.dataset.revealDelay || 0);
          timers.push(
            setTimeout(() => {
              el.classList.add("is-visible");
            }, Math.min(delay, 320))
          );
        } else {
          revealObserver.observe(el);
        }
      });
    }

    // Animated Counters Observer
    const counterItems = document.querySelectorAll("[data-count-to]");
    let counterObserver = null;
    const animateCounter = (el) => {
      if (el.dataset.counted === "1") return;
      el.dataset.counted = "1";
      const target = parseFloat(el.dataset.countTo || "0");
      const suffix = el.dataset.countSuffix || "";
      const prefix = el.dataset.countPrefix || "";
      const decimals = Number(el.dataset.countDecimals || 0);

      if (reduced) {
        el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
        return;
      }

      const duration = 1150;
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = target * eased;
        el.textContent = `${prefix}${current.toFixed(decimals)}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
        else el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
      };
      requestAnimationFrame(tick);
    };

    if (reduced || typeof IntersectionObserver === "undefined") {
      counterItems.forEach(animateCounter);
    } else if (counterItems.length > 0) {
      counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.25 }
      );
      counterItems.forEach((el) => counterObserver.observe(el));
    }

    requestScrollUpdate();

    return () => {
      cleanups.forEach((fn) => fn());
      timers.forEach((id) => clearTimeout(id));
      if (revealObserver) revealObserver.disconnect();
      if (counterObserver) counterObserver.disconnect();
    };
  }, deps);
}
