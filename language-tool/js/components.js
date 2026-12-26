/* Pieces used by several views. */
import { h, svg, icon, choiceGroup } from './dom.js';
import { speak } from './speech.js';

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
      h('p', { class: 'muted', lang }, langTag(lang), [sentence[lang]].flat()[0])));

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
