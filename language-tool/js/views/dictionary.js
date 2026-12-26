import { h } from '../dom.js';
import { es, inLang, speakButton, explainSwitch, example, plural } from '../components.js';
import { getWord, withArticle, sentenceContains, grammar, words } from '../content.js';
import { searchKey } from '../text.js';
import {
  currentLevel, isKnown, isTopicUnlocked, knownWords, knownSentences, settings, statsOf,
} from '../progress.js';
import { lookupView } from './lookup.js';

const wordClass = (word) => {
  if (word.pos !== 'noun') return word.pos;
  const feminine = (word.gender ?? (word.article === 'la' ? 'f' : 'm')) === 'f';
  return `noun, ${feminine ? 'feminine' : 'masculine'}`;
};

/* 'a-*mi*-go' → a·mi·go with the stressed syllable marked */
function syllables(word) {
  return h('span', { lang: 'es', class: 'es syllables' }, word.syl.split('*').map((part, i) => {
    const text = part.replaceAll('-', '·');
    return i === 1 ? h('strong', null, text) : text;
  }));
}

const headword = (word) =>
  h('span', { lang: 'es', class: 'es' }, word.article && h('span', { class: 'article' }, `${word.article} `), word.es);

function wordDetail(id, redraw) {
  const word = getWord(id);
  if (!word || !isKnown(word)) {
    return {
      title: 'Dictionary',
      node: h('p', null, word ? `This word is part of level ${word.level}, which is still locked.` : 'This word does not exist.'),
    };
  }
  const lang = settings().explain;
  const stats = statsOf('words', word.id);
  const examples = knownSentences().filter((s) => sentenceContains(s, word)).slice(0, 3);
  const topics = grammar.filter((g) => isTopicUnlocked(g) && g.words?.includes(word.id));

  return {
    title: withArticle(word),
    node: h('article', { class: 'word' },
      h('h1', { tabindex: '-1' }, headword(word)),
      h('p', { class: 'muted' }, wordClass(word)),
      h('div', { class: 'pronunciation' },
        speakButton(withArticle(word), { large: true }),
        syllables(word),
        h('span', { class: 'ipa' }, word.ipa)),
      h('dl', { class: 'translations' },
        h('div', null, h('dt', null, 'English'), h('dd', { lang: 'en' }, word.en.join(', '))),
        h('div', null, h('dt', { lang: 'de' }, 'Deutsch'), h('dd', { lang: 'de' }, word.de.join(', ')))),
      h('section', null,
        h('div', { class: 'section-head' }, h('h2', null, 'Meaning'), explainSwitch(redraw)),
        h('p', { lang }, word.note[lang])),
      word.forms && h('section', null, h('h2', null, 'Other forms'), h('p', null, es(word.forms.join(', ')))),
      examples.length > 0 && h('section', null,
        h('h2', null, 'In sentences'),
        h('ul', { class: 'examples' }, examples.map((s) => example(s, ['en', 'de'])))),
      topics.length > 0 && h('section', null,
        h('h2', null, 'Grammar'),
        h('ul', { class: 'link-list' }, topics.map((g) => h('li', { lang }, h('a', { href: `#/grammar/${g.id}` }, g.title[lang]))))),
      h('p', { class: 'muted word-stats' },
        stats.seen ? `Practised ${plural(stats.seen, 'time')}, ${stats.right} correct.` : 'Not practised yet.')),
  };
}

export const dictionaryView = (id) => lookupView({
  base: '#/dictionary',
  title: 'Dictionary',
  searchLabel: 'Search Spanish, English or German',
  emptyDetail: 'Select a word to see its pronunciation, translations and meaning.',
  entries: () => knownWords()
    .sort((a, b) => a.es.localeCompare(b.es, 'es'))
    .map((word) => ({
      id: word.id,
      group: searchKey(word.es[0]).toUpperCase(),
      terms: [word.es, ...(word.forms ?? []), ...word.en, ...word.de],
      link: () => [
        headword(word),
        h('span', { class: 'entry-note' }, inLang('en', word.en[0]), ' · ', inLang('de', word.de[0])),
      ],
    })),
  footer: () => {
    const next = words.filter((w) => w.level === currentLevel() + 1).length;
    return next > 0 && h('p', { class: 'muted lookup-footer' }, `Level ${currentLevel() + 1} adds ${plural(next, 'word')}.`);
  },
  detail: wordDetail,
}, id);
