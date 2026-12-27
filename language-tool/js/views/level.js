/* Overview of what one level contains. Also available for locked levels. */
import { h, icon } from '../dom.js';
import {
  es, langTag, backLink, levelWord, example, checkbox, plural,
} from '../components.js';
import { levels, contentOfLevel } from '../content.js';
import { spanishOf } from '../practice.js';
import {
  currentLevel, isLevelUnlocked, earlyLevel, isKnown, canTakeCheck, isCheckLocked, isMissionDone, setMissionDone,
} from '../progress.js';
import { levelProgressBlock } from './daily.js';

const EXAMPLE_COUNT = 3;

export function levelView(param) {
  const level = levels.find((l) => String(l.id) === param);
  if (!level) {
    return {
      title: 'Level',
      node: h('div', { class: 'page-narrow' }, backLink('#/', 'Home'), h('p', null, 'This level does not exist.')),
    };
  }
  const unlocked = isLevelUnlocked(level.id);
  const { words, topics, sentences } = contentOfLevel(level.id);
  const entry = (className, href, open, ...content) => (open
    ? h('a', { class: className, href }, content)
    : h('span', { class: className }, content));

  return {
    title: `Level ${level.id}`,
    node: h('div', { class: 'page-narrow level-page' },
      h('div', null,
        backLink('#/', 'Home'),
        h('div', { class: 'level-head' },
          levelWord(level.word, unlocked),
          h('div', null,
            h('h1', null, `Level ${level.id}: ${level.title}`),
            h('p', null, level.summary),
            !unlocked && h('p', { class: 'muted level-state' }, icon('lock'), 'Locked. This is a preview.')))),
      unlocked && h('section', null,
        h('h2', null, 'Progress'),
        levelProgressBlock(level.id),
        level.id === earlyLevel() && h('p', { class: 'muted' }, `This level is open early: you can already meet its words. It counts once level ${level.id - 1} is passed.`),
        level.id === currentLevel() && isCheckLocked() && h('p', { class: 'muted' }, 'The level check was not passed today. You can take it again tomorrow.'),
        level.id === currentLevel() && canTakeCheck()
          && h('p', null, h('a', { class: 'button button-primary', href: '#/daily' }, 'Go to the level check'))),
      h('section', null,
        h('h2', null, 'Practise it'),
        h('p', null, level.mission),
        unlocked && checkbox('Done', isMissionDone(level.id), (done) => setMissionDone(level.id, done))),
      h('section', null,
        h('h2', null, plural(topics.length, 'grammar topic')),
        h('ul', { class: 'topic-list' }, topics.map((topic) => h('li', null,
          entry('entry', `#/grammar/${topic.id}`, unlocked,
            h('span', { class: 'entry-title' }, topic.title.en),
            h('span', { class: 'entry-note' }, topic.summary.en)))))),
      h('section', null,
        h('h2', null, `${words.length} words and phrases`),
        h('ul', { class: 'word-list' }, words.map((word) => h('li', null,
          entry('word-entry', `#/dictionary/${word.id}`, isKnown(word),
            es(spanishOf(word)), h('span', { class: 'muted' }, langTag('en'), word.en[0])))))),
      sentences.length > 0 && h('section', null,
        h('h2', null, `${plural(sentences.length, 'sentence')} to practise`),
        sentences.length > EXAMPLE_COUNT && h('p', { class: 'muted' }, 'For example:'),
        h('ul', { class: 'examples' }, sentences.slice(0, EXAMPLE_COUNT).map((s) => example(s))))),
  };
}
