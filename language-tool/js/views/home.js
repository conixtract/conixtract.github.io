import { h, icon } from '../dom.js';
import { plural } from '../components.js';
import { levelTile } from '../tiles.js';
import { levels, words, grammar } from '../content.js';
import {
  currentLevel, setLevel, LAST_LEVEL, knownWords, knownSentences, unlockedTopics,
} from '../progress.js';

function sectionLink({ href, iconName, title, status }) {
  return h('li', null,
    h('a', { href, class: 'section-link' },
      icon(iconName),
      h('span', { class: 'section-text' },
        h('span', { class: 'section-title' }, title),
        h('span', { class: 'section-status' }, status))));
}

function levelPanel(refresh) {
  const now = currentLevel();
  const change = (step) => {
    setLevel(now + step);
    refresh();
    // refresh() rebuilds the page: put the focus back on the button, or its neighbour at either end.
    const buttons = [...document.querySelectorAll('.debug button')];
    const same = buttons[step > 0 ? 1 : 0];
    (same.disabled ? buttons.find((b) => !b.disabled) : same)?.focus({ preventScroll: true });
  };

  return h('section', { class: 'levels', 'aria-labelledby': 'levels-title' },
    h('h2', { id: 'levels-title' }, `Level ${now}: ${levels[now - 1].title}`),
    h('ol', { class: 'level-list' }, levels.map(({ id, title }) => {
      const unlocked = id <= now;
      const newWords = words.filter((w) => w.level === id).length;
      const newTopics = grammar.filter((g) => g.level === id).length;
      return h('li', { class: unlocked ? 'level' : 'level level-locked', 'aria-current': id === now ? 'step' : null },
        levelTile(id, unlocked),
        h('div', null,
          h('p', { class: 'level-name' }, `${id}. ${title}`),
          h('p', { class: 'muted' }, `${plural(newWords, 'word')}, ${plural(newTopics, 'grammar topic')}`),
          !unlocked && h('p', { class: 'muted level-state' }, icon('lock'), 'Locked')));
    })),
    h('div', { class: 'debug' },
      h('p', null, h('strong', null, 'Debug'), ' Unlock rules come later. Until then, change the level here.'),
      h('div', { class: 'button-row' },
        h('button', { type: 'button', class: 'button', disabled: now === 1, onclick: () => change(-1) }, 'Decrease level'),
        h('button', { type: 'button', class: 'button', disabled: now === LAST_LEVEL, onclick: () => change(1) }, 'Increase level'))));
}

export function homeView({ refresh }) {
  const wordCount = plural(knownWords().length, 'word');
  return {
    title: null,
    node: h('div', { class: 'home' },
      h('h1', { class: 'visually-hidden' }, 'Overview'),
      h('ul', { class: 'section-list' },
        sectionLink({ href: '#/daily', iconName: 'daily', title: 'Daily exercises', status: 'Not available yet' }),
        sectionLink({
          href: '#/practice', iconName: 'practice', title: 'Vocabulary practice',
          status: `${wordCount} and ${plural(knownSentences().length, 'sentence')} to practise`,
        }),
        sectionLink({ href: '#/dictionary', iconName: 'dictionary', title: 'Dictionary', status: `${wordCount} learned` }),
        sectionLink({
          href: '#/grammar', iconName: 'grammar', title: 'Grammar lookup',
          status: `${plural(unlockedTopics().length, 'topic')} unlocked`,
        })),
      levelPanel(refresh)),
  };
}
