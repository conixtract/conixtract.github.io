/* Accents that decide which word it is: tu, your, and tú, you. An answer that is right
   apart from such an accent is wrong, because it says something else. An accent that is
   only missing (adios, comi) is pointed out and counts as right. */
import { words } from './content.js';
import { pastOf } from './verbs.js';
import { ipaOf } from './phonetics.js';
import { normalizeAnswer, stripAccents } from './text.js';

/* Common pairs. Written out because the course teaches only one of the two as an item,
   or because its translation would not explain the difference. */
const COMMON = {
  que: '"that"', qué: '"what"', como: '"like" or "I eat"', cómo: '"how"',
  donde: '"where" inside a statement', dónde: '"where" in a question',
  adonde: '"where to" inside a statement', adónde: '"where to" in a question',
  cuando: '"when" inside a statement', cuándo: '"when" in a question',
  quien: '"who" inside a statement', quién: '"who" in a question',
  cual: '"which" inside a statement', cuál: '"which" in a question',
  cuanto: '"as much as"', cuánto: '"how much"',
  tu: '"your"', tú: '"you"', el: '"the"', él: '"he"', mi: '"my"', mí: '"me"', si: '"if"', sí: '"yes"',
  se: '"himself" or "herself"', sé: '"I know"', esta: '"this"', está: '"he, she or it is"',
  estas: '"these"', estás: '"you are"',
  gusto: '"I please", so ¿te gusto? asks "do you like me?"', ano: '"anus"', anos: '"anuses"',
};

const PERSONS = ['yo', 'tú', 'él', 'nosotros', 'ellos'];
/* Every form of a verb and every other word of the course → what it is. */
const known = new Map();
const add = (token, text) => { if (!known.has(token)) known.set(token, text); };
for (const word of words) {
  if (word.pos !== 'phrase' && word.pos !== 'verb form') add(word.es, `"${word.en[0].replace(/\?$/, '')}"`);
  if (word.pos !== 'verb' || word.forms?.length !== PERSONS.length) continue;
  const past = pastOf(word);
  word.forms.forEach((form, i) => add(form, `the ${PERSONS[i]} form of ${word.es} in the present`));
  past.forEach((form, i) => add(form, `the ${PERSONS[i]} form of ${word.es} in the simple past`));
  // trabaje next to trabajé: the form for polite requests. Not for verbs that change their vowel there.
  const stem = word.es.slice(0, -2);
  if (word.es.endsWith('ar') && word.forms[0] === `${stem}o`) add(stripAccents(past[0]), `a form of ${word.es} for polite requests`);
}
const meaningOf = (token) => COMMON[token] ?? known.get(token) ?? null;

/* For two texts that are the same apart from accents: the first word that became another
   word, as { token, meaning, wanted }, or null. */
export function accentClash(given, wanted) {
  const [typed, right] = [normalizeAnswer(given).split(' '), normalizeAnswer(wanted).split(' ')];
  if (stripAccents(typed.join(' ')) !== stripAccents(right.join(' '))) return null;
  const at = typed.findIndex((token, i) => token !== right[i] && meaningOf(token));
  return at < 0 ? null : { token: typed[at], meaning: meaningOf(typed[at]), wanted: right[at] };
}

/* tú and tu, cómo and como sound the same, trabajó and trabajo do not. A single word
   that was only heard cannot be told from its twin. */
const soundOf = (token) => ipaOf(token).replace(/^\/ˈ/, '/');
export const isHeardTheSame = (given, wanted) => !/\s/.test(normalizeAnswer(wanted)) && soundOf(normalizeAnswer(given)) === soundOf(normalizeAnswer(wanted));
