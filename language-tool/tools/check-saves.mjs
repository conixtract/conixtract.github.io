/* Checks that saved progress survives: every save file in tools/saves/ (one or more
   per format that ever existed) must still load, and the course may change without
   progress being lost. Run from anywhere:
     node language-tool/tools/check-saves.mjs

   When the save format changes, keep the old files here and add new ones. */
import assert from 'node:assert/strict';
import fs from 'node:fs';

const store = {};
globalThis.localStorage = { getItem: (k) => store[k] ?? null, setItem: (k, v) => { store[k] = v; } };
globalThis.window = { addEventListener() {} };
const P = await import('../js/progress.js');
const { words, levels, sentences } = await import('../js/content.js');
const { daysToLearn, MAX_LEARNING } = await import('../js/schedule.js');

const dir = new URL('./saves/', import.meta.url);
const read = (name) => fs.readFileSync(new URL(name, dir), 'utf8');
const use = (save) => { const backup = P.parseBackup(typeof save === 'string' ? save : JSON.stringify({ app: 'language-tool', ...save })); assert(backup, 'not accepted as a backup'); P.replaceState(backup.state); return backup; };
const current = () => JSON.parse(P.exportJson());
const ofLevel = (n) => words.filter((w) => w.level === n);
const learned = (list, today) => Object.fromEntries(list.map((w) => [w.id, { intro: today - 9, step: 2, due: today + 5, days: 3, gradedOn: today - 2, learned: true, seen: 3, right: 3 }]));
let checks = 0;
const check = (name, run) => { try { run(); checks += 1; } catch (error) { console.error(`error    ${name}: ${error.message}`); process.exitCode = 1; } };

// ── Every save file that was ever written ──────────────────────────────────
const expected = {
  'format-1-placeholder.json': { level: 1, settings: { german: 'show', answer: 'choice' } },
  'format-2-beginner.json': { level: 1, stepBack: null },
  'format-2-stepped-back.json': { level: 1, stepBack: { from: 2, manual: false }, unlocked: [1, 2], mission: 1, settings: { german: 'show', speak: 'on' } },
  // Saved when the course had three levels and all were passed. With more levels written, it goes on at level 4.
  'format-2-finished.json': { level: 4, stepBack: null, unlocked: [1, 2, 3, 4] },
  'format-3-level-2.json': { level: 2, stepBack: null, unlocked: [1, 2], mission: 1 },
  'format-3-focused-practice.json': { level: 2, stepBack: null, unlocked: [1, 2], settings: { exercise: 'focus', focusMode: 'paper' } },
  // Steps and a text from before the exercise sheets took the place of four steps, and a sheet in progress.
  'format-3-sheets.json': { level: 2, stepBack: null, unlocked: [1, 2], settings: { focusMode: 'paper' } },
};
for (const name of fs.readdirSync(dir).filter((f) => f.endsWith('.json'))) {
  check(name, () => {
    const want = expected[name];
    assert(want, 'add what this file should load as to check-saves.mjs');
    const original = JSON.parse(read(name));
    const backup = use(read(name));
    assert.equal(backup.level, want.level, 'level');
    assert.equal(P.currentLevel(), want.level, 'level');
    // Words that have left the course since are ignored, everything else is still known.
    const stillInCourse = Object.keys(original.items ?? {}).filter((id) => words.some((w) => w.id === id)).length;
    assert.equal(P.knownWords().length, stillInCourse, 'words met');
    if ('stepBack' in want) assert.deepEqual(P.stepBackInfo(), want.stepBack, 'step back');
    assert.equal(P.isCourseFinished(), want.finished === true, 'finished');
    for (const id of want.unlocked ?? []) assert(P.isLevelUnlocked(id), `level ${id} unlocked`);
    if (want.mission) assert(P.isMissionDone(want.mission), 'mission');
    for (const [key, value] of Object.entries(want.settings ?? {})) assert.equal(P.settings()[key], value, `setting ${key}`);
    if (original.format >= 2) { // every record arrives unchanged
      for (const [id, record] of Object.entries(original.items)) { // every record arrives unchanged, apart from "learned", which follows the rule of today
        const word = words.find((w) => w.id === id);
        const learned = word ? record.days >= daysToLearn(word.level) : record.learned;
        assert.deepEqual(current().items[id], { ...record, learned }, `record of ${id}`);
      }
      assert.deepEqual(current().sentences, original.sentences, 'sentences');
      assert.equal(current().skippedDays, original.skippedDays);
      assert.deepEqual(current().work, original.work ?? {}, 'focused practice');
      assert.deepEqual([current().sheets, current().lastDraw], [original.sheets ?? {}, original.lastDraw ?? []], 'exercise sheets');
    }
    // loading is stable: a second round changes nothing
    const once = current();
    use(P.exportJson());
    assert.deepEqual(current(), once, 'second load differs');
    // and the site works with it
    P.dueItems(); P.newItems(); P.canTakeCheck(); P.levelProgress(P.currentLevel());
  });
}
for (const name of Object.keys(expected)) check(name, () => assert(fs.existsSync(new URL(name, dir)), 'save file is missing'));

