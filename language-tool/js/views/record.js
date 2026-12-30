/* Track record: one month as a pixel calendar. Every day shows a row of squares for each
   kind of practice, one square per session. A passed level check marks the whole day. */
import { h, icon, fill } from '../dom.js';
import { backLink, plural } from '../components.js';
import { levels } from '../content.js';
import { calendarDay, activityOn, firstActiveDay } from '../progress.js';
import { dayAt, partsOf } from '../schedule.js';

const SQUARES = 4; // the most that are drawn for one kind on one day
/* In the order of the rows within a day. The colours are in style.css under .kind-… */
const KINDS = [
  { id: 'daily', label: 'Daily exercises', one: 'session' },
  { id: 'practice', label: 'Vocabulary practice', one: 'round' },
  { id: 'focus', label: 'Focused practice', one: 'step' },
];
const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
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
  const totals = h('div');

  const squares = (kind, count) => h('span', { class: `squares kind-${kind}` },
    Array.from({ length: Math.min(count, SQUARES) }, () => h('i')));

  function dayCell(day) {
    const { date } = partsOf(day);
    if (day > today) return h('td', null, h('span', { class: 'day day-ahead' }, h('span', { class: 'day-head' }, String(date))));
    const activity = activityOn(day);
    const texts = describe(activity);
    const name = `${date} ${MONTHS[month % 12]}`;
    return h('td', null, h('button', {
      type: 'button',
      class: ['day', activity?.passed.length && 'day-passed', day === today && 'day-today'].filter(Boolean).join(' '),
      'data-day': day,
      'aria-pressed': String(day === selected),
      'aria-current': day === today ? 'date' : null,
      'aria-label': `${name}: ${texts.join(', ') || 'no practice'}`,
      title: texts.join('\n') || null,
      onclick: () => {
        selected = day;
        for (const button of calendar.querySelectorAll('button')) button.setAttribute('aria-pressed', String(Number(button.dataset.day) === day));
        drawDetail();
      },
    },
    h('span', { class: 'day-head' }, String(date),
      activity?.passed.length ? icon('flag') : activity?.failed > 0 && icon('flag')),
    activity && KINDS.map(({ id }) => squares(id, activity[id]))));
  }

  function drawDetail() {
    if (selected === null) return fill(detail, h('p', { class: 'muted' }, 'Choose a day to see what you did.'));
    const { date, weekday } = partsOf(selected);
    const texts = describe(activityOn(selected));
    return fill(detail,
      h('h3', null, `${WEEKDAYS[weekday]}, ${date} ${MONTHS[month % 12]}${selected === today ? ' (today)' : ''}`),
      texts.length ? h('ul', null, texts.map((text) => h('li', null, text))) : h('p', { class: 'muted' }, 'No practice.'));
  }

  function draw() {
    title.textContent = nameOf(month);
    earlier.disabled = month <= firstMonth;
    later.disabled = month >= thisMonth;
    const days = daysOf(month);
    const cells = [...Array(partsOf(days[0]).weekday).fill(null), ...days];
    const weeks = Array.from({ length: Math.ceil(cells.length / 7) }, (_, i) => cells.slice(i * 7, i * 7 + 7));
    fill(calendar, h('table', { class: 'calendar', 'aria-label': nameOf(month) },
      h('thead', null, h('tr', null, WEEKDAYS.map((name) => h('th', { scope: 'col', abbr: name }, name.slice(0, 2))))),
      h('tbody', null, weeks.map((week) => h('tr', null, week.map((day) => (day === null ? h('td') : dayCell(day))))))));
    drawDetail();

    const active = days.map(activityOn).filter(Boolean);
    const sum = (count) => active.reduce((n, activity) => n + count(activity), 0);
    const passed = sum((a) => a.passed.length);
    const failed = sum((a) => a.failed);
    fill(totals,
      h('dl', { class: 'legend' },
        KINDS.map(({ id, label, one }) => h('div', null,
          h('dt', null, squares(id, 1), label), h('dd', null, plural(sum((a) => a[id]), one)))),
        h('div', null, h('dt', null, h('span', { class: 'flag-passed' }, icon('flag')), 'Level check passed'), h('dd', null, String(passed))),
        h('div', null, h('dt', null, h('span', { class: 'flag-open' }, icon('flag')), 'Level check not passed'), h('dd', null, String(failed)))),
      h('p', { class: 'muted' }, `One square for each, up to ${SQUARES}. A session, round or step counts when it is finished.`),
      active.some((a) => a.estimated) && h('p', { class: 'muted' }, 'Some of these days are from before this page existed. They are worked out from your saved words, so rounds of vocabulary practice and level checks are missing.'));
  }
  draw();

  return {
    title: 'Track record',
    node: h('div', { class: 'page-narrow record' },
      h('div', null, backLink('#/', 'Home'), h('h1', null, 'Track record')),
      h('div', { class: 'month-bar' }, earlier, title, later),
      calendar,
      detail,
      h('section', null, h('h2', null, 'This month in numbers'), totals)),
  };
}
