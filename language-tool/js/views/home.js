import { h, icon } from '../dom.js';
import { levelWord, plural } from '../components.js';
import { levels, contentOfLevel } from '../content.js';
import {
  currentLevel, isLevelUnlocked, earlyLevel, levelProgress, LAST_LEVEL, knownWords, knownSentences, unlockedTopics,
} from '../progress.js';
import { outlook } from '../session.js';
import { levelsToShow, wordsToOpen, workOfLevel } from '../focus.js';
import { inDays, levelNotice, levelProgressBlock } from './daily.js';
import { recordStatus } from './record.js';

function sectionLink({ href, iconName, title, status }) {
  return h('li', null,
    h('a', { href, class: 'section-link' },
      icon(iconName),
      h('span', { class: 'section-text' },
        h('span', { class: 'section-title' }, title),
        h('span', { class: 'section-status' }, status))));
}

function dailyStatus() {
  const o = outlook();
  if (o.canCheck) return 'Level check ready';
  if (o.checkLocked && !o.reviews && !o.fresh) return 'Level check again tomorrow';
  if (o.known === 0) return `Start here: your first ${plural(o.fresh, 'item')}`;
  const parts = [o.reviews && plural(o.reviews, 'review'), o.fresh && plural(o.fresh, 'new item')].filter(Boolean);
  if (parts.length) return parts.join(' and ');
  return o.nextReview ? `Nothing due. Next review ${inDays(o.nextReview)}.` : 'Nothing due';
}

function focusStatus() {
  const shown = levelsToShow();
  const latest = shown.filter((level) => wordsToOpen(level) === 0).at(-1);
  if (!latest) return `Opens after ${plural(wordsToOpen(shown[0]), 'more word')}`;
  const { sheets, steps, allSteps } = workOfLevel(latest);
  return `Level ${latest}: ${plural(sheets, 'sheet')}, ${steps} of ${allSteps} listening steps`;
}

function levelPanel() {
  const now = currentLevel();
  return h('section', { class: 'levels', 'aria-labelledby': 'levels-title' },
    h('h2', { id: 'levels-title' }, `Level ${now}: ${levels[now - 1].title}`),
    levelProgressBlock(),
    levelNotice(),
    h('ol', { class: 'level-list' }, levels.map(({ id, title, word }) => {
      const unlocked = isLevelUnlocked(id);
      return h('li', null,
        h('a', { class: 'level', href: `#/level/${id}`, 'aria-current': id === now ? 'step' : null },
          levelWord(word, unlocked),
          h('span', { class: 'level-text' },
            h('span', { class: 'level-name' }, `${id}. ${title}`),
            h('span', { class: 'muted' }, id === earlyLevel()
              ? `Open early · ${levelProgress(id).met} of ${levelProgress(id).total} met`
              : `${contentOfLevel(id).words.length} words and phrases`),
            !unlocked && h('span', { class: 'muted level-state' }, icon('lock'), 'Locked'))));
    })),
    isLevelUnlocked(LAST_LEVEL) && h('p', { class: 'muted' }, 'More levels will follow.'));
}

export function homeView() {
  const known = knownWords().length;
  return {
    title: null,
    node: h('div', { class: 'home' },
      h('h1', { class: 'visually-hidden' }, 'Overview'),
      h('ul', { class: 'section-list' },
        sectionLink({ href: '#/daily', iconName: 'daily', title: 'Daily exercises', status: dailyStatus() }),
        sectionLink({
          href: '#/practice', iconName: 'practice', title: 'Vocabulary practice',
          status: known ? `${known} words and phrases, ${plural(knownSentences().length, 'sentence')}` : 'Nothing to practise yet',
        }),
        sectionLink({ href: '#/focus', iconName: 'focus', title: 'Focused practice', status: focusStatus() }),
        sectionLink({
          href: '#/dictionary', iconName: 'dictionary', title: 'Dictionary',
          status: known ? `${known} words and phrases` : 'Fills up as you learn',
        }),
        sectionLink({
          href: '#/grammar', iconName: 'grammar', title: 'Grammar lookup',
          status: `${plural(unlockedTopics().length, 'topic')} unlocked`,
        }),
        sectionLink({ href: '#/record', iconName: 'record', title: 'Track record', status: recordStatus() })),
      levelPanel()),
  };
}
