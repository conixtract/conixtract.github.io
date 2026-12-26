/* Overview of what one level contains. Also available for locked levels. */
import { h, icon } from '../dom.js';
import { es, langTag, backLink, example, plural } from '../components.js';
import { levelTile } from '../tiles.js';
import { levels, contentOfLevel, withArticle } from '../content.js';
import { currentLevel } from '../progress.js';

const EXAMPLE_COUNT = 3;

export function levelView(param) {
  const level = levels.find((l) => String(l.id) === param);
  if (!level) {
    return {
      title: 'Level',
      node: h('div', { class: 'page-narrow' }, backLink('#/', 'Home'), h('p', null, 'This level does not exist.')),
    };
  }
  const unlocked = level.id <= currentLevel();
  const { words, topics, sentences } = contentOfLevel(level.id);
  const entry = (className, href, ...content) => (unlocked
    ? h('a', { class: className, href }, content)
    : h('span', { class: className }, content));

  return {
    title: `Level ${level.id}`,
    node: h('div', { class: 'page-narrow level-page' },
      h('div', null,
        backLink('#/', 'Home'),
        h('div', { class: 'level-head' },
          levelTile(level.id, unlocked),
          h('div', null,
            h('h1', null, `Level ${level.id}: ${level.title}`),
            h('p', null, level.summary),
            !unlocked && h('p', { class: 'muted level-state' }, icon('lock'), 'Locked. This is a preview.')))),
      h('section', null,
        h('h2', null, plural(topics.length, 'grammar topic')),
        h('ul', { class: 'topic-list' }, topics.map((topic) => h('li', null,
          entry('entry', `#/grammar/${topic.id}`,
            h('span', { class: 'entry-title' }, topic.title.en),
            h('span', { class: 'entry-note' }, topic.summary.en)))))),
      h('section', null,
        h('h2', null, plural(words.length, 'word')),
        h('ul', { class: 'word-list' }, words.map((word) => h('li', null,
          entry('word-entry', `#/dictionary/${word.id}`,
            es(withArticle(word)), h('span', { class: 'muted' }, langTag('en'), word.en[0])))))),
      sentences.length > 0 && h('section', null,
        h('h2', null, `${plural(sentences.length, 'sentence')} to practise`),
        sentences.length > EXAMPLE_COUNT && h('p', { class: 'muted' }, 'For example:'),
        h('ul', { class: 'examples' }, sentences.slice(0, EXAMPLE_COUNT).map((s) => example(s))))),
  };
}
