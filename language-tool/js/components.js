/* Pieces used by several views. */
import { h, svg, icon, choiceGroup } from './dom.js';
import { speak } from './speech.js';
import {
  translationOf, formsOf, spanishOf, formLabel,
} from './practice.js';
import { ipaOf } from './phonetics.js';
import { settings, setSetting, isKnown } from './progress.js';
import { vocabularyOf, getTopic, getWord } from './content.js';

/* Text in one of the languages, marked up so it is pronounced and hyphenated correctly. */
export const es = (text, props) => h('span', { lang: 'es', class: 'es', ...props }, text);

/* Small EN/DE label in front of a translation. */
export const langTag = (lang) => h('span', { class: 'lang-tag', lang: 'en' }, lang.toUpperCase());

export function toast(message) {
  const region = document.getElementById('toast');
  region.textContent = message;
  region.classList.add('visible');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => region.classList.remove('visible'), 5000);
}

export function speakButton(text, { large = false } = {}) {
  const say = () => {
    const problem = speak(text);
    if (problem) toast(problem);
  };
  return h('button', { type: 'button', class: large ? 'speak speak-large' : 'speak', 'aria-label': `Listen: ${text}`, onclick: say },
    icon('speaker'), large && 'Listen');
}

/* The phonetic spelling of a word, phrase or sentence, as shown next to the Spanish. */
export const ipaFor = (item) => item.ipa ?? formsOf(item).map(ipaOf).join(' ');
export const ipaLine = (item) => h('p', { class: 'ipa' }, ipaFor(item));

/* The translation of a word or sentence. Both languages are always in the page.
   The German is only visible while an ancestor has the class show-german. */
export function translationPair(item) {
  const { en, de, hint } = translationOf(item);
  return h('span', { class: 'translation-pair' },
    h('span', { lang: 'en' }, langTag('en'), en, hint && h('small', null, ` (${hint.en})`)),
    h('span', { lang: 'de', class: 'german' }, langTag('de'), de, hint && h('small', null, ` (${hint.de})`)));
}

/* After a word was asked in one form: the other one, so that both are seen together. */
export const twinLine = (item) => 'pos' in item && item.twin
  && h('p', { class: 'muted twin' }, `${formLabel(item.twin, item)}: `, es(spanishOf(item.twin)));

/* How a phrase is built: what each word means and which form it is.
   langs: ['en'] or ['de'] for one language, or ['en', 'de'] where the German
   follows the "Show German" setting like in translationPair. */
export function wordByWord(word, langs = ['en', 'de']) {
  if (!word.parts) return null;
  const both = langs.length > 1;
  const inLangs = (content) => langs.map((lang) =>
    h('span', { lang, class: both && lang === 'de' ? 'german' : null }, both && langTag(lang), content(lang)));
  return h('div', { class: 'parts' },
    h('dl', null, word.parts.map((part) => h('div', null,
      h('dt', { lang: 'es', class: 'es' }, part.es),
      h('dd', null, inLangs((lang) => [part[lang], part.form && h('small', null, ` · ${part.form[lang]}`)]))))),
    word.literal && h('p', { class: 'parts-literal' }, 'Word for word: ', inLangs((lang) => word.literal[lang])),
    noPronounHint(word, langs[0], inLangs));
}

/* For a phrase whose verb stands without yo, tú or nosotros: why, and where to read more. */
function noPronounHint(word, lang, inLangs) {
  const verb = word.parts.find((part) => part.person);
  const topic = getTopic('no-pronoun');
  if (!verb || !topic) return null;
  const text = {
    en: () => ['No ', es(verb.person), ' here: ', es(verb.es), ` already means "${verb.en}".`],
    de: () => ['Kein ', es(verb.person), ' nötig: ', es(verb.es), ` heißt schon „${verb.de}“.`],
  };
  return h('p', { class: 'parts-literal parts-note' },
    inLangs((l) => text[l]()), ' ',
    h('a', { href: `#/grammar/${topic.id}`, lang }, topic.title[lang]));
}

/* Connects a container to the "Show German" setting. Returns a function that
   makes a checkbox for it, so the German can be switched in mid-question. */
export function germanControl(container) {
  const isShown = () => settings().german === 'show';
  const apply = () => container.classList.toggle('show-german', isShown());
  apply();
  const toggle = () => checkbox('Show German', isShown(), (on) => { setSetting('german', on ? 'show' : 'hide'); apply(); });
  return { isShown, toggle };
}

export const checkbox = (label, checked, onchange) =>
  h('label', { class: 'check' }, h('input', { type: 'checkbox', checked, onchange: (e) => onchange(e.target.checked) }), label);

