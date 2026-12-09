// ==========================================
// SENSE INTERACTIVE EFFECTS ENGINE
// Ported & upgraded from aj portfolio:
// - Startup "hello" write-on SVG preloader
// - Top glowing scroll progress bar + Lenis smooth scroll
// - Custom concentric fiery cursor + 3D card tilt + mouse spotlight
// - Scroll & mouse parallax layers + floating 3D badges
// - Fuzzy glitch canvas titles
// - 3D cylindrical pan carousel with inertia & mountain parallax
// - Animated ember constellation canvas + GPU Navier-Stokes fiery fluid trail
// - Gooey SVG footer fire generator
// ==========================================

(function () {
  "use strict";

  // ------------------------------------------
  // 1. STARTUP "HELLO" WRITE-ON ANIMATION
  // ------------------------------------------
  function initHelloStartup() {
    const preloader = document.getElementById("site-intro-preloader");
    const path = document.getElementById("hello-stroke-path");
    const container = document.querySelector(".hello-writer-container");
    if (!preloader || !path) return;

    let dismissed = false;
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);

    const length = path.getTotalLength ? path.getTotalLength() : 1800;
    path.style.strokeDasharray = String(length);
    path.style.strokeDashoffset = String(length);

    function dismissPreloader() {
      if (dismissed) return;
      dismissed = true;
      preloader.classList.add("fade-out");
      document.body.style.overflow = "";
      if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.refresh();
      }
      setTimeout(() => {
        if (preloader.parentNode) {
          preloader.parentNode.removeChild(preloader);
        }
      }, 750);
    }

    // Allow instant skip on click
    preloader.addEventListener("click", dismissPreloader);

    if (typeof gsap !== "undefined") {
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.65,
        ease: "power2.inOut",
        delay: 0.15,
        onStart: () => {
          if (container) container.classList.add("glowing");
        },
        onComplete: () => {
          gsap.to(path, {
            strokeWidth: 14,
            duration: 0.22,
            yoyo: true,
            repeat: 1,
            ease: "power1.inOut"
          });
          setTimeout(dismissPreloader, 350);
        }
      });
    } else {
      if (container) container.classList.add("glowing");
      path.classList.add("css-animate");
      setTimeout(dismissPreloader, 2100);
    }

    // Guaranteed watchdog fallback
    setTimeout(dismissPreloader, 2700);
  }

  // ------------------------------------------
  // 2. DARK (FIERY) / LIGHT THEME CONTROLLER
  // ------------------------------------------
  const THEME_KEY = "sense_theme";
  let currentTheme = "dark";
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") currentTheme = saved;
  } catch (e) {}

  document.documentElement.setAttribute("data-theme", currentTheme);

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
    window.dispatchEvent(new CustomEvent("themechange", { detail: { theme } }));
  }

  function initThemeToggle() {
    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;
    toggleBtn.addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  // ------------------------------------------
  // 3. LENIS SMOOTH SCROLL & SCROLL PROGRESS
  // ------------------------------------------
  let lenis = null;

  function initSmoothScroll() {
    const progressBar = document.getElementById("scroll-progress");
    const scrollToBottomBtn = document.getElementById("scroll-to-bottom");
    const bottomArrowIcon = scrollToBottomBtn ? scrollToBottomBtn.querySelector(".scroll-arrow-icon") : null;
    const bottomArrowLabel = scrollToBottomBtn ? scrollToBottomBtn.querySelector(".scroll-arrow-label") : null;

    function updateProgress(scrollPos) {
      const scrollTop = typeof scrollPos === "number" ? scrollPos : (window.scrollY || document.documentElement.scrollTop || 0);
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

      if (progressBar) {
        progressBar.style.width = Math.min(100, Math.max(0, progress)) + "%";
      }

      if (scrollToBottomBtn && bottomArrowIcon) {
        if (progress > 85) {
          bottomArrowIcon.style.transform = "rotate(180deg)";
          if (bottomArrowLabel) bottomArrowLabel.textContent = "Top";
        } else {
          bottomArrowIcon.style.transform = "rotate(0deg)";
          if (bottomArrowLabel) bottomArrowLabel.textContent = "Bottom";
        }
      }
    }

    if (typeof Lenis !== "undefined") {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.0,
        infinite: false
      });

      window.lenis = lenis;

      if (typeof ScrollTrigger !== "undefined" && typeof gsap !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((time) => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(500, 33);
      } else {
        function raf(time) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
      }

      lenis.on("scroll", (e) => updateProgress(e.scroll));
      window.addEventListener("resize", () => lenis.resize(), { passive: true });
    } else {
      window.addEventListener("scroll", () => updateProgress(), { passive: true });
      window.addEventListener("resize", () => updateProgress(), { passive: true });
    }

    updateProgress();

    if (scrollToBottomBtn) {
      scrollToBottomBtn.addEventListener("click", (e) => {
        e.preventDefault();
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const currentScroll = window.scrollY || window.pageYOffset || 0;
        const isNearBottom = scrollHeight > 0 && currentScroll / scrollHeight > 0.85;
        const targetY = isNearBottom ? 0 : scrollHeight;

        if (lenis) {
          lenis.scrollTo(targetY, { duration: 2.2 });
        } else {
          window.scrollTo({ top: targetY, behavior: "smooth" });
        }
      });
    }

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (!targetId || targetId === "#") return;
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          if (lenis) {
            lenis.scrollTo(targetEl, { offset: -74, duration: 1.4 });
          } else {
            targetEl.scrollIntoView({ behavior: "smooth" });
          }
        }
      });
    });
  }

  // ------------------------------------------
  // 4. CUSTOM CONCENTRIC CURSOR (From aj)
  // ------------------------------------------
  function initCustomCursor() {
    const dot = document.querySelector(".custom-cursor-dot");
    const ring = document.querySelector(".custom-cursor-ring");
    if (!dot || !ring) return;

    const isFinePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    let enabled = false;
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let lastRingX = -9999;
    let lastRingY = -9999;

    window.addEventListener(
      "mousemove",
      (e) => {
        if (!enabled) {
          enabled = true;
          document.body.classList.add("custom-cursor-enabled");
        }
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      document.body.classList.remove("custom-cursor-enabled");
      enabled = false;
    });

    function updateCursorRing() {
      if (!document.hidden && enabled) {
        ringX += (mouseX - ringX) * 0.22;
        ringY += (mouseY - ringY) * 0.22;

        if (Math.abs(ringX - lastRingX) > 0.15 || Math.abs(ringY - lastRingY) > 0.15) {
          ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%)`;
          lastRingX = ringX;
          lastRingY = ringY;
        }
      }
      requestAnimationFrame(updateCursorRing);
    }
    requestAnimationFrame(updateCursorRing);

    const interactiveSelectors = "a, button, input, select, textarea, label, .tilt-card, .pan-card, .pill, .lesson-item";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(interactiveSelectors)) {
        ring.classList.add("active");
      }
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(interactiveSelectors)) {
        ring.classList.remove("active");
      }
    });
  }

  // ------------------------------------------
  // 5. HERO MOUSE + SCROLL PARALLAX LAYERS
  // ------------------------------------------
  function initHeroParallax() {
    const hero = document.getElementById("hero-parallax");
    if (!hero) return;

    const mouseItems = hero.querySelectorAll("[data-parallax-mouse]");
    const scrollItems = hero.querySelectorAll("[data-parallax-scroll]");

    // Mouse parallax with smooth lerp
    let targetMX = 0;
    let targetMY = 0;
    let curMX = 0;
    let curMY = 0;

    window.addEventListener(
      "mousemove",
      (e) => {
        targetMX = (e.clientX / window.innerWidth) * 2 - 1;
        targetMY = (e.clientY / window.innerHeight) * 2 - 1;
      },
      { passive: true }
    );

    function tickMouseParallax() {
      if (!document.hidden) {
        curMX += (targetMX - curMX) * 0.08;
        curMY += (targetMY - curMY) * 0.08;

        const scrollY = window.scrollY || 0;
        const heroHeight = hero.offsetHeight || 700;
        const scrollRatio = Math.min(1.5, Math.max(-0.5, scrollY / heroHeight));

        mouseItems.forEach((el) => {
          const depth = parseFloat(el.dataset.parallaxMouse || "20");
          const sDepth = parseFloat(el.dataset.parallaxScroll || "0");
          const tx = curMX * depth;
          const ty = curMY * depth + scrollRatio * sDepth * 140;
          el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
        });

        scrollItems.forEach((el) => {
          if (el.hasAttribute("data-parallax-mouse")) return;
          const sDepth = parseFloat(el.dataset.parallaxScroll || "0.1");
          const ty = scrollRatio * sDepth * 120;
          el.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0)`;
        });
      }
      requestAnimationFrame(tickMouseParallax);
    }
    requestAnimationFrame(tickMouseParallax);

    // Split-line entrance via GSAP if available
    if (typeof gsap !== "undefined") {
      const splitLines = hero.querySelectorAll(".hero-split-line");
      if (splitLines.length > 0) {
        gsap.from(splitLines, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          stagger: 0.14,
          ease: "power3.out",
          delay: 0.2
        });
      }
    }
  }

  // ------------------------------------------
  // 6. FUZZY GLITCH CANVAS TITLES (From aj)
  // ------------------------------------------
  function initFuzzyTitles() {
    function initFuzzyCanvas(canvas) {
      let animationFrameId = null;
      let isCancelled = false;
      let isVisible = false;
      let isRunning = false;

      const text = canvas.dataset.text || "SENSE";
      const requestedSize = Number(canvas.dataset.fontSize || 52);
      const fontSize = window.innerWidth < 640 ? Math.min(requestedSize, 32) : requestedSize;
      const fontFamily = canvas.dataset.fontFamily || "Space Grotesk, sans-serif";
      const baseIntensity = Number(canvas.dataset.baseIntensity || 0.14);
      const hoverIntensity = Number(canvas.dataset.hoverIntensity || 0.48);

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () {
        if (isCancelled) return;

        const offscreen = document.createElement("canvas");
        const offCtx = offscreen.getContext("2d");
        if (!offCtx) return;

        const fontStr = `700 ${fontSize}px ${fontFamily}`;
        offCtx.font = fontStr;
        offCtx.textBaseline = "alphabetic";

        const metrics = offCtx.measureText(text);
        const left = metrics.actualBoundingBoxLeft || 0;
        const right = metrics.actualBoundingBoxRight || metrics.width;
        const ascent = metrics.actualBoundingBoxAscent || fontSize;
        const descent = metrics.actualBoundingBoxDescent || fontSize * 0.22;

        const textW = Math.ceil(left + right);
        const textH = Math.ceil(ascent + descent);
        const extraW = 12;
        const offW = textW + extraW;

        offscreen.width = Math.max(1, offW);
        offscreen.height = Math.max(1, textH);
        const xOffset = extraW / 2;

        function renderOffscreen() {
          const isLight = document.documentElement.getAttribute("data-theme") === "light";
          offCtx.clearRect(0, 0, offW, textH);
          offCtx.font = fontStr;
          offCtx.textBaseline = "alphabetic";
          const grad = offCtx.createLinearGradient(0, 0, offW, textH);
          if (isLight) {
            grad.addColorStop(0, "#1a0b07");
            grad.addColorStop(0.55, "#c2410c");
            grad.addColorStop(1, "#dc2626");
          } else {
            grad.addColorStop(0, "#ffffff");
            grad.addColorStop(0.55, "#ff9d1c");
            grad.addColorStop(1, "#ff4d00");
          }
          offCtx.fillStyle = grad;
          offCtx.fillText(text, xOffset - left, ascent);
        }

        renderOffscreen();
        window.addEventListener("themechange", renderOffscreen);

        const horizMargin = 26;
        canvas.width = offW + horizMargin * 2;
        canvas.height = textH;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.translate(horizMargin, 0);

        const fuzzRange = 22;
        let isHovering = false;

        function draw() {
          if (isCancelled || !isRunning) return;
          ctx.clearRect(-fuzzRange, -4, offW + 2 * fuzzRange, textH + 8);
          const intensity = isHovering ? hoverIntensity : baseIntensity;
          for (let j = 0; j < textH; j++) {
            const dx = Math.floor(intensity * (Math.random() - 0.5) * fuzzRange);
            ctx.drawImage(offscreen, 0, j, offW, 1, dx, j, offW, 1);
          }
          animationFrameId = requestAnimationFrame(draw);
        }

        function startLoop() {
          if (!isRunning && !isCancelled && isVisible) {
            isRunning = true;
            animationFrameId = requestAnimationFrame(draw);
          }
        }

        function stopLoop() {
          isRunning = false;
          if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = null;
          }
        }

        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              isVisible = entry.isIntersecting;
              if (isVisible) startLoop();
              else stopLoop();
            });
          },
          { threshold: 0.05 }
        );
        observer.observe(canvas);

        canvas.addEventListener("mouseenter", () => {
          isHovering = true;
        });
        canvas.addEventListener("mouseleave", () => {
          isHovering = false;
        });
      });
    }

    document.querySelectorAll("canvas.fuzzy-title").forEach(initFuzzyCanvas);
  }

  // ------------------------------------------
  // 7. 3D MAGNETIC TILT CARDS + MOUSE SPOTLIGHT
  // ------------------------------------------
  function initTiltCards(scope) {
    const root = scope || document;
    const cards = root.querySelectorAll(".tilt-card");

    cards.forEach((card) => {
      if (card.dataset.tiltBound === "1") return;
      card.dataset.tiltBound = "1";

      const inner = card.querySelector(".tilt-card-inner");
      const cardEl = card.querySelector(".card, .course-card, .detail-box, .syllabus-box, .learning-item, .path-card");
      const rotateAmp = parseFloat(card.dataset.rotateAmplitude || "8");
      const scaleOnHover = parseFloat(card.dataset.scale || "1.02");

      function handleMouseMove(e) {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const offsetX = e.clientX - rect.left - rect.width / 2;
        const offsetY = e.clientY - rect.top - rect.height / 2;
        const rotationX = (offsetY / (rect.height / 2)) * -rotateAmp;
        const rotationY = (offsetX / (rect.width / 2)) * rotateAmp;

        if (inner) {
          inner.style.transform = `rotateX(${rotationX.toFixed(2)}deg) rotateY(${rotationY.toFixed(2)}deg) scale(${scaleOnHover})`;
        }

        if (cardEl) {
          cardEl.style.setProperty("--x", `${e.clientX - rect.left}px`);
          cardEl.style.setProperty("--y", `${e.clientY - rect.top}px`);
        }
      }

      function handleMouseLeave() {
        if (inner) {
          inner.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
        }
        card.removeEventListener("mousemove", handleMouseMove);
      }

      card.addEventListener("mouseenter", () => {
        card.addEventListener("mousemove", handleMouseMove);
      });
      card.addEventListener("mouseleave", handleMouseLeave);
    });

    // Also bind direct card spotlight even without .tilt-card wrapper
    root.querySelectorAll(".course-card, .detail-box, .syllabus-box, .learning-item, .path-card").forEach((el) => {
      if (el.dataset.spotBound === "1") return;
      el.dataset.spotBound = "1";
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--x", `${e.clientX - rect.left}px`);
        el.style.setProperty("--y", `${e.clientY - rect.top}px`);
      });
    });
  }

  function animateCards(scope) {
    if (typeof gsap === "undefined") return;
    const root = scope || document;
    const targets = root.querySelectorAll(".tilt-card, .learning-item, .path-card");
    if (!targets.length) return;
    gsap.fromTo(
      targets,
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.55, stagger: 0.05, ease: "power2.out", clearProps: "transform,opacity" }
    );
  }

  // ------------------------------------------
  // 8. EMBER CONSTELLATION + MOUSE WEB (From aj)
  // ------------------------------------------
  function initEmberConstellation() {
    const canvas = document.getElementById("galaxy-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false, desynchronized: true });
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let mouseX = width / 2;
    let mouseY = height / 2;
    let baseGrad = null;

    function updateGradients() {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      baseGrad = ctx.createLinearGradient(0, 0, width, height);
      if (isLight) {
        baseGrad.addColorStop(0, "#faf4ef");
        baseGrad.addColorStop(0.5, "#f7ece3");
        baseGrad.addColorStop(1, "#f2e2d4");
      } else {
        baseGrad.addColorStop(0, "#070304");
        baseGrad.addColorStop(0.5, "#110506");
        baseGrad.addColorStop(1, "#060203");
      }
    }

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      updateGradients();
    }

    window.addEventListener("resize", resize);
    window.addEventListener("themechange", updateGradients);
    updateGradients();

    window.addEventListener(
      "mousemove",
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
      },
      { passive: true }
    );

    const orbs = [
      { x: width * 0.2, y: height * 0.25, radius: 310, vx: 0.22, vy: 0.14 },
      { x: width * 0.78, y: height * 0.68, radius: 340, vx: -0.18, vy: -0.15 }
    ];

    const numNodes = Math.min(28, Math.max(16, Math.floor((width * height) / 48000)));
    const nodes = [];
    for (let i = 0; i < numNodes; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35 - 0.12, // slight upward ember drift
        radius: Math.random() * 1.6 + 0.8
      });
    }

    function animate() {
      if (document.hidden) {
        requestAnimationFrame(animate);
        return;
      }

      const isLight = document.documentElement.getAttribute("data-theme") === "light";

      if (baseGrad) {
        ctx.fillStyle = baseGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // Floating fiery glow orbs
      for (let o = 0; o < orbs.length; o++) {
        const orb = orbs[o];
        orb.x += orb.vx;
        orb.y += orb.vy;
        if (orb.x < -100 || orb.x > width + 100) orb.vx = -orb.vx;
        if (orb.y < -100 || orb.y > height + 100) orb.vy = -orb.vy;

        const orbGrad = ctx.createRadialGradient(orb.x | 0, orb.y | 0, 10, orb.x | 0, orb.y | 0, orb.radius);
        orbGrad.addColorStop(0, isLight ? "rgba(234, 88, 12, 0.08)" : "rgba(255, 72, 0, 0.08)");
        orbGrad.addColorStop(1, "transparent");
        ctx.fillStyle = orbGrad;
        ctx.fillRect((orb.x - orb.radius) | 0, (orb.y - orb.radius) | 0, orb.radius * 2, orb.radius * 2);
      }

      // Interactive fiery radial mouse glow
      if (mouseX >= 0 && mouseY >= 0) {
        const mouseGrad = ctx.createRadialGradient(mouseX | 0, mouseY | 0, 0, mouseX | 0, mouseY | 0, 260);
        mouseGrad.addColorStop(0, isLight ? "rgba(234, 88, 12, 0.12)" : "rgba(255, 94, 20, 0.15)");
        mouseGrad.addColorStop(0.5, isLight ? "rgba(249, 115, 22, 0.04)" : "rgba(255, 166, 0, 0.05)");
        mouseGrad.addColorStop(1, "transparent");
        ctx.fillStyle = mouseGrad;
        ctx.fillRect((mouseX - 260) | 0, (mouseY - 260) | 0, 520, 520);
      }

      // Batched ember nodes & mouse constellation web
      ctx.beginPath();
      for (let i = 0; i < numNodes; i++) {
        const node = nodes[i];
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < 0) node.x = width;
        if (node.x > width) node.x = 0;
        if (node.y < 0) node.y = height;
        if (node.y > height) node.y = 0;

        ctx.moveTo(node.x + node.radius, node.y);
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);

        for (let j = i + 1; j < numNodes; j++) {
          const other = nodes[j];
          const dx = node.x - other.x;
          const dy = node.y - other.y;
          if (dx * dx + dy * dy < 16900) {
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(other.x, other.y);
          }
        }

        const mdx = node.x - mouseX;
        const mdy = node.y - mouseY;
        if (mdx * mdx + mdy * mdy < 28900) {
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(mouseX, mouseY);
        }
      }

      ctx.fillStyle = isLight ? "rgba(234, 88, 12, 0.55)" : "rgba(255, 157, 28, 0.72)";
      ctx.strokeStyle = isLight ? "rgba(234, 88, 12, 0.14)" : "rgba(255, 94, 20, 0.2)";
      ctx.lineWidth = 0.85;
      ctx.stroke();
      ctx.fill();

      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  }

  // ------------------------------------------
  // 9. GPU NAVIER-STOKES FIERY FLUID LENS (From aj)
  // ------------------------------------------
  function initFluidMouseTrail() {
    const canvas = document.getElementById("hero-fluid-interactive-canvas");
    if (!canvas) return;

    function start2DFallback() {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const sparks = [];
      let w = (canvas.width = window.innerWidth);
      let h = (canvas.height = window.innerHeight);

      window.addEventListener("resize", () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      });

      window.addEventListener(
        "mousemove",
        (e) => {
          for (let i = 0; i < 2; i++) {
            sparks.push({
              x: e.clientX + (Math.random() - 0.5) * 10,
              y: e.clientY + (Math.random() - 0.5) * 10,
              vx: (Math.random() - 0.5) * 1.6,
              vy: -Math.random() * 1.8 - 0.4,
              r: Math.random() * 16 + 10,
              life: 1
            });
          }
        },
        { passive: true }
      );

      function renderFallback() {
        ctx.clearRect(0, 0, w, h);
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.life -= 0.032;
          if (s.life <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r);
          g.addColorStop(0, `rgba(255, 196, 64, ${0.35 * s.life})`);
          g.addColorStop(0.5, `rgba(255, 68, 0, ${0.24 * s.life})`);
          g.addColorStop(1, "transparent");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        requestAnimationFrame(renderFallback);
      }
      requestAnimationFrame(renderFallback);
    }

    if (typeof THREE === "undefined") {
      start2DFallback();
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: true,
        premultipliedAlpha: false,
        powerPreference: "high-performance"
      });
    } catch (e) {
      start2DFallback();
      return;
    }

    const settings = {
      simResolution: 128,
      dyeResolution: 256,
      velocityDissipation: 0.955,
      dyeDissipation: 0.962,
      pressureIterations: 8,
      splatRadius: 0.00018,
      splatForce: 5400,
      revealSize: 3.4,
      edgeSoftness: 0.12,
      edgeWidth: 0.42
    };

    renderer.setPixelRatio(1);
    renderer.setClearColor(0x000000, 0);
    renderer.autoClear = false;

    const quadScene = new THREE.Scene();
    const quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const mainScene = new THREE.Scene();
    const mainCamera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    mainCamera.position.set(0, 0, 5);

    const texType = THREE.HalfFloatType || THREE.FloatType;
    const createRT = (w, h, filter) =>
      new THREE.WebGLRenderTarget(w, h, {
        minFilter: filter,
        magFilter: filter,
        format: THREE.RGBAFormat,
        type: texType,
        depthBuffer: false,
        stencilBuffer: false
      });

    const createDoubleFBO = (w, h, filter) => ({
      read: createRT(w, h, filter),
      write: createRT(w, h, filter),
      swap() {
        const temp = this.read;
        this.read = this.write;
        this.write = temp;
      }
    });

    const simW = settings.simResolution;
    const simH = settings.simResolution;
    const dyeW = settings.dyeResolution;
    const dyeH = settings.dyeResolution;

    const velocity = createDoubleFBO(simW, simH, THREE.LinearFilter);
    const pressure = createDoubleFBO(simW, simH, THREE.NearestFilter);
    const dye = createDoubleFBO(dyeW, dyeH, THREE.LinearFilter);
    const divergenceRT = createRT(simW, simH, THREE.NearestFilter);

    const simTexelSize = new THREE.Vector2(1 / simW, 1 / simH);
    const dyeTexelSize = new THREE.Vector2(1 / dyeW, 1 / dyeH);

    const vertexPassShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `;

    const vertexMeshShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    const advectionShader = `
      precision highp float;
      uniform sampler2D uVelocity;
      uniform sampler2D uSource;
      uniform vec2 uTexelSize;
      uniform float uDt;
      uniform float uDissipation;
      varying vec2 vUv;
      void main() {
        vec2 coord = vUv - uDt * texture2D(uVelocity, vUv).xy * uTexelSize;
        vec4 res = texture2D(uSource, coord);
        gl_FragColor = vec4(res.xyz * uDissipation, 1.0);
      }
    `;

    const splatShader = `
      precision highp float;
      uniform sampler2D uTarget;
      uniform float uAspectRatio;
      uniform vec2 uPoint;
      uniform vec3 uColor;
      uniform float uRadius;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv - uPoint;
        p.x *= uAspectRatio;
        vec3 splat = exp(-dot(p, p) / uRadius) * uColor;
        vec3 base = texture2D(uTarget, vUv).xyz;
        gl_FragColor = vec4(base + splat, 1.0);
      }
    `;

    const divergenceShader = `
      precision highp float;
      uniform sampler2D uVelocity;
      uniform vec2 uTexelSize;
      varying vec2 vUv;
      void main() {
        float L = texture2D(uVelocity, vUv - vec2(uTexelSize.x, 0.0)).x;
        float R = texture2D(uVelocity, vUv + vec2(uTexelSize.x, 0.0)).x;
        float T = texture2D(uVelocity, vUv + vec2(0.0, uTexelSize.y)).y;
        float B = texture2D(uVelocity, vUv - vec2(0.0, uTexelSize.y)).y;
        gl_FragColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
      }
    `;

    const pressureShader = `
      precision highp float;
      uniform sampler2D uPressure;
      uniform sampler2D uDivergence;
      uniform vec2 uTexelSize;
      varying vec2 vUv;
      void main() {
        float L = texture2D(uPressure, vUv - vec2(uTexelSize.x, 0.0)).x;
        float R = texture2D(uPressure, vUv + vec2(uTexelSize.x, 0.0)).x;
        float T = texture2D(uPressure, vUv + vec2(0.0, uTexelSize.y)).x;
        float B = texture2D(uPressure, vUv - vec2(0.0, uTexelSize.y)).x;
        float C = texture2D(uDivergence, vUv).x;
        gl_FragColor = vec4((L + R + B + T - C) * 0.25, 0.0, 0.0, 1.0);
      }
    `;

    const gradientSubShader = `
      precision highp float;
      uniform sampler2D uPressure;
      uniform sampler2D uVelocity;
      uniform vec2 uTexelSize;
      varying vec2 vUv;
      void main() {
        float L = texture2D(uPressure, vUv - vec2(uTexelSize.x, 0.0)).x;
        float R = texture2D(uPressure, vUv + vec2(uTexelSize.x, 0.0)).x;
        float T = texture2D(uPressure, vUv + vec2(0.0, uTexelSize.y)).x;
        float B = texture2D(uPressure, vUv - vec2(0.0, uTexelSize.y)).x;
        vec2 vel = texture2D(uVelocity, vUv).xy - vec2(R - L, T - B) * 0.5;
        gl_FragColor = vec4(vel, 0.0, 1.0);
      }
    `;

    const fireFluidShader = `
      precision highp float;
      uniform sampler2D uDye;
      uniform float uRevealSize;
      uniform float uEdgeSoftness;
      uniform float uEdgeWidth;
      varying vec2 vUv;
      void main() {
        float dyeVal = texture2D(uDye, vUv).r;
        float energy = clamp(dyeVal * uRevealSize, 0.0, 1.0);
        float alpha = smoothstep(uEdgeSoftness, uEdgeSoftness + uEdgeWidth, energy);
        vec3 crimson = vec3(0.88, 0.12, 0.04);
        vec3 orange = vec3(1.0, 0.42, 0.06);
        vec3 gold = vec3(1.0, 0.82, 0.25);
        vec3 fireCol = mix(crimson, orange, smoothstep(0.05, 0.45, energy));
        fireCol = mix(fireCol, gold, smoothstep(0.55, 0.95, energy));
        gl_FragColor = vec4(fireCol, alpha * 0.52);
      }
    `;

    const makePassMat = (frag, uniforms) =>
      new THREE.ShaderMaterial({
        vertexShader: vertexPassShader,
        fragmentShader: frag,
        uniforms,
        depthTest: false,
        depthWrite: false
      });

    const advectionMat = makePassMat(advectionShader, {
      uVelocity: { value: null },
      uSource: { value: null },
      uTexelSize: { value: simTexelSize },
      uDt: { value: 1.0 },
      uDissipation: { value: settings.velocityDissipation }
    });

    const splatMat = makePassMat(splatShader, {
      uTarget: { value: null },
      uAspectRatio: { value: 1.0 },
      uPoint: { value: new THREE.Vector2(0.5, 0.5) },
      uColor: { value: new THREE.Vector3(0, 0, 0) },
      uRadius: { value: settings.splatRadius }
    });

    const divergenceMat = makePassMat(divergenceShader, {
      uVelocity: { value: null },
      uTexelSize: { value: simTexelSize }
    });

    const pressureMat = makePassMat(pressureShader, {
      uPressure: { value: null },
      uDivergence: { value: null },
      uTexelSize: { value: simTexelSize }
    });

    const gradientSubMat = makePassMat(gradientSubShader, {
      uPressure: { value: null },
      uVelocity: { value: null },
      uTexelSize: { value: simTexelSize }
    });

    const maskMaterial = new THREE.ShaderMaterial({
      vertexShader: vertexMeshShader,
      fragmentShader: fireFluidShader,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uDye: { value: null },
        uRevealSize: { value: settings.revealSize },
        uEdgeSoftness: { value: settings.edgeSoftness },
        uEdgeWidth: { value: settings.edgeWidth }
      }
    });

    const quadMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), advectionMat);
    quadScene.add(quadMesh);

    const planeMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 1, 1), maskMaterial);
    mainScene.add(planeMesh);

    const renderPass = (mat, target) => {
      quadMesh.material = mat;
      renderer.setRenderTarget(target);
      renderer.render(quadScene, quadCamera);
    };

    const mouse = { x: 0.5, y: 0.5 };
    const prevMouse = { x: 0.5, y: 0.5 };
    let mouseHasMoved = false;
    let activeFrames = 0;
    let isClean = true;
    let animId = null;
    let width = 1;
    let height = 1;

    function wakeUp() {
      if (!animId && !document.hidden) {
        animId = requestAnimationFrame(animate);
      }
    }

    const onPointerMove = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      mouse.x = (clientX - rect.left) / rect.width;
      mouse.y = 1.0 - (clientY - rect.top) / rect.height;
      mouseHasMoved = true;
      activeFrames = 65;
      isClean = false;
      wakeUp();
    };

    window.addEventListener("pointermove", (e) => onPointerMove(e.clientX, e.clientY), { passive: true });
    window.addEventListener(
      "touchmove",
      (e) => {
        if (e.touches && e.touches.length > 0) {
          onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
        }
      },
      { passive: true }
    );

    const resize = () => {
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      renderer.setSize(width, height, false);
      const aspect = width / height;
      mainCamera.aspect = aspect;
      mainCamera.updateProjectionMatrix();
      const fovRad = (mainCamera.fov * Math.PI) / 180;
      const planeH = 2 * Math.tan(fovRad / 2) * mainCamera.position.z;
      planeMesh.scale.set(planeH * aspect, planeH, 1);
      activeFrames = 10;
      isClean = false;
      wakeUp();
    };

    window.addEventListener("resize", resize);
    resize();

    function step() {
      if (activeFrames <= 0 && !mouseHasMoved) {
        if (!isClean) {
          renderer.setRenderTarget(null);
          renderer.clear();
          isClean = true;
        }
        return;
      }

      activeFrames--;
      const aspect = width / height;

      if (mouseHasMoved) {
        const dx = mouse.x - prevMouse.x;
        const dy = mouse.y - prevMouse.y;
        if (dx * dx + dy * dy > 0.000001) {
          splatMat.uniforms.uTarget.value = velocity.read.texture;
          splatMat.uniforms.uAspectRatio.value = aspect;
          splatMat.uniforms.uPoint.value.set(mouse.x, mouse.y);
          splatMat.uniforms.uColor.value.set(dx * settings.splatForce, dy * settings.splatForce, 0.0);
          splatMat.uniforms.uRadius.value = settings.splatRadius;
          renderPass(splatMat, velocity.write);
          velocity.swap();

          splatMat.uniforms.uTarget.value = dye.read.texture;
          splatMat.uniforms.uColor.value.set(1.0, 1.0, 1.0);
          renderPass(splatMat, dye.write);
          dye.swap();
        }
        prevMouse.x = mouse.x;
        prevMouse.y = mouse.y;
        mouseHasMoved = false;
      }

      advectionMat.uniforms.uVelocity.value = velocity.read.texture;
      advectionMat.uniforms.uSource.value = velocity.read.texture;
      advectionMat.uniforms.uTexelSize.value = simTexelSize;
      advectionMat.uniforms.uDissipation.value = settings.velocityDissipation;
      renderPass(advectionMat, velocity.write);
      velocity.swap();

      advectionMat.uniforms.uVelocity.value = velocity.read.texture;
      advectionMat.uniforms.uSource.value = dye.read.texture;
      advectionMat.uniforms.uTexelSize.value = dyeTexelSize;
      advectionMat.uniforms.uDissipation.value = settings.dyeDissipation;
      renderPass(advectionMat, dye.write);
      dye.swap();

      divergenceMat.uniforms.uVelocity.value = velocity.read.texture;
      renderPass(divergenceMat, divergenceRT);

      renderer.setRenderTarget(pressure.read);
      renderer.clear();
      renderer.setRenderTarget(null);

      pressureMat.uniforms.uDivergence.value = divergenceRT.texture;
      for (let i = 0; i < settings.pressureIterations; i++) {
        pressureMat.uniforms.uPressure.value = pressure.read.texture;
        renderPass(pressureMat, pressure.write);
        pressure.swap();
      }

      gradientSubMat.uniforms.uPressure.value = pressure.read.texture;
      gradientSubMat.uniforms.uVelocity.value = velocity.read.texture;
      renderPass(gradientSubMat, velocity.write);
      velocity.swap();

      maskMaterial.uniforms.uDye.value = dye.read.texture;
      renderer.setRenderTarget(null);
      renderer.clear();
      renderer.render(mainScene, mainCamera);
    }

    function animate() {
      if (document.hidden) {
        animId = null;
        return;
      }
      step();
      if (activeFrames > 0 || mouseHasMoved || !isClean) {
        animId = requestAnimationFrame(animate);
      } else {
        animId = null;
      }
    }

    wakeUp();
  }

  // ------------------------------------------
  // 10. 3D CYLINDRICAL PAN CAROUSEL (From aj)
  // ------------------------------------------
  function initPanCarousel() {
    const panViewport = document.querySelector(".pan-viewport");
    const panTrack = document.querySelector(".pan-track");
    const panMountains = document.querySelector(".pan-mountains-art");
    if (!panViewport || !panTrack) return;

    const panCards = panTrack.querySelectorAll(".pan-card");
    if (panCards.length === 0) return;

    const totalCards = panCards.length;
    const numColumns = Math.max(2, Math.ceil(totalCards / 2));
    const fov = Math.PI * 0.72;
    let radius = window.innerWidth < 768 ? 420 : window.innerWidth < 1200 ? 540 : 640;

    function layoutCards() {
      radius = window.innerWidth < 768 ? 420 : window.innerWidth < 1200 ? 540 : 640;
      panCards.forEach((card, i) => {
        const row = i % 2;
        const column = Math.floor(i / 2);
        const angle = (fov / (numColumns - 1)) * column + (Math.PI - fov) / 2;

        const x = -radius * Math.cos(angle);
        const z = -radius * Math.sin(angle);
        const rotYDeg = ((Math.PI / 2 - angle) * 180) / Math.PI;
        const y = row === 0 ? -90 : 90;

        const baseTransform = `translateX(${x.toFixed(2)}px) translateY(${y}px) translateZ(${z.toFixed(2)}px) rotateY(${rotYDeg.toFixed(2)}deg)`;
        card.style.transform = baseTransform;
        card._baseTransform = baseTransform;
        card._x = x;
        card._y = y;
        card._z = z;
        card._rotYDeg = rotYDeg;
      });
    }

    layoutCards();
    window.addEventListener("resize", layoutCards);

    panCards.forEach((card) => {
      card.addEventListener("mouseenter", () => {
        card.style.zIndex = "100";
        const { _x, _y, _z, _rotYDeg } = card;
        if (_x === undefined) return;
        const hoverTransform = `translateX(${_x.toFixed(2)}px) translateY(${_y}px) translateZ(${_z.toFixed(2)}px) rotateY(${_rotYDeg.toFixed(2)}deg) translateZ(72px) scale(1.14)`;
        if (typeof gsap !== "undefined") {
          gsap.to(card, { transform: hoverTransform, duration: 0.45, ease: "power2.out", overwrite: "auto" });
        } else {
          card.style.transform = hoverTransform;
        }
      });

      card.addEventListener("mouseleave", () => {
        if (!card._baseTransform) return;
        if (typeof gsap !== "undefined") {
          gsap.to(card, {
            transform: card._baseTransform,
            duration: 0.45,
            ease: "power2.out",
            overwrite: "auto",
            onComplete: () => {
              card.style.zIndex = "1";
            }
          });
        } else {
          card.style.transform = card._baseTransform;
          card.style.zIndex = "1";
        }
      });
    });

    let currentRotY = 0;
    let targetRotY = 0;
    let currentRotX = -2;
    let targetRotX = -2;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartRotY = 0;
    let dragVelocityX = 0;
    let lastDragX = 0;
    let isPanVisible = true;
    let panRafId = null;

    function clamp(val, min, max) {
      return Math.max(min, Math.min(max, val));
    }

    function render() {
      if (!isPanVisible) {
        panRafId = null;
        return;
      }
      currentRotY += (targetRotY - currentRotY) * 0.05;
      currentRotX += (targetRotX - currentRotX) * 0.05;
      panTrack.style.transform = `translateZ(${radius}px) rotateY(${currentRotY.toFixed(3)}deg) rotateX(${currentRotX.toFixed(3)}deg)`;

      if (panMountains) {
        panMountains.style.transform = `translateX(${(-currentRotY * 1.6).toFixed(2)}px)`;
      }

      panRafId = requestAnimationFrame(render);
    }

    const panObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isPanVisible = entry.isIntersecting;
          if (isPanVisible && !panRafId) {
            panRafId = requestAnimationFrame(render);
          }
        });
      },
      { rootMargin: "200px" }
    );
    panObserver.observe(panViewport);
    panRafId = requestAnimationFrame(render);

    window.addEventListener(
      "mousemove",
      (e) => {
        if (isDragging) return;
        const rect = panViewport.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const normX = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1.2, 1.2);
        const normY = clamp(((e.clientY - rect.top) / rect.height) * 2 - 1, -1.2, 1.2);
        targetRotY = normX * 42;
        targetRotX = -2 - normY * 6;
      },
      { passive: true }
    );

    panViewport.addEventListener("mousedown", (e) => {
      if (e.target.closest("a, button, input")) return;
      isDragging = true;
      dragStartX = e.clientX;
      lastDragX = e.clientX;
      dragStartRotY = targetRotY;
      dragVelocityX = 0;
    });

    window.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      const deltaX = e.clientX - dragStartX;
      dragVelocityX = e.clientX - lastDragX;
      lastDragX = e.clientX;
      targetRotY = clamp(dragStartRotY + (deltaX / window.innerWidth) * 90, -52, 52);
    });

    window.addEventListener("mouseup", () => {
      if (!isDragging) return;
      isDragging = false;
      targetRotY = clamp(targetRotY + dragVelocityX * 0.4, -48, 48);
    });

    panViewport.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length === 0) return;
        isDragging = true;
        dragStartX = e.touches[0].clientX;
        lastDragX = e.touches[0].clientX;
        dragStartRotY = targetRotY;
        dragVelocityX = 0;
      },
      { passive: true }
    );

    window.addEventListener(
      "touchmove",
      (e) => {
        if (!isDragging || e.touches.length === 0) return;
        const clientX = e.touches[0].clientX;
        const deltaX = clientX - dragStartX;
        dragVelocityX = clientX - lastDragX;
        lastDragX = clientX;
        targetRotY = clamp(dragStartRotY + (deltaX / window.innerWidth) * 90, -52, 52);
      },
      { passive: true }
    );

    window.addEventListener("touchend", () => {
      if (!isDragging) return;
      isDragging = false;
      targetRotY = clamp(targetRotY + dragVelocityX * 0.35, -48, 48);
    });

    panViewport.addEventListener(
      "wheel",
      (e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 4) {
          targetRotY = clamp(targetRotY - e.deltaX * 0.08, -48, 48);
        }
      },
      { passive: true }
    );
  }

  // ------------------------------------------
  // 11. GOOEY SVG FIRE FOOTER GENERATOR (From aj)
  // ------------------------------------------
  function initFooterFire() {
    const container = document.getElementById("footer-flames");
    if (!container || container.children.length > 0) return;

    const frag = document.createDocumentFragment();
    for (let i = 0; i < 96; i++) {
      const flame = document.createElement("div");
      flame.className = "flame";
      const size = (2.1 + Math.random() * 3.8).toFixed(2);
      const distance = (5.5 + Math.random() * 4.2).toFixed(2);
      const position = (-3 + Math.random() * 106).toFixed(2);
      const time = (2.0 + Math.random() * 2.0).toFixed(2);
      const delay = (-2.0 - Math.random() * 2.0).toFixed(2);
      flame.style.cssText = `--size:${size}rem; --distance:${distance}rem; --position:${position}%; --time:${time}s; --delay:${delay}s;`;
      frag.appendChild(flame);
    }
    container.appendChild(frag);
  }

  window.SenseEffects = {
    initTiltCards,
    animateCards,
    initPanCarousel
  };

  initHelloStartup();

  document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initSmoothScroll();
    initCustomCursor();
    initHeroParallax();
    initFuzzyTitles();
    initTiltCards(document);
    initEmberConstellation();
    initFluidMouseTrail();
    initFooterFire();
  });
})();
