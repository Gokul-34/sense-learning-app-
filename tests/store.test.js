const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function createStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    removeItem: (k) => map.delete(k),
  };
}

function loadStore(initialStorage = {}, customStorage = null) {
  const code = fs.readFileSync(path.join(__dirname, '..', 'js', 'store.js'), 'utf8');
  const storage = customStorage || createStorage(initialStorage);
  const sandbox = { window: {}, localStorage: storage, Date, Math, JSON };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  return { store: sandbox.window.AppStore, storage };
}

test('AppStore recovers gracefully from corrupted localStorage', () => {
  const { store } = loadStore({ learnsphere_state_v1: '{not-valid-json' });
  const state = store.getState();
  assert.equal(state.user.name, 'Guest Learner');
  assert.equal(state.user.signedIn, false);
  assert.deepEqual(state.savedCourseIds, []);
});

test('AppStore handles auth, enrollment, lesson completion, quizzes, notes, and certificate issuance', () => {
  const { store, storage } = loadStore();

  const user = store.signIn('Aarav Patel', 'aarav@example.com', 'Data Analyst');
  assert.equal(user.signedIn, true);
  assert.equal(user.name, 'Aarav Patel');

  assert.equal(store.toggleSaveCourse('python-data-science'), true);
  assert.equal(store.isSaved('python-data-science'), true);
  assert.equal(store.toggleSaveCourse('python-data-science'), false);

  store.enrollCourse('python-data-science', 'l1');
  assert.equal(store.isEnrolled('python-data-science'), true);

  store.saveLessonNote('python-data-science', 'l1', 'Remember vectorization');
  assert.equal(store.getEnrollment('python-data-science').lessonNotes.l1, 'Remember vectorization');

  let prog = store.setLessonComplete('python-data-science', 'l1', true, 2);
  assert.equal(prog.percent, 50);
  assert.equal(prog.certificateId, null);

  const quizRes = store.saveQuizScore('python-data-science', 'l2', 100, 2);
  assert.equal(quizRes.passed, true);
  assert.match(quizRes.certificateId, /^LS-[A-Z0-9]{4}-[A-Z0-9]{4}$/);

  const finalProg = store.getCourseProgress('python-data-science', 2);
  assert.equal(finalProg.percent, 100);
  assert.equal(finalProg.isCompleted, true);

  const persisted = JSON.parse(storage.getItem('learnsphere_state_v1'));
  assert.equal(persisted.user.name, 'Aarav Patel');
  assert.equal(persisted.enrollments['python-data-science'].completedLessons.length, 2);

  store.unenrollCourse('python-data-science');
  assert.equal(store.isEnrolled('python-data-science'), false);
});

test('AppStore supports signOut, toggleLessonComplete, failing quiz, certificate revocation on unmark, setLastLesson, and resetAll', () => {
  const { store } = loadStore();

  store.signIn('Maya', 'maya@example.com', 'Engineer');
  const guest = store.signOut();
  assert.deepEqual(guest, {
    name: 'Guest Learner',
    email: '',
    role: 'Learner',
    signedIn: false,
  });

  const rec = store.enrollCourse('ux-ui', 'u1');
  assert.equal(rec.lastLessonId, 'u1');
  store.setLastLesson('ux-ui', 'u2');
  assert.equal(store.getEnrollment('ux-ui').lastLessonId, 'u2');

  // Failing quiz (< 70%) does not mark lesson complete
  const failQuiz = store.saveQuizScore('ux-ui', 'u1', 69, 2);
  assert.equal(failQuiz.passed, false);
  assert.equal(failQuiz.certificateId, null);
  assert.equal(store.getCourseProgress('ux-ui', 2).completedCount, 0);

  // Toggle completion on both lessons -> issues certificate
  const t1 = store.toggleLessonComplete('ux-ui', 'u1', 2);
  assert.equal(t1.completed, true);
  assert.equal(t1.percent, 50);
  assert.equal(t1.certificateId, null);

  const t2 = store.toggleLessonComplete('ux-ui', 'u2', 2);
  assert.equal(t2.completed, true);
  assert.equal(t2.percent, 100);
  assert.match(t2.certificateId, /^LS-[A-Z0-9]{4}-[A-Z0-9]{4}$/);

  // Unmarking a lesson clears certificateId and completedAt
  const t3 = store.toggleLessonComplete('ux-ui', 'u2', 2);
  assert.equal(t3.completed, false);
  assert.equal(t3.percent, 50);
  assert.equal(t3.certificateId, null);
  assert.equal(store.getEnrollment('ux-ui').completedAt, null);

  // Re-completing issues a certificate again
  const t4 = store.setLessonComplete('ux-ui', 'u2', true, 2);
  assert.match(t4.certificateId, /^LS-[A-Z0-9]{4}-[A-Z0-9]{4}$/);

  // resetAll restores initial state
  store.toggleSaveCourse('ux-ui');
  store.resetAll();
  const state = store.getState();
  assert.equal(state.user.signedIn, false);
  assert.deepEqual(state.enrollments, {});
  assert.deepEqual(state.savedCourseIds, []);
});

test('AppStore falls back to in-memory state when localStorage throws', () => {
  const brokenStorage = {
    getItem: () => {
      throw new Error('SecurityError');
    },
    setItem: () => {
      throw new Error('QuotaExceededError');
    },
    removeItem: () => {
      throw new Error('SecurityError');
    },
  };
  const { store } = loadStore({}, brokenStorage);

  store.signIn('Fallback User', 'fb@example.com', 'Student');
  assert.equal(store.getState().user.name, 'Fallback User');
  assert.equal(store.toggleSaveCourse('c1'), true);
  assert.equal(store.isSaved('c1'), true);
});