/* A filled bar for progress, with a label for screen readers. */
export const progressBar = (value, max, label) =>
  h('progress', { class: 'bar', value, max: Math.max(max, 1), 'aria-label': label });

/* An entry that opens in English and can be switched to German.
   build(lang, languageSwitch) returns the whole entry for one language. */
export function switchableEntry(build) {
  const draw = (lang) => build(lang, choiceGroup({
    legend: 'Language of the explanation',
    compact: true,
    options: [['en', 'English', 'en'], ['de', 'Deutsch', 'de']],
    value: lang,
    onchange: (next) => {
      const fresh = draw(next);
      node.replaceWith(fresh);
      node = fresh;
      node.querySelector('.segmented input:checked').focus({ preventScroll: true });
    },
  }));
  let node = draw('en');
  return node;
}

/* A Spanish sentence with its translation. */
export const example = (sentence, lang = 'en') =>
  h('li', { class: 'example' },
    speakButton(sentence.es),
    h('div', null,
      h('p', null, es(sentence.es)),
      h('p', { class: 'muted', lang }, langTag(lang), [sentence[lang]].flat()[0], sentence.hint && ` (${sentence.hint[lang]})`)));

/* The word that stands for a level. A locked level only shows one blank per letter. */
export function levelWord(word, unlocked) {
  const draw = (...content) => svg('svg', { viewBox: '0 0 100 100', class: 'level-word', 'aria-hidden': 'true' }, content);
  if (unlocked) {
    const size = Math.min(40, 168 / word.length); // longer words are set smaller to fit
    return draw(
      svg('rect', { width: 100, height: 100, rx: 8, class: 'level-word-box' }),
      svg('text', { x: 50, y: 50 + size * 0.24, 'text-anchor': 'middle', 'font-size': size }, word));
  }
  const gap = 5;
  const blank = Math.min(15, (80 - gap * (word.length - 1)) / word.length);
  const start = 50 - (word.length * (blank + gap) - gap) / 2;
  return draw(
    svg('rect', { x: 1, y: 1, width: 98, height: 98, rx: 8, class: 'level-word-frame' }),
    [...word].map((_, i) => svg('path', { d: `M${start + i * (blank + gap)} 62h${blank}`, class: 'level-word-blank' })));
}

export const backLink = (href, label) => h('a', { class: 'back', href }, icon('back'), label);

export const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/* A slider with its value next to the label. show(value) → the text for the value.
   id: a name that is unique on the page. */
export function slider({ id, label, scale, value, show = String, oninput }) {
  const amount = h('output', { for: id }, show(value));
  return h('div', { class: 'slider' },
    h('p', { class: 'slider-label', id: `${id}-label` }, `${label}: `, amount),
    h('input', {
      type: 'range', id, 'aria-labelledby': `${id}-label`, min: scale.min, max: scale.max, step: scale.step, value,
      oninput: (e) => { amount.textContent = show(Number(e.target.value)); oninput(Number(e.target.value)); },
    }),
    h('div', { class: 'slider-ends muted', 'aria-hidden': 'true' }, h('span', null, scale.min), h('span', null, scale.max)));
}

/* Multiple-choice answers that stay hidden until asked for, so that the learner
   recalls first and is not led by what is on offer.
   focusAfter(): returns the element that takes the focus once they are shown. */
export function thinkFirst(buttons, focusAfter) {
  const box = h('div', { class: 'think-first' },
    h('p', { class: 'muted' }, 'Think of the answer first.'),
    h('button', {
      type: 'button', class: 'button button-primary button-wide', 'data-autofocus': '',
      onkeydown: (e) => { if (e.repeat) e.preventDefault(); }, // a held Enter key must not reveal them at once
      onclick: () => {
        box.replaceWith(h('div', { class: 'choices' }, buttons));
        focusAfter()?.focus({ preventScroll: true });
      },
    }, 'Show answers'));
  return box;
}

/* Links to the dictionary for a feedback box: the entry of a word, or the entries of
   the words in a sentence ({ es }). Only words the learner has met are linked. */
export function dictionaryLinks(item) {
  const isWord = 'pos' in item;
  const entries = isWord ? [getWord(item.id)]
    : [...vocabularyOf(item.es).filter((part) => !part.implied).map((part) => part.candidates.find(isKnown)), ...(item.needs ?? []).map(getWord)];
  const met = [...new Set(entries)].filter((word) => word && isKnown(word));
  if (!met.length) return null;
  return h('div', { class: 'dictionary-links' },
    h('span', { class: 'muted' }, 'Dictionary'),
    h('ul', { class: 'link-list' }, met.map((word) =>
      h('li', null, h('a', { href: `#/dictionary/${word.id}` }, es(isWord ? spanishOf(word) : word.es.replace(' …', '')))))));
}

