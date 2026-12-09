const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadDataModule() {
  const code = fs.readFileSync(path.join(__dirname, '..', 'js', 'data.js'), 'utf8');
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  return sandbox.window;
}

test('COURSE_CATALOG contains 9 valid courses across 5 categories', () => {
  const win = loadDataModule();
  assert.ok(Array.isArray(win.COURSE_CATALOG));
  assert.equal(win.COURSE_CATALOG.length, 9);

  const categories = new Set(win.COURSE_CATALOG.map((c) => c.category));
  assert.deepEqual(
    [...categories].sort(),
    ['AI & Machine Learning', 'Business', 'Data Science', 'UX Design', 'Web Development']
  );

  const ids = new Set();
  for (const course of win.COURSE_CATALOG) {
    assert.ok(!ids.has(course.id), `Duplicate course id: ${course.id}`);
    ids.add(course.id);
    assert.equal(course.modules.length, 3, `${course.id} must have 3 modules`);
    const lessons = win.CatalogData.getAllLessons(course);
    assert.ok(lessons.length >= 9, `${course.id} must have at least 9 lessons`);
    assert.ok(lessons.some((l) => l.type === 'quiz'), `${course.id} must include a quiz`);
    assert.ok(lessons.some((l) => l.type === 'reading'), `${course.id} must include a reading`);
    for (const lesson of lessons) {
      if (lesson.type === 'quiz') {
        assert.ok(Array.isArray(lesson.questions) && lesson.questions.length >= 3);
        for (const q of lesson.questions) {
          assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
        }
      }
    }
  }
});

test('CatalogData helpers resolve courses and lessons accurately', () => {
  const win = loadDataModule();
  const first = win.COURSE_CATALOG[0];
  assert.equal(win.CatalogData.getCourseById(first.id).title, first.title);
  assert.equal(win.CatalogData.getCourseById('does-not-exist'), null);

  const lessons = win.CatalogData.getAllLessons(first);
  assert.equal(win.CatalogData.getTotalLessonCount(first), lessons.length);
  const found = win.CatalogData.getLessonById(first, lessons[1].id);
  assert.equal(found.lesson.id, lessons[1].id);
  assert.equal(found.module.id, first.modules[0].id);
  assert.equal(win.CatalogData.getLessonById(first, 'missing'), null);
});
