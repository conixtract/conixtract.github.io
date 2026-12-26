/* The rules for progress, without any browser dependency. Described in
   ../../CURRICULUM.md under "Rules for progress". The numbers are starting values. */

export const REVIEW_GAPS = [1, 3, 7, 16, 35, 75, 150]; // days until the next review
export const DAYS_TO_LEARN = 3;     // correct recalls on this many different days
export const DAYS_AFTER_LAPSE = 1;  // what a learned item keeps of them after a wrong answer
export const SHARE_TO_MOVE_UP = 0.8;
export const SHARE_TO_STEP_BACK = 0.6;

/* Day number in local time, so that a "day" changes at midnight where the learner is. */
export function dayOf(timestamp) {
  const date = new Date(timestamp);
  return Math.floor((timestamp - date.getTimezoneOffset() * 60000) / 86400000);
}

/* A new item. It is due at once, so its first recall in the session counts. */
export const newRecord = (today) => ({
  intro: today, step: 0, due: today, days: 0, gradedOn: null, learned: false, seen: 0, right: 0,
});

/* Applies one recall (typed or spoken, never multiple choice) to a record.
   Only the first recall of an item on a day changes its state. Later ones on the
   same day are practice.
   Returns { counted, becameLearned, lapsed }. */
export function grade(record, correct, today) {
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
  record.learned = record.days >= DAYS_TO_LEARN;
  return { counted: true, becameLearned: record.learned && !wasLearned, lapsed: false };
}

export const stateOf = (record) => (!record ? 'new' : record.learned ? 'learned' : 'learning');
