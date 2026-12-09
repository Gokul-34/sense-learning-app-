/* ==========================================================================
   Sense Learning Platform — Interactive Classroom Player, Transcripts & Quiz Engine
   ========================================================================== */

window.SensePlayer = (function () {
  let activeTimer = null;

  function clearTimer() {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
  }

  function formatSec(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const min = Math.floor(s / 60);
    const rem = s % 60;
    return `${min}:${String(rem).padStart(2, "0")}`;
  }

  function renderClassroom(courseId, requestedLessonId = null) {
    clearTimer();
    const { escapeHtml } = SenseUI;
    const course = SenseData.COURSES.find((c) => c.id === courseId) || SenseData.COURSES[0];

    if (!SenseState.isEnrolled(course.id)) {
      SenseState.enroll(course.id, "audit");
    }

    const allLessons = course.modules.flatMap((m) =>
      m.lessons.map((l) => ({ ...l, moduleTitle: m.title }))
    );

    const progress = SenseState.getCourseProgress(course);
    let currentLesson =
      allLessons.find((l) => l.id === requestedLessonId) ||
      allLessons.find((l) => l.id === progress.nextLessonId) ||
      allLessons[0];

    const currentIndex = allLessons.findIndex((l) => l.id === currentLesson.id);
    const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
    const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;
    const isCompleted = SenseState.isLessonComplete(course.id, currentLesson.id);

    const main = document.getElementById("main-content");
    if (!main) return;

    main.innerHTML = `
      <div class="classroom-topbar">
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
          <a href="#/course/${escapeHtml(course.id)}" class="btn btn-ghost btn-sm">&larr; Course Home</a>
          <div>
            <div style="font-size:0.75rem;color:var(--text-muted);font-weight:700;">${escapeHtml(course.provider)}</div>
            <strong style="font-size:1rem;">${escapeHtml(course.title)}</strong>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:14px;">
          <div style="min-width:150px;">
            <div style="display:flex;justify-content:space-between;font-size:0.75rem;margin-bottom:4px;">
              <span>Course Progress</span>
              <strong>${progress.percent}%</strong>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${progress.percent === 100 ? "progress-fill--done" : ""}" style="width:${progress.percent}%"></div>
            </div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="classroom-cert-btn">
            ${progress.percent === 100 ? "View Certificate" : "Preview Certificate"}
          </button>
        </div>
      </div>

      <div class="classroom-layout">
        <aside class="classroom-sidebar" aria-label="Course Modules">
          <div style="padding:0 18px 14px;">
            <div style="font-size:0.875rem;font-weight:700;">Syllabus Outline</div>
            <div style="font-size:0.75rem;color:var(--text-muted);">${progress.completed} of ${progress.total} items completed</div>
          </div>
          ${course.modules
            .map(
              (mod) => `
            <div>
              <div class="classroom-module-title">${escapeHtml(mod.title)}</div>
              ${mod.lessons
                .map((lesson) => {
                  const done = SenseState.isLessonComplete(course.id, lesson.id);
                  const active = lesson.id === currentLesson.id;
                  return `
                  <button
                    type="button"
                    class="classroom-lesson-btn ${active ? "is-active" : ""}"
                    data-select-lesson="${escapeHtml(lesson.id)}"
                  >
                    <span class="lesson-check ${done ? "is-done" : ""}">${done ? "&#10003;" : ""}</span>
                    <span>
                      <span style="display:block;">${escapeHtml(lesson.title)}</span>
                      <span style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(lesson.type.toUpperCase())} &middot; ${escapeHtml(lesson.duration)}</span>
                    </span>
                  </button>`;
                })
                .join("")}
            </div>`
            )
            .join("")}
        </aside>

        <section class="classroom-main">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px;flex-wrap:wrap;">
            <div>
              <span class="badge badge--blue">${escapeHtml(currentLesson.type.toUpperCase())}</span>
              <h1 style="font-size:1.5rem;margin:8px 0 4px;">${escapeHtml(currentLesson.title)}</h1>
              <div style="font-size:0.875rem;color:var(--text-muted);">${escapeHtml(currentLesson.moduleTitle)} &middot; ${escapeHtml(currentLesson.duration)}</div>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              ${prevLesson ? `<button type="button" class="btn btn-ghost btn-sm" data-select-lesson="${escapeHtml(prevLesson.id)}">&larr; Previous</button>` : ""}
              <button type="button" class="btn ${isCompleted ? "btn-success" : "btn-primary"} btn-sm" id="toggle-complete-btn">
                ${isCompleted ? "&#10003; Completed" : "Mark as Completed"}
              </button>
              ${nextLesson ? `<button type="button" class="btn btn-outline btn-sm" data-select-lesson="${escapeHtml(nextLesson.id)}">Next Item &rarr;</button>` : ""}
            </div>
          </div>

          <div id="lesson-stage-root"></div>

          <!-- Notes, Resources & Discussion Subtabs -->
          <div class="classroom-card">
            <div class="subtabs" id="classroom-subtabs">
              <button type="button" class="subtab-btn is-active" data-ctab="notes">Notes &amp; Bookmarks</button>
              <button type="button" class="subtab-btn" data-ctab="discussion">Learner Discussion</button>
              <button type="button" class="subtab-btn" data-ctab="resources">Downloads &amp; Slides</button>
            </div>
            <div id="classroom-tab-body" style="padding-top:18px;"></div>
          </div>
        </section>
      </div>
    `;

    // Wire syllabus & nav clicks
    main.querySelectorAll("[data-select-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lid = btn.getAttribute("data-select-lesson");
        window.location.hash = `#/learn/${course.id}/${lid}`;
      });
    });

    document.getElementById("classroom-cert-btn")?.addEventListener("click", () => {
      SenseUI.openCertificateModal(course);
    });

    document.getElementById("toggle-complete-btn")?.addEventListener("click", () => {
      SenseState.toggleLessonComplete(course.id, currentLesson.id);
      const nowDone = SenseState.isLessonComplete(course.id, currentLesson.id);
      SenseUI.showToast(nowDone ? "Lesson marked as completed!" : "Marked as incomplete", nowDone ? "success" : "info");
      renderClassroom(course.id, currentLesson.id);
    });

    // Render specific lesson body
    const stageRoot = document.getElementById("lesson-stage-root");
    let currentPlaybackSec = 0;

    if (currentLesson.type === "video") {
      renderVideoLesson(stageRoot, course, currentLesson, (sec) => {
        currentPlaybackSec = sec;
      });
    } else if (currentLesson.type === "reading") {
      renderReadingLesson(stageRoot, currentLesson);
    } else if (currentLesson.type === "quiz") {
      renderQuizLesson(stageRoot, course, currentLesson);
    }

    // Wire lower classroom tabs
    let activeTab = "notes";
    function renderLowerTab() {
      const container = document.getElementById("classroom-tab-body");
      if (!container) return;
      const st = SenseState.get();

      if (activeTab === "notes") {
        const notes = st.notes[currentLesson.id] || [];
        container.innerHTML = `
          <form id="note-form" style="display:flex;gap:10px;margin-bottom:18px;flex-wrap:wrap;">
            <input class="form-input" id="note-input" type="text" placeholder="Save a timestamped note at ${formatSec(currentPlaybackSec)}..." style="flex:1;min-width:220px;" required />
            <button type="submit" class="btn btn-primary btn-sm">Save Note</button>
          </form>
          ${
            notes.length === 0
              ? `<p style="color:var(--text-muted);font-size:0.875rem;">No notes for this lesson yet. Capture key takeaways above as you learn.</p>`
              : notes
                  .map(
                    (n) => `
              <div style="padding:10px 14px;border:1px solid var(--border-light);border-radius:var(--radius-sm);margin-bottom:8px;display:flex;gap:12px;">
                <span class="badge badge--blue">${escapeHtml(n.time)}</span>
                <span style="font-size:0.9375rem;">${escapeHtml(n.text)}</span>
              </div>`
                  )
                  .join("")
          }
        `;
        document.getElementById("note-form")?.addEventListener("submit", (e) => {
          e.preventDefault();
          const val = document.getElementById("note-input")?.value || "";
          SenseState.addNote(currentLesson.id, formatSec(currentPlaybackSec), val);
          SenseUI.showToast("Note saved!", "success");
          renderLowerTab();
        });
      } else if (activeTab === "discussion") {
        const posts = st.discussions[currentLesson.id] || [];
        container.innerHTML = `
          <form id="discussion-form" style="margin-bottom:18px;">
            <textarea class="form-textarea" id="discussion-input" rows="2" placeholder="Ask a question or share an insight with fellow learners..." required></textarea>
            <div style="margin-top:8px;text-align:right;">
              <button type="submit" class="btn btn-primary btn-sm">Post to Forum</button>
            </div>
          </form>
          ${
            posts.length === 0
              ? `<p style="color:var(--text-muted);font-size:0.875rem;">Start the discussion for this lesson!</p>`
              : posts
                  .map(
                    (p) => `
              <div style="padding:12px 0;border-bottom:1px solid var(--border-light);">
                <div style="display:flex;justify-content:space-between;font-size:0.8125rem;margin-bottom:4px;">
                  <strong>${escapeHtml(p.author)}</strong>
                  <span style="color:var(--text-muted);">${escapeHtml(p.time)}</span>
                </div>
                <p style="margin:0;font-size:0.9375rem;color:var(--text-secondary);">${escapeHtml(p.text)}</p>
              </div>`
                  )
                  .join("")
          }
        `;
        document.getElementById("discussion-form")?.addEventListener("submit", (e) => {
          e.preventDefault();
          const val = document.getElementById("discussion-input")?.value || "";
          SenseState.addDiscussionPost(currentLesson.id, val);
          SenseUI.showToast("Posted to learner forum!", "success");
          renderLowerTab();
        });
      } else {
        container.innerHTML = `
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border:1px solid var(--border-light);border-radius:var(--radius-sm);">
              <div>
                <strong>Lecture Slides &amp; Cheat Sheet (PDF)</strong>
                <div style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(currentLesson.title)}</div>
              </div>
              <button type="button" class="btn btn-outline btn-sm" id="dl-slides-btn">Download Slides</button>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border:1px solid var(--border-light);border-radius:var(--radius-sm);">
              <div>
                <strong>Full English Transcript (.txt)</strong>
                <div style="font-size:0.75rem;color:var(--text-muted);">Clean searchable study reference</div>
              </div>
              <button type="button" class="btn btn-outline btn-sm" id="dl-transcript-btn">Download Transcript</button>
            </div>
          </div>
        `;
        document.getElementById("dl-slides-btn")?.addEventListener("click", () => {
          SenseUI.showToast("Downloaded lecture slides summary!", "info");
        });
        document.getElementById("dl-transcript-btn")?.addEventListener("click", () => {
          SenseUI.showToast("Downloaded lesson transcript!", "info");
        });
      }
    }

    renderLowerTab();
    document.querySelectorAll("#classroom-subtabs .subtab-btn").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        document.querySelectorAll("#classroom-subtabs .subtab-btn").forEach((b) => b.classList.remove("is-active"));
        tabBtn.classList.add("is-active");
        activeTab = tabBtn.getAttribute("data-ctab");
        renderLowerTab();
      });
    });
  }

  function renderVideoLesson(container, course, lesson, onTimeUpdate) {
    const { escapeHtml } = SenseUI;
    const totalSec = 100;
    let currentSec = 0;
    let isPlaying = false;
    let speed = 1;
    let captionsOn = true;

    const slides = lesson.slides || [
      { time: 0, heading: lesson.title, bullets: course.outcomes.slice(0, 3) }
    ];
    const transcript = lesson.transcript || [
      { time: "0:00", sec: 0, text: `Welcome to ${lesson.title}. Let's walk through the core concepts step by step.` }
    ];

    container.innerHTML = `
      <div class="video-stage">
        <div class="video-canvas">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="video-slide-badge">${escapeHtml(course.provider)} &middot; ${escapeHtml(course.instructor)}</span>
            <span class="video-slide-badge" id="video-speed-badge">${speed}x</span>
          </div>
          <div class="video-slide-content" id="video-slide-content"></div>
          <div class="video-captions" id="video-captions"></div>
        </div>
        <div class="video-controls">
          <input type="range" min="0" max="${totalSec}" value="0" class="video-scrubber" id="video-scrubber" aria-label="Lecture progress" />
          <div class="video-controls__row">
            <div style="display:flex;align-items:center;gap:10px;">
              <button type="button" class="video-btn" id="video-play-btn">&#9654; Play</button>
              <span style="font-size:0.8125rem;font-variant-numeric:tabular-nums;" id="video-time-label">0:00 / ${formatSec(totalSec)}</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <button type="button" class="video-btn" id="video-cc-btn">CC: On</button>
              <button type="button" class="video-btn" id="video-speed-btn">Speed: 1x</button>
            </div>
          </div>
        </div>
      </div>

      <div class="classroom-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <h2 style="font-size:1.125rem;margin:0;">Interactive Transcript</h2>
          <span style="font-size:0.75rem;color:var(--text-muted);">Click any line to jump in the lecture</span>
        </div>
        <div id="transcript-list">
          ${transcript
            .map(
              (line, idx) => `
            <div class="transcript-line ${idx === 0 ? "is-active" : ""}" data-jump-sec="${line.sec}">
              <span class="transcript-time">${escapeHtml(line.time)}</span>
              <span>${escapeHtml(line.text)}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>
    `;

    const slideContentEl = document.getElementById("video-slide-content");
    const captionsEl = document.getElementById("video-captions");
    const scrubber = document.getElementById("video-scrubber");
    const timeLabel = document.getElementById("video-time-label");
    const playBtn = document.getElementById("video-play-btn");

    function syncVisuals() {
      let currentSlide = slides[0];
      for (const s of slides) {
        if (currentSec >= s.time) currentSlide = s;
      }
      if (slideContentEl) {
        slideContentEl.innerHTML = `
          <h2>${escapeHtml(currentSlide.heading)}</h2>
          <ul class="video-slide-points">
            ${currentSlide.bullets.map((b) => `<li>&bull; ${escapeHtml(b)}</li>`).join("")}
          </ul>
        `;
      }

      let activeLine = transcript[0];
      for (const t of transcript) {
        if (currentSec >= t.sec) activeLine = t;
      }
      if (captionsEl) {
        captionsEl.hidden = !captionsOn;
        captionsEl.textContent = activeLine?.text || "";
      }

      container.querySelectorAll(".transcript-line").forEach((el) => {
        const lineSec = Number(el.getAttribute("data-jump-sec"));
        el.classList.toggle("is-active", activeLine && lineSec === activeLine.sec);
      });

      if (scrubber) scrubber.value = String(Math.floor(currentSec));
      if (timeLabel) timeLabel.textContent = `${formatSec(currentSec)} / ${formatSec(totalSec)}`;
      onTimeUpdate(currentSec);
    }

    syncVisuals();

    function togglePlay() {
      isPlaying = !isPlaying;
      if (playBtn) playBtn.innerHTML = isPlaying ? "&#10074;&#10074; Pause" : "&#9654; Play";
      clearTimer();
      if (isPlaying) {
        activeTimer = setInterval(() => {
          currentSec += speed;
          if (currentSec >= totalSec) {
            currentSec = totalSec;
            isPlaying = false;
            clearTimer();
            if (playBtn) playBtn.innerHTML = "&#9654; Replay";
            if (!SenseState.isLessonComplete(course.id, lesson.id)) {
              SenseState.toggleLessonComplete(course.id, lesson.id, true);
              SenseUI.showToast("Lecture finished — marked completed!", "success");
              renderClassroom(course.id, lesson.id);
              return;
            }
          }
          syncVisuals();
        }, 1000);
      }
    }

    playBtn?.addEventListener("click", togglePlay);

    scrubber?.addEventListener("input", () => {
      currentSec = Number(scrubber.value);
      syncVisuals();
    });

    document.getElementById("video-cc-btn")?.addEventListener("click", (e) => {
      captionsOn = !captionsOn;
      e.currentTarget.textContent = captionsOn ? "CC: On" : "CC: Off";
      syncVisuals();
    });

    const speeds = [1, 1.25, 1.5, 2];
    document.getElementById("video-speed-btn")?.addEventListener("click", (e) => {
      const nextIdx = (speeds.indexOf(speed) + 1) % speeds.length;
      speed = speeds[nextIdx];
      e.currentTarget.textContent = `Speed: ${speed}x`;
      const badge = document.getElementById("video-speed-badge");
      if (badge) badge.textContent = `${speed}x`;
    });

    container.querySelectorAll("[data-jump-sec]").forEach((row) => {
      row.addEventListener("click", () => {
        currentSec = Number(row.getAttribute("data-jump-sec"));
        syncVisuals();
      });
    });
  }

  function renderReadingLesson(container, lesson) {
    const { escapeHtml } = SenseUI;
    container.innerHTML = `
      <div class="classroom-card">
        <div style="max-width:740px;">
          ${(lesson.content || [])
            .map((p) => `<p style="font-size:1.0625rem;line-height:1.68;color:var(--text-secondary);margin-bottom:16px;">${escapeHtml(p)}</p>`)
            .join("")}
          ${
            lesson.codeSnippet
              ? `<pre style="background:#f5f7f8;border:1px solid var(--border-light);border-radius:var(--radius-sm);padding:16px;overflow-x:auto;font-family:var(--font-mono);font-size:0.875rem;margin-bottom:20px;"><code>${escapeHtml(lesson.codeSnippet)}</code></pre>`
              : ""
          }
          ${
            lesson.takeaways?.length
              ? `
            <div style="background:var(--bg-highlight);border-left:4px solid var(--color-primary);padding:16px 20px;border-radius:0 var(--radius-sm) var(--radius-sm) 0;">
              <strong style="display:block;margin-bottom:8px;color:var(--color-primary);">Key Takeaways</strong>
              <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
                ${lesson.takeaways.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
              </ul>
            </div>`
              : ""
          }
        </div>
      </div>
    `;
  }

  function renderQuizLesson(container, course, lesson) {
    const { escapeHtml } = SenseUI;
    const questions = lesson.questions || [];
    const prevResult = SenseState.get().quizScores[lesson.id];

    container.innerHTML = `
      <div class="classroom-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;flex-wrap:wrap;gap:10px;">
          <div>
            <h2 style="font-size:1.25rem;margin:0 0 4px;">Graded Knowledge Check</h2>
            <p style="margin:0;font-size:0.875rem;color:var(--text-muted);">Score 70% or higher to pass and unlock progress toward your certificate.</p>
          </div>
          ${
            prevResult
              ? `<span class="badge ${prevResult.passed ? "badge--success" : "badge--ai"}">Last Score: ${prevResult.score}/${prevResult.total} (${prevResult.passed ? "Passed" : "Try Again"})</span>`
              : ""
          }
        </div>

        <form id="quiz-form">
          ${questions
            .map(
              (item, qIdx) => `
            <div class="quiz-question" data-q-index="${qIdx}">
              <div style="font-weight:700;margin-bottom:6px;">${qIdx + 1}. ${escapeHtml(item.q)}</div>
              ${item.options
                .map(
                  (opt, oIdx) => `
                <label class="quiz-option">
                  <input type="radio" name="q-${qIdx}" value="${oIdx}" required />
                  <span>${escapeHtml(opt)}</span>
                </label>`
                )
                .join("")}
              <div class="quiz-feedback" style="margin-top:10px;font-size:0.8125rem;display:none;"></div>
            </div>`
            )
            .join("")}

          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
            <button type="submit" class="btn btn-primary">Submit Quiz</button>
            <div id="quiz-result-banner" style="font-weight:700;"></div>
          </div>
        </form>
      </div>
    `;

    document.getElementById("quiz-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      let score = 0;

      questions.forEach((item, qIdx) => {
        const block = container.querySelector(`[data-q-index="${qIdx}"]`);
        const selected = block?.querySelector(`input[name="q-${qIdx}"]:checked`);
        const chosenIdx = selected ? Number(selected.value) : -1;
        const feedback = block?.querySelector(".quiz-feedback");
        const options = block?.querySelectorAll(".quiz-option") || [];

        options.forEach((optEl, oIdx) => {
          optEl.classList.remove("is-correct", "is-wrong");
          if (oIdx === item.answer) optEl.classList.add("is-correct");
          else if (oIdx === chosenIdx && chosenIdx !== item.answer) optEl.classList.add("is-wrong");
        });

        const isCorrect = chosenIdx === item.answer;
        if (isCorrect) score += 1;
        if (feedback) {
          feedback.style.display = "block";
          feedback.style.color = isCorrect ? "var(--color-success)" : "var(--color-danger)";
          feedback.textContent = `${isCorrect ? "Correct:" : "Review:"} ${item.explanation}`;
        }
      });

      const passed = SenseState.saveQuizResult(lesson.id, score, questions.length);
      if (passed) {
        SenseState.toggleLessonComplete(course.id, lesson.id, true);
        SenseUI.showToast(`Quiz passed (${score}/${questions.length})!`, "success");
      } else {
        SenseUI.showToast(`Scored ${score}/${questions.length}. Review feedback and retry.`, "info");
      }

      const banner = document.getElementById("quiz-result-banner");
      if (banner) {
        banner.style.color = passed ? "var(--color-success)" : "var(--color-danger)";
        banner.textContent = `Score: ${score}/${questions.length} (${Math.round((score / questions.length) * 100)}%) — ${passed ? "Passed!" : "Needs 70% to pass"}`;
      }
    });
  }

  return {
    renderClassroom,
    clearTimer
  };
})();
