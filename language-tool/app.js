/* Entry point: page frame and routing.

   Routes live behind the # so that every page works on GitHub Pages, which
   can only serve files and knows nothing about addresses like /dictionary/casa. */
import { h, icon, fill } from './js/dom.js';
import { onExternalChange, settings, setSetting } from './js/progress.js';
import { homeView } from './js/views/home.js';
import { dailyView } from './js/views/daily.js';
import { practiceView } from './js/views/practice.js';
import { focusView } from './js/views/focus.js';
import { dictionaryView } from './js/views/dictionary.js';
import { grammarView } from './js/views/grammar.js';
import { recordView } from './js/views/record.js';
import { levelView } from './js/views/level.js';
import { settingsView } from './js/views/settings.js';

const SITE = 'Spanish';
const EXERCISES = ['daily', 'practice', 'focus'];
const NAV = [
  ['', 'Home', 'home'],
  ['daily', 'Daily', 'daily'],
  ['practice', 'Practice', 'practice'],
  ['focus', 'Focus', 'focus'],
  ['dictionary', 'Dictionary', 'dictionary'],
  ['grammar', 'Grammar', 'grammar'],
  ['record', 'Record', 'record'], // not in the bottom bar of small screens
];
const VIEWS = {
  '': (id, context) => homeView(context),
  daily: (id, context) => dailyView(context),
  practice: (id, context) => practiceView(context),
  focus: (id, context) => focusView(context, id),
  dictionary: dictionaryView,
  grammar: grammarView,
  record: () => recordView(),
  level: levelView,
  settings: (id, context) => settingsView(context),
};

const main = document.getElementById('main');
const navLinks = NAV.map(([section, label, iconName]) =>
  h('a', { href: `#/${section}`, 'data-section': section, class: EXERCISES.includes(section) ? 'nav-exercise' : section === 'record' ? 'nav-wide' : null },
    icon(iconName), h('span', null, label)));
document.getElementById('nav').append(...navLinks);
document.getElementById('settings-link').append(icon('settings'));

let section = null;
let view = null;
let address = location.hash;

/* An exercise in progress survives a visit to the dictionary or the grammar:
   its page is kept and shown again when the learner comes back to its section. */
const busy = new Set(); // sections with an exercise in progress
const kept = new Map(); // section → { view, address, scroll }

const contextFor = (name) => ({
  refresh: () => render({ fresh: true }),
  setInSession(active) {
    if (active) busy.add(name); else busy.delete(name);
  },
});

function readRoute() {
  const [name = '', id] = location.hash.replace(/^#\/?/, '').split('/');
  let decoded = id;
  try { decoded = id && decodeURIComponent(id); } catch { /* keep as it is */ }
  return { name: name in VIEWS ? name : '', id: decoded || undefined };
}

/* Shows the page for the current address. Returns the scroll position to go to. */
function render({ fresh = false } = {}) {
  const { name, id } = readRoute();
  if (view && section !== name && busy.has(section)) kept.set(section, { view, address, scroll: window.scrollY });
  const waiting = !fresh && busy.has(name) ? kept.get(name) : null;
  if (waiting) {
    view = waiting.view;
    if (location.hash !== waiting.address) history.replaceState(null, '', waiting.address);
  } else {
    busy.delete(name);
    view = VIEWS[name](id, contextFor(name));
  }
  kept.delete(name);
  section = name;
  address = location.hash;
  fill(main, view.node);
  // On the home page only: the settings icon, and on small screens the whole header.
  document.documentElement.classList.toggle('on-home', name === '');
  // Small screens show one exercise in the bar: the kind that was used last.
  if (EXERCISES.includes(name) && settings().exercise !== name) setSetting('exercise', name);
  for (const link of navLinks) {
    if (link.dataset.section === name) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
    link.classList.toggle('current-exercise', link.dataset.section === settings().exercise);
  }
  updateTitle();
  return waiting ? waiting.scroll : 0;
}

function updateTitle() { document.title = view.title ? `${view.title} – ${SITE}` : SITE; }

history.scrollRestoration = 'manual';
window.addEventListener('hashchange', () => {
  const { name, id } = readRoute();
  if (name === section) {
    if (busy.has(name)) { // an exercise in progress stays where it is
      if (location.hash !== address) history.replaceState(null, '', address);
      return;
    }
    if (view.update) {
      view.update(id);
      address = location.hash;
      updateTitle();
      return;
    }
  }
  const resumed = busy.has(name) && kept.has(name);
  window.scrollTo(0, render());
  if (resumed) return;
  const heading = main.querySelector('h1');
  heading?.setAttribute('tabindex', '-1');
  heading?.focus({ preventScroll: true });
});
onExternalChange(() => { if (busy.size === 0) render({ fresh: true }); });

render();
