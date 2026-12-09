(function (global) {
  'use strict';

  var STORAGE_KEY = 'learnsphere_state_v1';
  var PASS_THRESHOLD = 70;
  var CERT_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

  function createDefaultUser() {
    return {
      name: 'Guest Learner',
      email: '',
      role: 'Learner',
      signedIn: false,
    };
  }

  function createDefaultState() {
    return {
      user: createDefaultUser(),
      enrollments: {},
      savedCourseIds: [],
    };
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function getStorage() {
    try {
      if (typeof localStorage !== 'undefined' && localStorage) {
        return localStorage;
      }
      if (global && global.localStorage) {
        return global.localStorage;
      }
    } catch (_err) {
      return null;
    }
    return null;
  }

  function normalizeEnrollment(raw) {
    var source = raw && typeof raw === 'object' ? raw : {};
    return {
      enrolledAt: typeof source.enrolledAt === 'string' ? source.enrolledAt : new Date().toISOString(),
      completedLessons: Array.isArray(source.completedLessons)
        ? source.completedLessons.filter(function (id, idx, arr) {
            return typeof id === 'string' && arr.indexOf(id) === idx;
          })
        : [],
      quizScores: source.quizScores && typeof source.quizScores === 'object' && !Array.isArray(source.quizScores)
        ? clone(source.quizScores)
        : {},
      lessonNotes: source.lessonNotes && typeof source.lessonNotes === 'object' && !Array.isArray(source.lessonNotes)
        ? clone(source.lessonNotes)
        : {},
      lastLessonId: typeof source.lastLessonId === 'string' ? source.lastLessonId : null,
      certificateId: typeof source.certificateId === 'string' ? source.certificateId : null,
      completedAt: typeof source.completedAt === 'string' ? source.completedAt : null,
    };
  }

  function normalizeState(raw) {
    var base = createDefaultState();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      return base;
    }

    if (raw.user && typeof raw.user === 'object' && !Array.isArray(raw.user)) {
      base.user = {
        name: typeof raw.user.name === 'string' && raw.user.name.trim() ? raw.user.name : 'Guest Learner',
        email: typeof raw.user.email === 'string' ? raw.user.email : '',
        role: typeof raw.user.role === 'string' && raw.user.role.trim() ? raw.user.role : 'Learner',
        signedIn: Boolean(raw.user.signedIn),
      };
    }

    if (raw.enrollments && typeof raw.enrollments === 'object' && !Array.isArray(raw.enrollments)) {
      Object.keys(raw.enrollments).forEach(function (courseId) {
        base.enrollments[courseId] = normalizeEnrollment(raw.enrollments[courseId]);
      });
    }

    if (Array.isArray(raw.savedCourseIds)) {
      base.savedCourseIds = raw.savedCourseIds.filter(function (id, idx, arr) {
        return typeof id === 'string' && arr.indexOf(id) === idx;
      });
    }

    return base;
  }

  function loadState() {
    var storage = getStorage();
    if (!storage) {
      return createDefaultState();
    }
    try {
      var raw = storage.getItem(STORAGE_KEY);
      if (!raw) {
        return createDefaultState();
      }
      return normalizeState(JSON.parse(raw));
    } catch (_err) {
      return createDefaultState();
    }
  }

  var state = loadState();

  function saveState() {
    var storage = getStorage();
    if (!storage) {
      return;
    }
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      // Fall back to in-memory state if storage quota or security blocks writes.
    }
  }

  function generateCertificateId() {
    function segment(length) {
      var out = '';
      for (var i = 0; i < length; i += 1) {
        out += CERT_ALPHABET.charAt(Math.floor(Math.random() * CERT_ALPHABET.length));
      }
      return out;
    }

    var existing = {};
    Object.keys(state.enrollments).forEach(function (courseId) {
      var cert = state.enrollments[courseId].certificateId;
      if (cert) {
        existing[cert] = true;
      }
    });

    var candidate = 'LS-' + segment(4) + '-' + segment(4);
    while (existing[candidate]) {
      candidate = 'LS-' + segment(4) + '-' + segment(4);
    }
    return candidate;
  }

  function computeProgress(enrollment, totalLessons) {
    var total = Number(totalLessons) > 0 ? Math.floor(Number(totalLessons)) : 0;
    var completedCount = enrollment ? enrollment.completedLessons.length : 0;
    var percent = total > 0 ? Math.min(100, Math.round((completedCount / total) * 100)) : 0;
    var isCompleted = total > 0 && completedCount >= total;
    return {
      completedCount: completedCount,
      totalLessons: total,
      percent: percent,
      isCompleted: isCompleted,
      certificateId: enrollment ? enrollment.certificateId : null,
    };
  }

  function syncCertificateAndProgress(enrollment, totalLessons) {
    var total = Number(totalLessons) > 0 ? Math.floor(Number(totalLessons)) : 0;
    var completedCount = enrollment.completedLessons.length;
    if (total > 0 && completedCount >= total) {
      if (!enrollment.certificateId) {
        enrollment.certificateId = generateCertificateId();
      }
      if (!enrollment.completedAt) {
        enrollment.completedAt = new Date().toISOString();
      }
    } else if (total > 0 && completedCount < total) {
      enrollment.certificateId = null;
      enrollment.completedAt = null;
    }
    return computeProgress(enrollment, total);
  }

  function ensureEnrollment(courseId, fallbackLessonId) {
    if (!state.enrollments[courseId]) {
      state.enrollments[courseId] = {
        enrolledAt: new Date().toISOString(),
        completedLessons: [],
        quizScores: {},
        lessonNotes: {},
        lastLessonId: fallbackLessonId || null,
        certificateId: null,
        completedAt: null,
      };
    }
    return state.enrollments[courseId];
  }

  var AppStore = {
    getState: function () {
      return clone(state);
    },

    signIn: function (name, email, role) {
      var cleanName = typeof name === 'string' && name.trim() ? name.trim() : 'Guest Learner';
      var cleanEmail = typeof email === 'string' ? email.trim() : '';
      var cleanRole = typeof role === 'string' && role.trim() ? role.trim() : 'Learner';
      state.user = {
        name: cleanName,
        email: cleanEmail,
        role: cleanRole,
        signedIn: true,
      };
      saveState();
      return clone(state.user);
    },

    signOut: function () {
      state.user = createDefaultUser();
      saveState();
      return clone(state.user);
    },

    enrollCourse: function (courseId, firstLessonId) {
      if (!courseId) {
        return null;
      }
      var existing = state.enrollments[courseId];
      if (existing) {
        if (!existing.lastLessonId && firstLessonId) {
          existing.lastLessonId = firstLessonId;
          saveState();
        }
        return clone(existing);
      }
      var record = ensureEnrollment(courseId, firstLessonId);
      saveState();
      return clone(record);
    },

    unenrollCourse: function (courseId) {
      if (!courseId || !Object.prototype.hasOwnProperty.call(state.enrollments, courseId)) {
        return false;
      }
      delete state.enrollments[courseId];
      saveState();
      return true;
    },

    isEnrolled: function (courseId) {
      return Boolean(courseId && Object.prototype.hasOwnProperty.call(state.enrollments, courseId));
    },

    getEnrollment: function (courseId) {
      if (!courseId || !Object.prototype.hasOwnProperty.call(state.enrollments, courseId)) {
        return null;
      }
      return clone(state.enrollments[courseId]);
    },

    toggleSaveCourse: function (courseId) {
      if (!courseId) {
        return false;
      }
      var idx = state.savedCourseIds.indexOf(courseId);
      var saved;
      if (idx === -1) {
        state.savedCourseIds.push(courseId);
        saved = true;
      } else {
        state.savedCourseIds.splice(idx, 1);
        saved = false;
      }
      saveState();
      return saved;
    },

    isSaved: function (courseId) {
      return Boolean(courseId && state.savedCourseIds.indexOf(courseId) !== -1);
    },

    setLessonComplete: function (courseId, lessonId, completed, totalLessons) {
      if (!courseId || !lessonId) {
        return { completedLessons: [], percent: 0, certificateId: null };
      }
      var enrollment = ensureEnrollment(courseId, lessonId);
      var idx = enrollment.completedLessons.indexOf(lessonId);
      if (completed) {
        if (idx === -1) {
          enrollment.completedLessons.push(lessonId);
        }
      } else if (idx !== -1) {
        enrollment.completedLessons.splice(idx, 1);
      }
      var summary = syncCertificateAndProgress(enrollment, totalLessons);
      saveState();
      return {
        completedLessons: enrollment.completedLessons.slice(),
        percent: summary.percent,
        certificateId: summary.certificateId,
      };
    },

    toggleLessonComplete: function (courseId, lessonId, totalLessons) {
      if (!courseId || !lessonId) {
        return { completed: false, percent: 0, certificateId: null };
      }
      var enrollment = ensureEnrollment(courseId, lessonId);
      var isCurrentlyCompleted = enrollment.completedLessons.indexOf(lessonId) !== -1;
      var nextCompleted = !isCurrentlyCompleted;
      var result = AppStore.setLessonComplete(courseId, lessonId, nextCompleted, totalLessons);
      return {
        completed: nextCompleted,
        percent: result.percent,
        certificateId: result.certificateId,
      };
    },

    saveQuizScore: function (courseId, lessonId, scorePercent, totalLessons) {
      if (!courseId || !lessonId) {
        return { scorePercent: 0, passed: false, certificateId: null };
      }
      var enrollment = ensureEnrollment(courseId, lessonId);
      var numeric = Number(scorePercent);
      var score = Number.isFinite(numeric) ? Math.max(0, Math.min(100, Math.round(numeric))) : 0;
      enrollment.quizScores[lessonId] = score;
      var passed = score >= PASS_THRESHOLD;
      if (passed && enrollment.completedLessons.indexOf(lessonId) === -1) {
        enrollment.completedLessons.push(lessonId);
      }
      var summary = syncCertificateAndProgress(enrollment, totalLessons);
      saveState();
      return {
        scorePercent: score,
        passed: passed,
        certificateId: summary.certificateId,
      };
    },

    saveLessonNote: function (courseId, lessonId, noteText) {
      if (!courseId || !lessonId) {
        return;
      }
      var enrollment = ensureEnrollment(courseId, lessonId);
      enrollment.lessonNotes[lessonId] = noteText == null ? '' : String(noteText);
      saveState();
    },

    setLastLesson: function (courseId, lessonId) {
      if (!courseId || !Object.prototype.hasOwnProperty.call(state.enrollments, courseId)) {
        return;
      }
      state.enrollments[courseId].lastLessonId = lessonId || null;
      saveState();
    },

    getCourseProgress: function (courseId, totalLessons) {
      var total = Number(totalLessons) > 0 ? Math.floor(Number(totalLessons)) : 0;
      if (!courseId || !Object.prototype.hasOwnProperty.call(state.enrollments, courseId)) {
        return {
          completedCount: 0,
          totalLessons: total,
          percent: 0,
          isCompleted: false,
          certificateId: null,
        };
      }
      return computeProgress(state.enrollments[courseId], total);
    },

    resetAll: function () {
      state = createDefaultState();
      var storage = getStorage();
      if (storage) {
        try {
          if (typeof storage.removeItem === 'function') {
            storage.removeItem(STORAGE_KEY);
          } else {
            saveState();
          }
        } catch (_err) {
          // Ignore storage errors during reset.
        }
      }
    },
  };

  global.AppStore = AppStore;
})(window);
