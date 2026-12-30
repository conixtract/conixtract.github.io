/* The rules for progress, without any browser dependency. Described in
   ../../CURRICULUM.md under "Rules for progress". The numbers are starting values. */

export const REVIEW_GAPS = [1, 3, 7, 16, 35, 75, 150]; // days until the next review
export const DAYS_TO_LEARN = 3;     // correct recalls on this many different days
export const EARLY_LEVELS = 3;      // up to this level the words are easy and return in every later sentence,
export const DAYS_TO_LEARN_EARLY = 2; // so they need fewer days
export const MAX_LEARNING = 60;     // no new words while this many are still being learned
export const DAY_STARTS_AT_HOUR = 4; // a late session still belongs to its evening
export const DAYS_AFTER_LAPSE = 1;  // what a learned item keeps of them after a wrong answer
export const SHARE_TO_MOVE_UP = 0.8;
export const SHARE_TO_STEP_BACK = 0.6;

export const daysToLearn = (level) => (level <= EARLY_LEVELS ? DAYS_TO_LEARN_EARLY : DAYS_TO_LEARN);

/* Day number in the learner's local time. The day changes at 4 in the morning, so
   that two recalls on different days have a night between them (finding 29). */
export function dayOf(timestamp) {
  const shifted = timestamp - DAY_STARTS_AT_HOUR * 3600000;
  return Math.floor((shifted - new Date(shifted).getTimezoneOffset() * 60000) / 86400000);
}

/* Day numbers and dates. A day number stands for a date and has no time zone, hence UTC.
   month: 0 to 11, weekday: 0 for Monday. */
export const dayAt = (year, month, date) => Math.floor(Date.UTC(year, month, date) / 86400000);
export function partsOf(day) {
  const d = new Date(day * 86400000);
  return { year: d.getUTCFullYear(), month: d.getUTCMonth(), date: d.getUTCDate(), weekday: (d.getUTCDay() + 6) % 7 };
}

/* A new item. It is due at once, so its first recall in the session counts. */
export const newRecord = (today) => ({
  intro: today, step: 0, due: today, days: 0, gradedOn: null, learned: false, seen: 0, right: 0,
});

/* Applies one recall (typed or spoken, never multiple choice) to a record.
   Only the first recall of an item on a day changes its state. Later ones on the
   same day are practice.
   needed: on how many different days the item has to be recalled to count as learned.
   Returns { counted, becameLearned, lapsed }. */
export function grade(record, correct, today, needed = DAYS_TO_LEARN) {
  record.seen += 1;
  if (correct) record.right += 1;
  if (record.gradedOn === today) return { counted: false, becameLearned: false, lapsed: false };
  record.gradedOn = today;
  const wasLearned = record.learned;

  if (!correct) {
    record.step = 0;
    record.due = today + 1;
    record.days = Math.min(record.days, DAYS_AFTER_LAPSE);
    record.learned = false;
    return { counted: true, becameLearned: false, lapsed: wasLearned };
  }
  record.days += 1;
  if (record.due <= today) { // an early repetition counts as a day but does not move the review
    const step = Math.min(record.step, REVIEW_GAPS.length - 1); // the ladder may have changed since
    record.due = today + REVIEW_GAPS[step];
    record.step = Math.min(step + 1, REVIEW_GAPS.length - 1);
  }
  record.learned = record.days >= needed;
  return { counted: true, becameLearned: record.learned && !wasLearned, lapsed: false };
}

export const stateOf = (record) => (!record ? 'new' : record.learned ? 'learned' : 'learning');
