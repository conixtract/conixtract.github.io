/* Entry point: page frame and routing.

   Routes live behind the # so that every page works on GitHub Pages, which
   can only serve files and knows nothing about addresses like /dictionary/casa. */
import { h, icon } from './js/dom.js';
import { onExternalChange } from './js/progress.js';
import { homeView } from './js/views/home.js';
import { dailyView } from './js/views/daily.js';
import { practiceView } from './js/views/practice.js';
import { dictionaryView } from './js/views/dictionary.js';
import { grammarView } from './js/views/grammar.js';
import { levelView } from './js/views/level.js';
import { settingsView } from './js/views/settings.js';

const SITE = 'Spanish';
const NAV = [
  ['', 'Home', 'home'],
  ['daily', 'Daily', 'daily'],
  ['practice', 'Practice', 'practice'],
  ['dictionary', 'Dictionary', 'dictionary'],
  ['grammar', 'Grammar', 'grammar'],
];
const context = { refresh: () => render(), setInSession };
const VIEWS = {
  '': () => homeView(context),
  daily: () => dailyView(context),
  practice: () => practiceView(context),
  dictionary: dictionaryView,
  grammar: grammarView,
  level: levelView,
  settings: () => settingsView(context),
};

const main = document.getElementById('main');
const navLinks = NAV.map(([section, label, iconName]) =>
  h('a', { href: `#/${section}`, 'data-section': section }, icon(iconName), h('span', null, label)));
document.getElementById('nav').append(...navLinks);
document.getElementById('settings-link').append(icon('settings'));

let section = null;
let view = null;

/* During a practice session small screens hide the navigation. */
function setInSession(active) { document.body.classList.toggle('in-session', active); }

function readRoute() {
  const [name = '', id] = location.hash.replace(/^#\/?/, '').split('/');
  let decoded = id;
  try { decoded = id && decodeURIComponent(id); } catch { /* keep as it is */ }
  return { name: name in VIEWS ? name : '', id: decoded || undefined };
}

function render() {
  const { name, id } = readRoute();
  setInSession(false);
  section = name;
  view = VIEWS[name](id);
  main.replaceChildren(view.node);
  // On the home page only: the settings icon, and on small screens the whole header.
  document.documentElement.classList.toggle('on-home', name === '');
  for (const link of navLinks) {
    if (link.dataset.section === name) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  updateTitle();
}

function updateTitle() { document.title = view.title ? `${view.title} – ${SITE}` : SITE; }

history.scrollRestoration = 'manual';
window.addEventListener('hashchange', () => {
  const { name, id } = readRoute();
  if (name === section && view.update) {
    view.update(id);
    updateTitle();
    return;
  }
  render();
  window.scrollTo(0, 0);
  const heading = main.querySelector('h1');
  heading?.setAttribute('tabindex', '-1');
  heading?.focus({ preventScroll: true });
});
onExternalChange(() => { if (!document.body.classList.contains('in-session')) render(); });

render();
