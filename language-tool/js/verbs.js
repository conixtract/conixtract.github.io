/* The simple past and the participle of a verb, worked out from its dictionary form.
   No browser dependency. Only irregular verbs carry them in data/words.js, as
   past (five forms, or two for a verb that only has él and ellos) and participle. */

const PAST = {
  ar: ['é', 'aste', 'ó', 'amos', 'aron'],
  er: ['í', 'iste', 'ió', 'imos', 'ieron'],
};
PAST.ir = PAST.er;
/* After a vowel the i is written y or gets an accent: leí, leíste, leyó. */
const PAST_AFTER_VOWEL = ['í', 'íste', 'yó', 'ímos', 'yeron'];

const split = (word) => ({ stem: word.es.slice(0, -2), kind: word.es.slice(-2) });
const endsInVowel = (stem) => /[aeo]$/.test(stem);

/* What the rules give, whether or not the verb follows them. */
function regularPast(word) {
  const { stem, kind } = split(word);
  if (kind !== 'ar' && endsInVowel(stem)) return PAST_AFTER_VOWEL.map((ending) => stem + ending);
  const forms = PAST[kind].map((ending) => stem + ending);
  // The yo form of -ar verbs changes its spelling to keep the sound: busqué, llegué, empecé.
  if (kind === 'ar') forms[0] = `${stem.replace(/c$/, 'qu').replace(/g$/, 'gu').replace(/z$/, 'c')}é`;
  return forms;
}
function regularParticiple(word) {
  const { stem, kind } = split(word);
  if (kind === 'ar') return `${stem}ado`;
  return stem + (endsInVowel(stem) ? 'ído' : 'ido');
}

const isVerb = (word) => word.pos === 'verb' && /[aei]r$/.test(word.es);

/* yo, tú, él/ella, nosotros, ellos/ustedes. Two forms (él, ellos) for a verb such as
   costar. An empty list for a verb whose past is not taught. */
export function pastOf(word) {
  if (word.past) return word.past;
  if (!isVerb(word)) return [];
  const forms = regularPast(word);
  return word.forms?.length === 2 ? [forms[2], forms[4]] : forms;
}
export function participleOf(word) {
  if (word.participle !== undefined) return word.participle || null;
  return isVerb(word) ? regularParticiple(word) : null;
}

/* The model whose pattern a form follows: 'ar', 'er' or 'irregular'. */
export function patternOf(word, tense, form) {
  if (!isVerb(word)) return 'irregular';
  const regular = tense === 'past' ? regularPast(word) : [regularParticiple(word)];
  if (!regular.includes(form)) return 'irregular';
  return split(word).kind === 'ar' ? 'ar' : 'er';
}
