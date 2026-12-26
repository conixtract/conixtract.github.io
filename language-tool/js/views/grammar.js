import { h, icon } from '../dom.js';
import { es, explainSwitch, example } from '../components.js';
import { grammar, getTopic, getWord, levels, withArticle } from '../content.js';
import { isKnown, isTopicUnlocked, settings } from '../progress.js';
import { lookupView } from './lookup.js';

function drawBlock(block, lang) {
  if (block.p) return h('p', { lang }, block.p[lang]);
  if (block.examples) return h('ul', { class: 'examples' }, block.examples.map((e) => example(e, [lang])));
  const content = (cell) => (typeof cell === 'string' ? es(cell) : h('span', { lang }, cell[lang]));
  // Scrolls on its own if a table is ever wider than the screen.
  return h('div', { class: 'table-scroll', tabindex: '0', role: 'group', 'aria-label': 'Table' },
    h('table', null,
      h('thead', null, h('tr', null, block.table.head.map((c) => h('th', { scope: 'col' }, content(c))))),
      h('tbody', null, block.table.rows.map(([first, ...rest]) =>
        h('tr', null, h('th', { scope: 'row' }, content(first)), rest.map((c) => h('td', null, content(c))))))));
}

function topicDetail(id, redraw) {
  const topic = getTopic(id);
  if (!topic || !isTopicUnlocked(topic)) {
    return {
      title: 'Grammar',
      node: h('p', null, topic ? `This topic is part of level ${topic.level}, which is still locked.` : 'This topic does not exist.'),
    };
  }
  const lang = settings().explain;
  const related = (topic.words ?? []).map(getWord).filter(isKnown);
  return {
    title: topic.title[lang],
    node: h('article', { class: 'topic' },
      h('div', { class: 'topic-language' }, explainSwitch(redraw)),
      h('h1', { tabindex: '-1', lang }, topic.title[lang]),
      topic.blocks.map((block) => drawBlock(block, lang)),
      related.length > 0 && h('section', null,
        h('h2', null, 'In the dictionary'),
        h('ul', { class: 'link-list' }, related.map((w) =>
          h('li', null, h('a', { href: `#/dictionary/${w.id}` }, es(withArticle(w)))))))),
  };
}

export const grammarView = (id) => lookupView({
  base: '#/grammar',
  title: 'Grammar',
  searchLabel: 'Search grammar',
  emptyDetail: 'Select a topic to read it.',
  entries: () => {
    const lang = settings().explain;
    return grammar.map((topic) => {
      const locked = !isTopicUnlocked(topic);
      return {
        id: topic.id,
        locked,
        group: `Level ${topic.level}: ${levels[topic.level - 1].title}`,
        terms: [topic.title.en, topic.title.de, topic.summary.en, topic.summary.de],
        link: () => [
          h('span', { class: 'entry-title', lang }, locked && icon('lock'), topic.title[lang],
            locked && h('span', { class: 'visually-hidden', lang: 'en' }, ' (locked)')),
          h('span', { class: 'entry-note', lang }, topic.summary[lang]),
        ],
      };
    });
  },
  footer: () => null,
  detail: topicDetail,
}, id);
