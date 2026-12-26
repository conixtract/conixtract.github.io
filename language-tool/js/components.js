/* Pieces used by several views. */
import { h, icon, choiceGroup } from './dom.js';
import { speak } from './speech.js';
import { settings, setSetting } from './progress.js';

/* Text in one of the languages, marked up so it is pronounced and hyphenated correctly. */
export const es = (text, props) => h('span', { lang: 'es', class: 'es', ...props }, text);
export const inLang = (lang, text, props) => h('span', { lang, ...props }, text);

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

/* English/German switch for explanations. The choice is kept everywhere. */
export const explainSwitch = (onchange) => choiceGroup({
  legend: 'Language of the explanation',
  compact: true,
  options: [['en', 'English', 'en'], ['de', 'Deutsch', 'de']],
  value: settings().explain,
  onchange: (lang) => { setSetting('explain', lang); onchange(lang); },
});

/* A Spanish sentence with its translations. */
export const example = (sentence, langs) =>
  h('li', { class: 'example' },
    speakButton(sentence.es),
    h('div', null,
      h('p', null, es(sentence.es)),
      langs.map((lang) => h('p', { class: 'muted', lang }, [sentence[lang]].flat()[0]))));

export const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
