import { h } from '../dom.js';
import {
  es, langTag, speakButton, switchableEntry, wordByWord, ipaFor, example, plural,
} from '../components.js';
import {
  getWord, getTopic, sentenceContains, grammar,
} from '../content.js';
import { pastOf, participleOf } from '../verbs.js';
import { spanishOf, spokenOf, translationOf } from '../practice.js';
import { daysToLearn } from '../schedule.js';
import { inDays } from './daily.js';
import { searchKey } from '../text.js';
import {
  isKnown, isTopicUnlocked, knownWords, knownSentences, recordOf, unmetInLevel, today,
} from '../progress.js';
import { lookupView } from './lookup.js';

const wordClass = (word) => {
  if (word.pos === 'question') return 'question word';
  if (word.pos !== 'noun') return word.pos;
  if (word.feminine) return 'noun, masculine and feminine';
  const feminine = (word.gender ?? (word.article === 'la' ? 'f' : 'm')) === 'f';
  return `noun, ${feminine ? 'feminine' : 'masculine'}`;
};

/* The entry without opening punctuation, for sorting. */
const plain = (word) => word.es.replace(/^[¿¡]/, '');

/* 'a-*mi*-go' → a·mi·go with the stressed syllable marked */
function syllables(word) {
  return h('span', { lang: 'es', class: 'es syllables' }, word.syl.split('*').map((part, i) => {
    const text = part.replaceAll('-', '·');
    return i === 1 ? h('strong', null, text) : text;
  }));
}

const headword = (word) => {
  const article = (text) => word.article && h('span', { class: 'article' }, `${text} `);
  return h('span', { lang: 'es', class: 'es' },
    article(word.article), word.es,
    word.feminine && [' / ', article('la'), word.feminine]);
};

/* The persons of a verb's present, in the order of its forms in words.js. */
const PERSONS = ['yo', 'tú', 'él, ella', 'nosotros', 'ellos, ustedes'];

/* A verb with all five forms shows who each form belongs to. Everything else is a plain list. */
function formsOfWord(word, forms = word.forms) {
  if (word.pos !== 'verb' || forms.length !== PERSONS.length) return h('p', null, es(forms.join(', ')));
  return h('dl', { class: 'verb-forms' }, forms.map((form, i) =>
    h('div', null, h('dt', { lang: 'es' }, PERSONS[i]), h('dd', null, es(form)))));
}

/* The past of a verb, as soon as its level is open. */
const pastFormsOf = (word) => (isTopicUnlocked(getTopic('past-regular')) && word.pos === 'verb' ? pastOf(word) : []);
const participleFormOf = (word) => (isTopicUnlocked(getTopic('perfect')) && word.pos === 'verb' ? participleOf(word) : null);

function wordDetail(id) {
  const word = getWord(id);
  if (!word || !isKnown(word)) {
    return {
      title: 'Dictionary',
      node: h('p', null, word ? `You have not met this word yet. It comes in level ${word.level}.` : 'This word does not exist.'),
    };
  }
  const record = recordOf(word.id);
  const progress = record.learned
    ? `Learned. Next review ${record.due > today() ? inDays(record.due - today()) : 'is due'}.`
    : `Learning: recalled on ${record.days} of ${daysToLearn(word.level)} days.`;
  const past = pastFormsOf(word);
  const participle = participleFormOf(word);
  const examples = knownSentences().filter((s) => sentenceContains(s, word)).slice(0, 3);
  const hasPartFrom = (g) => g.inPhrases && word.parts?.length > 1
    && word.parts.some((part) => g.words.some((other) => getWord(other).es === part.es));
  const topics = grammar.filter((g) => isTopicUnlocked(g) && (g.words?.includes(word.id)
    || (g.pos === word.pos && (word.forms || g.pos !== 'verb')) || hasPartFrom(g)));

  return {
    title: spanishOf(word),
    node: switchableEntry((lang, languageSwitch) => h('article', { class: 'word' },
      h('h1', { tabindex: '-1' }, headword(word)),
      h('p', { class: 'muted' }, wordClass(word)),
      h('div', { class: 'pronunciation' },
        speakButton(spokenOf(word), { large: true }),
        word.syl && syllables(word),
        h('span', { class: 'ipa' }, ipaFor(word))),
      h('dl', { class: 'translations' },
        h('div', null, h('dt', null, langTag('en')), h('dd', { lang: 'en' }, translationOf(word).en)),
        h('div', null, h('dt', null, langTag('de')), h('dd', { lang: 'de' }, translationOf(word).de))),
      h('section', null,
        h('div', { class: 'section-head' }, h('h2', null, 'Meaning'), languageSwitch),
        h('p', { lang }, word.note[lang])),
      word.parts && h('section', null, h('h2', null, word.parts.length > 1 ? 'Word by word' : 'Where it comes from'), wordByWord(word, [lang])),
      word.formOf && h('section', null, h('h2', null, 'The verb'),
        h('ul', { class: 'link-list' }, word.formOf.verbs.map(getWord).filter(isKnown).map((verb) =>
          h('li', null, h('a', { href: `#/dictionary/${verb.id}` }, es(verb.es)))))),
      word.forms && h('section', null, h('h2', null, past.length ? 'Present' : 'Other forms'), formsOfWord(word)),
      past.length > 0 && h('section', null, h('h2', null, 'Simple past'), formsOfWord(word, past)),
      participle && h('section', null, h('h2', null, 'Participle'), h('p', null, es(participle))),
      examples.length > 0 && h('section', null,
        h('h2', null, 'In sentences'),
        h('ul', { class: 'examples' }, examples.map((s) => example(s, lang)))),
      topics.length > 0 && h('section', null,
        h('h2', null, 'Grammar'),
        h('ul', { class: 'link-list' }, topics.map((g) => h('li', { lang }, h('a', { href: `#/grammar/${g.id}` }, g.title[lang]))))),
      h('p', { class: 'muted word-stats' },
        progress, record.seen > 0 && ` Practised ${plural(record.seen, 'time')}, ${record.right} correct.`))),
  };
}

export const dictionaryView = (id) => lookupView({
  base: '#/dictionary',
  title: 'Dictionary',
  searchLabel: 'Search words and phrases',
  emptyList: 'No words yet. The daily exercises introduce your first ones.',
  emptyDetail: 'Select a word to see its pronunciation, translations and meaning.',
  entries: () => knownWords()
    .sort((a, b) => plain(a).localeCompare(plain(b), 'es'))
    .map((word) => ({
      id: word.id,
      group: searchKey(plain(word)[0]).toUpperCase(),
      terms: [word.es, word.feminine ?? '', ...(word.forms ?? []), ...pastFormsOf(word), participleFormOf(word) ?? '', ...word.en, ...word.de],
      link: () => [
        headword(word),
        h('span', { class: 'entry-note' }, langTag('en'), word.en[0]),
      ],
    })),
  footer: () => {
    const left = unmetInLevel();
    return left > 0 && h('p', { class: 'muted lookup-footer' }, `${left} more to come in this level.`);
  },
  detail: wordDetail,
}, id);