// ── The course changes ─────────────────────────────────────────────────────
P.replaceState(P.restore(null)); // the day counter of the last file must not leak into these
const today = P.today();
const base = () => ({ format: P.FORMAT, passed: ['hello'], focus: null, items: learned(ofLevel(1), today), sentences: {}, missions: {}, settings: {} });

check('a word was removed from the course', () => {
  const save = base(); save.items['word-that-is-gone'] = { intro: 1, step: 3, due: 9, days: 3, gradedOn: 5, learned: true, seen: 4, right: 4 };
  use(save);
  assert.equal(P.knownWords().length, ofLevel(1).length); assert.equal(P.currentLevel(), 2);
  assert(current().items['word-that-is-gone'], 'its record is kept in case the word returns');
});
check('words were added to a level that is already passed', () => {
  const save = base(); const kept = ofLevel(1).slice(0, 10); save.items = learned(kept, today); // as if level 1 had only had these 10
  use(save);
  assert.equal(P.currentLevel(), 2); assert.equal(P.stepBackInfo(), null, 'unknown words are not faded words');
  const fresh = P.newItems(); assert.equal(fresh[0].level, 1, 'the added words come first'); assert.equal(fresh.filter((w) => w.level === 1).length, ofLevel(1).length - 10);
  P.gradeItem(kept[0], false); assert.equal(P.stepBackInfo(), null); assert.equal(P.currentLevel(), 2);
});
check('a level was inserted before the ones already passed', () => {
  const save = base(); save.passed = ['where-from', 'small-talk']; save.items = learned([...ofLevel(2), ...ofLevel(3)], today); // "hello" is the new one
  use(save);
  assert.equal(P.currentLevel(), 1); assert(P.isLevelUnlocked(2) && P.isLevelUnlocked(3), 'passed levels stay open'); assert.equal(P.stepBackInfo(), null);
  assert(P.newItems().every((w) => w.level === 1)); assert.equal(P.knownWords().length, ofLevel(2).length + ofLevel(3).length);
  P.debug.learnLevel(); assert(P.canTakeCheck()); assert.equal(P.moveUp(), 4, 'after its check the learner is back where they were: at the first level not passed yet');
});
check('a level was removed', () => {
  const save = base(); save.passed = ['a-level-that-is-gone', 'hello']; save.focus = { key: 'another-gone-level', manual: false }; save.missions = { 'a-level-that-is-gone': true };
  use(save);
  assert.equal(P.currentLevel(), 2); assert.equal(P.stepBackInfo(), null);
  assert(current().passed.includes('a-level-that-is-gone'), 'kept in case the level returns');
});
check('levels were added after the course was finished', () => {
  const save = base(); save.passed = levels.slice(0, -1).map((l) => l.key); save.items = learned(words, today); // as if the last level were new
  use(save);
  assert(!P.isCourseFinished()); assert.equal(P.currentLevel(), levels.length);
});
check('a text of focused practice was removed, or the save is older than focused practice', () => {
  const save = base(); save.work = { 'a-text-that-is-gone': { steps: { gaps: { day: 5, mode: 'type', right: 3, total: 4 } }, writing: 'Hola.' }, broken: 7 };
  use(save);
  assert.deepEqual(current().work['a-text-that-is-gone'].steps.gaps, { day: 5, mode: 'type', right: 3, total: 4 }); assert.equal(current().work.broken, undefined);
  use(base()); assert.deepEqual(current().work, {}); assert.deepEqual(P.workOn('t-at-the-party'), { steps: {}, writing: '' });
  P.recordStep('t-at-the-party', 'listen', { mode: 'type' });
  assert.equal(current().work['t-at-the-party'].steps.listen.mode, 'type');
});
check('exercise sheets: older saves, damaged ones, and finishing a sheet', () => {
  use(base()); assert.deepEqual(P.sheetOn(1), { done: 0, open: null }); assert.deepEqual(P.lastDraw(), []);
  P.finishSheet(1); assert.equal(P.sheetOn(1).done, 0, 'nothing to finish');
  P.startSheet(1, ['gaps', 'order']); assert.deepEqual(P.sheetOn(1).open, ['gaps', 'order']);
  use(P.exportJson()); assert.deepEqual([P.sheetOn(1).open, P.lastDraw()], [['gaps', 'order'], ['gaps', 'order']]);
  P.finishSheet(1); P.finishSheet(1); assert.deepEqual(P.sheetOn(1), { done: 1, open: null }); assert.equal(P.activityOn(P.calendarDay()).focus, 1);
  use({ ...base(), sheets: { hello: { done: -2, open: 'gaps' }, 'a-level-that-is-gone': { done: 3, open: null }, broken: 7 }, lastDraw: { no: 1 } });
  assert.deepEqual([P.sheetOn(1), P.lastDraw()], [{ done: 0, open: null }, []]); assert.deepEqual(current().sheets['a-level-that-is-gone'], { done: 3, open: null });
});
check('the rule for "learned" changed after the progress was saved', () => {
  const save = base(); const [first, second] = ofLevel(1);
  save.items[first.id] = { ...save.items[first.id], days: daysToLearn(1), learned: false }; // enough days under the rule of today
  save.items[second.id] = { ...save.items[second.id], days: daysToLearn(1) - 1, learned: true }; // too few
  use(save);
  assert.equal(current().items[first.id].learned, true); assert.equal(current().items[second.id].learned, false);
});
check('more words are being learned than the limit allows', () => {
  const save = base(); save.passed = []; save.items = Object.fromEntries(words.slice(0, MAX_LEARNING + 5).map((w) => [w.id, { intro: today, step: 1, due: today + 1, days: 1, gradedOn: today, learned: false, seen: 1, right: 1 }]));
  use(save);
  assert.equal(P.knownWords().length, MAX_LEARNING + 5, 'nothing is taken away'); assert.deepEqual(P.newItems(), []); assert(P.isLearningFull());
});
check('a failed level check locks the check for that day only, and old saves have no lock', () => {
  const save = base(); save.passed = []; save.items = learned(ofLevel(1), today); use(save);
  assert.equal(current().checkFailed, null); assert(P.canTakeCheck()); assert(!P.isCheckLocked());
  P.failCheck(); assert(!P.canTakeCheck()); assert(P.isCheckLocked());
  use(JSON.stringify(current())); assert(!P.canTakeCheck(), 'the lock is saved');
  P.debug.skipDay(); assert(P.canTakeCheck(), 'open again the next day'); assert.equal(P.moveUp(), 2); assert.equal(current().checkFailed, null);
  use(JSON.stringify({ ...current(), checkFailed: 'nonsense' })); assert.equal(current().checkFailed, null);
  use(JSON.stringify({ ...current(), checkFailed: { key: 'a-level-that-is-gone', day: P.today() } })); assert(!P.isCheckLocked(), 'a lock for another level does not count');
});
check('levels switched off in vocabulary practice are kept, and old saves have all levels on', () => {
  use(base()); assert.deepEqual(current().practiceOff, []); assert(P.isPracticeLevelOn(1) && P.isPracticeLevelOn(2));
  P.setPracticeLevel(1, false); P.setPracticeLevel(1, false); assert.deepEqual(current().practiceOff, ['hello']); assert(!P.isPracticeLevelOn(1));
  use(JSON.stringify({ ...current(), practiceOff: ['hello', 'a-level-that-is-gone', 7, 'hello'] }));
  assert.deepEqual(current().practiceOff, ['hello', 'a-level-that-is-gone'], 'a level that is gone is kept in case it returns'); assert(!P.isPracticeLevelOn(1)); assert(P.isPracticeLevelOn(2));
  P.setPracticeLevel(1, true); assert(P.isPracticeLevelOn(1)); assert.deepEqual(current().practiceOff, ['a-level-that-is-gone']);
  use(JSON.stringify({ ...current(), practiceOff: 'nonsense' })); assert.deepEqual(current().practiceOff, []);
});
check('meeting the next level early can be switched off, and is on in old saves', () => {
  const save = base(); save.passed = []; save.items = learned(ofLevel(1), today); use(save);
  assert.equal(P.settings().early, 'on'); assert.equal(P.earlyLevel(), 2); assert(P.newItems().every((w) => w.level === 2)); assert(P.newItems().length > 0); assert(!P.isEarlyPaused());
  P.setSetting('early', 'off'); assert.deepEqual(P.newItems(), []); assert(P.isEarlyPaused()); assert.equal(P.earlyLevel(), 2, 'the level stays open to read');
  use(JSON.stringify(current())); assert.equal(P.settings().early, 'off', 'the choice is saved'); assert.deepEqual(P.newItems(), []);
  assert.equal(P.moveUp(), 2); assert(P.newItems().every((w) => w.level === 2) && P.newItems().length > 0, 'the current level is never switched off'); assert(!P.isEarlyPaused());
  use(JSON.stringify({ ...current(), settings: { ...current().settings, early: 'nonsense' } })); assert.equal(P.settings().early, 'on');
});
check('vocabulary practice keeps its notes, and old saves start without any', () => {
  use(base()); const [w] = ofLevel(1); const s = P.knownSentences()[0];
  assert.deepEqual(current().practiceRounds, { words: 0, sentences: 0 }); assert(!P.isMissedInPractice(w)); assert(!P.wasAskedLastRound(w, 'words')); assert.equal(P.sentenceStreak(s), 0);
  const before = { ...current().items[w.id] };
  P.startPracticeRound('words'); P.notePractice(w, false, 'words'); assert(P.isMissedInPractice(w)); assert(P.wasAskedLastRound(w, 'words'));
  assert.deepEqual(current().items[w.id], { ...before, asked: 1, again: true }, 'the schedule of the word is untouched');
  P.startPracticeRound('sentences'); P.recordSentence(s, true); P.notePractice(s, true, 'sentences'); P.recordSentence(s, true); assert.equal(P.sentenceStreak(s), 2); P.recordSentence(s, false); assert.equal(P.sentenceStreak(s), 0);
  use(JSON.stringify(current())); assert(P.isMissedInPractice(w), 'kept'); assert.deepEqual(current().practiceRounds, { words: 1, sentences: 1 }); assert.deepEqual(current().sentences[s.id], { seen: 3, right: 2, streak: 0, asked: 1 });
  P.startPracticeRound('words'); assert(!P.wasAskedLastRound(w, 'words')); P.notePractice(w, true, 'words'); assert(!P.isMissedInPractice(w)); assert(!('again' in current().items[w.id]));
  use(JSON.stringify({ ...current(), practiceRounds: 'nonsense', sentences: { [s.id]: { seen: 4, right: 4 } } })); assert.deepEqual(current().practiceRounds, { words: 0, sentences: 0 }); assert.equal(P.sentenceStreak(s), 3, 'a sentence from before the streak was counted starts from its totals');
});
check('the number of questions in a round is kept, and a number that is not offered falls back', () => {
  use(base()); assert.equal(P.settings().questions, 10);
  P.setSetting('questions', 35); use(JSON.stringify(current())); assert.equal(P.settings().questions, 35);
  for (const bad of [0, 3, 12, 55, '20', null]) { use(JSON.stringify({ ...current(), settings: { ...current().settings, questions: bad } })); assert.equal(P.settings().questions, 10, String(bad)); }
});
check('the daily limit is kept and old saves have none of their own', () => {
  const save = base(); save.passed = []; save.items = {}; use(save); assert.equal(P.settings().perDay, P.NEW_PER_DAY.max);
  P.setSetting('perDay', 5); use(JSON.stringify(current())); assert.equal(P.settings().perDay, 5); assert.equal(P.newItems().length, 5);
  use(JSON.stringify({ ...current(), settings: { ...current().settings, perDay: 7 } })); assert.equal(P.settings().perDay, P.NEW_PER_DAY.max);
});
check('which version of a sentence comes next is kept, and old saves start with the first', () => {
  const s = sentences.find((x) => x.other); use({ ...base(), sentences: { [s.id]: { seen: 4, right: 4 } } }); assert.equal(P.versionOf(s).es, s.es);
  P.recordSentence(P.versionOf(s), true); use(JSON.stringify(current())); assert.equal(P.versionOf(s).es, s.other.es); P.recordSentence(P.versionOf(s), false); assert.equal(P.versionOf(s).es, s.other.es, 'after a miss the same one again');
});
check('the track record is kept, repaired where damaged, and worked out for saves from before it', () => {
  const day = P.calendarDay(); const save = base(); delete save.log; save.skippedDays = 0; save.items = { hola: { intro: day - 3 }, gracias: { intro: day - 3 }, si: { intro: 0 } };
  save.work = { x: { steps: { listen: { day: day - 2, mode: 'type' }, gaps: { day: day - 2 } } } }; use(save);
  assert.deepEqual([P.activityOn(day - 3).daily, P.activityOn(day - 2).focus, P.firstActiveDay()], [1, 2, day - 3]); assert.equal(P.activityOn(day - 3).estimated, true);
  P.logDone('daily'); P.logDone('practice'); P.logDone('practice'); P.failCheck(); P.moveUp(); use(JSON.stringify(current()));
  const { daily, practice, focus, failed, passed, estimated } = P.activityOn(day); assert.deepEqual([daily, practice, focus, failed, passed.length, estimated], [1, 2, 0, 1, 1, undefined]); assert.equal(P.activityOn(day - 3).daily, 1);
  use(JSON.stringify({ ...current(), log: { [day]: { daily: -1, practice: 'x', passed: 'hello', later: 7 }, nonsense: { daily: 1 }, [day - 1]: null } })); assert.deepEqual(P.activityOn(day), { daily: 0, practice: 0, focus: 0, failed: 0, questions: 0, passed: [], later: 7 }); assert.equal(P.firstActiveDay(), day);
});
check('the questions of vocabulary practice are counted, older rounds are taken as ten each', () => {
  const day = P.calendarDay(); const entry = { daily: 1, practice: 3, focus: 0, failed: 0, passed: [] };
  use({ ...base(), log: { [day]: entry, [day - 1]: { ...entry, questions: 45 }, [day - 2]: { ...entry, questions: 'x' }, [day - 3]: { ...entry, practice: 0 } } });
  assert.deepEqual([0, 1, 2, 3].map((n) => P.activityOn(day - n).questions), [30, 45, 30, 0]);
  P.logDone('practice', 50); P.logDone('practice', 3); P.logDone('daily'); use(P.exportJson());
  assert.deepEqual([P.activityOn(day).practice, P.activityOn(day).questions, P.activityOn(day - 1).questions], [5, 83, 45]);
});
check('a word was renamed', () => {
  const state = P.restore({ format: P.FORMAT, items: { 'old-id': { days: 3, learned: true, due: 7 }, 'other-old': { days: 1 }, hola: { days: 2 } } }, { 'old-id': 'gracias', 'other-old': 'hola' });
  assert.equal(state.items.gracias.days, 3); assert(state.items.gracias.learned); assert.equal(state.items['old-id'], undefined);
  assert.equal(state.items.hola.days, 2, 'an existing record is not overwritten');
});
check('a save from a newer version of the site', () => {
  const save = base(); save.format = P.FORMAT + 4; save.somethingNew = { a: 1 }; save.items.hola.ease = 2.5; save.settings.newSetting = 'x';
  use(save);
  assert.equal(P.currentLevel(), 2);
  const after = current(); assert.equal(after.format, P.FORMAT + 4); assert.deepEqual(after.somethingNew, { a: 1 }); assert.equal(after.items.hola.ease, 2.5); assert.equal(after.settings.newSetting, 'x');
});
check('the review ladder became shorter', () => {
  const save = base(); save.items.hola = { ...save.items.hola, step: 40, due: today, gradedOn: null };
  use(save);
  P.gradeItem(words.find((w) => w.id === 'hola'), true); assert(Number.isInteger(current().items.hola.due) && current().items.hola.due > today);
});
check('damaged parts fall back one by one', () => {
  use({ format: P.FORMAT, passed: 'hello', focus: 7, items: { hola: { due: 'x', learned: 1, days: 1 }, gracias: 'nonsense' }, sentences: [], missions: null, settings: { speak: 'loud', german: 'show' }, skippedDays: -3 });
  assert.equal(P.currentLevel(), 1); assert.equal(P.knownWords().length, 1); assert.equal(current().items.hola.days, 1); assert.equal(current().items.hola.learned, false);
  assert.equal(P.settings().speak, 'off'); assert.equal(P.settings().german, 'show');
  for (const junk of ['', 'null', '[]', '"text"', '{"app":"other","format":3}', '{"app":"language-tool"}', '{"app":"language-tool","format":"3"}']) assert.equal(P.parseBackup(junk), null, junk);
  for (const junk of [null, 5, [], 'x', { format: 'new' }]) assert.equal(P.restore(junk).passed.length, 0);
});
check('deleting progress keeps the settings', () => {
  use({ ...base(), settings: { german: 'show' } }); P.reset();
  assert.equal(P.knownWords().length, 0); assert.equal(P.currentLevel(), 1); assert.equal(P.settings().german, 'show');
});

console.log(process.exitCode ? 'Saved progress is NOT safe.' : `Saved progress is safe: ${checks} checks passed.`);
