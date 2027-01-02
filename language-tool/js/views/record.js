/* Track record: one month as a pixel calendar. Every day is one square. The more points it
   has, the more its green stands out. A passed level check makes it gold. */
import { h, icon, fill } from '../dom.js';
import { backLink, plural } from '../components.js';
import { levels } from '../content.js';
import { calendarDay, activityOn, firstActiveDay } from '../progress.js';
import { dayAt, partsOf } from '../schedule.js';

/* Points for the effort, chosen by the user. A level check that was not passed is as much work
   as a daily session. One that was passed gives no points, because its day is gold anyway.
   Rounds of vocabulary practice differ in length, so their questions count: ten are a point. */
const POINTS = { daily: 2, failed: 2, focus: 5, questions: 1 / 10 };
/* From how many points a day gets the next shade. A single question is enough for the first.
   Fixed, so that the colour of a day does not change when another day has more. The colours
   are in style.css under .day-… */
const SHADES_FROM = [0.1, 5, 10, 20, 30];

/* Rounded to tenths, because sums of them are not exact. */
const pointsOf = (activity) => Math.round(10 * Object.entries(POINTS).reduce((sum, [kind, points]) => sum + points * (activity?.[kind] ?? 0), 0)) / 10;
const colourOf = (activity) => (activity?.passed.length ? 'passed' : SHADES_FROM.filter((from) => pointsOf(activity) >= from).length);

/* How often each kind was done, added up below the calendar for the whole month. */
const TOTALS = [
  { label: 'Level check passed', times: (a) => a.passed.length },
  { label: 'Focused practice', times: (a) => a.focus },
  { label: 'Daily exercises', times: (a) => a.daily },
  { label: 'Vocabulary practice', times: (a) => a.practice },
];

const KINDS = [
  { id: 'daily', label: 'Daily exercises', one: 'session' },
  { id: 'practice', label: 'Vocabulary practice', one: 'round' },
  { id: 'focus', label: 'Focused practice', one: 'task' },
];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/* Months are counted through, so that the one before January is December. */
const monthOf = (day) => { const { year, month } = partsOf(day); return year * 12 + month; };
const firstDayOf = (month) => dayAt(Math.floor(month / 12), month % 12, 1);
const daysOf = (month) => { const first = firstDayOf(month); return Array.from({ length: firstDayOf(month + 1) - first }, (_, i) => first + i); };
const nameOf = (month) => `${MONTHS[month % 12]} ${Math.floor(month / 12)}`;

const levelNumbers = (keys) => keys.map((key) => levels.findIndex((l) => l.key === key) + 1).filter((n) => n > 0);
/* 'Level 3 passed'. A level that no longer exists in the course has no number. */
const passedText = (keys) => {
  const numbers = levelNumbers(keys);
  return numbers.length ? `${numbers.length > 1 ? 'Levels' : 'Level'} ${numbers.join(' and ')} passed` : 'Level check passed';
};
/* What was done on a day, one text for each kind. */
function describe(activity) {
  if (!activity) return [];
  return [
    activity.passed.length > 0 && passedText(activity.passed),
    activity.failed > 0 && 'Level check taken, not passed yet',
    ...KINDS.map(({ id, label, one }) => activity[id] > 0
      && `${label}: ${activity.estimated && id === 'daily' ? 'at least ' : ''}${plural(activity[id], one)}`),
  ].filter(Boolean);
}

/* For the home page. */
export function recordStatus() {
  const month = monthOf(calendarDay());
  const active = daysOf(month).filter(activityOn).length;
  return active ? `Active on ${plural(active, 'day')} in ${MONTHS[month % 12]}` : 'Your practice in a calendar';
}

export function recordView() {
  const today = calendarDay();
  const thisMonth = monthOf(today);
  const firstMonth = Math.min(monthOf(firstActiveDay() ?? today), thisMonth);
  let month = thisMonth;
  let selected = today;

  const title = h('h2', { class: 'month-title', 'aria-live': 'polite' });
  const step = (by, label, iconName) => h('button', {
    type: 'button', class: 'button month-step', 'aria-label': label,
    onclick: () => { month += by; selected = month === thisMonth ? today : null; draw(); },
  }, icon(iconName));
  const earlier = step(-1, 'Earlier month', 'back');
  const later = step(1, 'Later month', 'forward');
  const calendar = h('div');
  const detail = h('div', { class: 'day-detail', role: 'status' });
  const totals = h('dl', { class: 'month-totals' });

  function daySquare(day) {
    if (day > today) return h('li', { 'aria-hidden': 'true' }, h('span', { class: 'day day-ahead' }));
    const activity = activityOn(day);
    const name = `${partsOf(day).date} ${MONTHS[month % 12]}`;
    const points = pointsOf(activity);
    const texts = [points > 0 && plural(points, 'point'), ...describe(activity)].filter(Boolean);
    return h('li', null, h('button', {
      type: 'button',
      class: `day day-${colourOf(activity)}`,
      'data-day': day,
      'aria-pressed': String(day === selected),
      'aria-current': day === today ? 'date' : null,
      'aria-label': `${name}: ${texts.join(', ') || 'no practice'}`,
      title: [name, ...texts].join('\n'),
      onclick: () => {
        selected = day;
        for (const button of calendar.querySelectorAll('button')) button.setAttribute('aria-pressed', String(Number(button.dataset.day) === day));
        drawDetail();
      },
    }));
  }

  function drawDetail() {
    if (selected === null) return fill(detail, h('p', { class: 'muted' }, 'Choose a day to see what you did.'));
    const { date } = partsOf(selected);
    const texts = describe(activityOn(selected));
    return fill(detail,
      h('h3', null, `${date} ${MONTHS[month % 12]}${selected === today ? ' (today)' : ''}`),
      texts.length ? h('ul', null, texts.map((text) => h('li', null, text))) : h('p', { class: 'muted' }, 'No practice.'));
  }

  function draw() {
    title.textContent = nameOf(month);
    earlier.disabled = month <= firstMonth;
    later.disabled = month >= thisMonth;
    const days = daysOf(month);
    fill(calendar, h('ol', { class: 'calendar', 'aria-label': nameOf(month) }, days.map(daySquare)));
    drawDetail();

    const active = days.map(activityOn).filter(Boolean);
    fill(totals, TOTALS.map(({ label, times }) => h('div', null,
      h('dt', null, label), h('dd', null, String(active.reduce((sum, activity) => sum + times(activity), 0))))));
  }
  draw();

  return {
    title: 'Track record',
    node: h('div', { class: 'page-narrow record' },
      h('div', null, backLink('#/', 'Home'), h('h1', null, 'Track record')),
      h('div', { class: 'month-bar' }, earlier, title, later),
      calendar,
      detail,
      h('section', null, h('h2', null, 'Whole month'), totals)),
  };
}
