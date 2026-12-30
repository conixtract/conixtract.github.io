/* Checks the content in ../data. Run from anywhere:
     node language-tool/tools/check-content.mjs */
import {
  levels, words, sentences, grammar, texts, getWord, vocabularyOf, sentenceUsesOnly,
} from '../js/content.js';
import { tokenize, wordsKey } from '../js/text.js';

const errors = [];
const warnings = [];
const LEVEL_IDS = new Set(levels.map((l) => l.id));

levels.forEach((l, i) => {
  if (l.id !== i + 1) errors.push(`levels: expected id ${i + 1}, found ${l.id}`);
  if (!words.some((w) => w.level <= l.id && [w.es, ...(w.forms ?? [])].includes(l.word))) errors.push(`level ${l.id}: word "${l.word}" is not known at this level`);
  if (!/^[a-z0-9-]+$/.test(l.key ?? '') || levels.filter((x) => x.key === l.key).length > 1) errors.push(`level ${l.id}: needs a unique key`);
  if (!l.title || !l.summary || !l.mission) errors.push(`level ${l.id}: needs a title, a summary and a mission`);
});

for (const [name, list] of Object.entries({ words, sentences, grammar })) {
  const seen = new Set();
  for (const { id } of list) {
    if (!id || seen.has(id)) errors.push(`${name}: missing or duplicate id "${id}"`);
    seen.add(id);
  }
}

let previousLevel = 1;
const mainTranslations = new Map();
for (const w of words) {
  const where = `word "${w.id}"`;
  if (w.level < previousLevel) errors.push(`${where}: words must be listed level by level`);
  previousLevel = w.level;
  const isPhrase = w.pos === 'phrase';
  for (const field of ['es', 'pos']) if (!w[field]) errors.push(`${where}: ${field} is missing`);
  if (isPhrase !== /\s/.test(w.es.replace(' …', ''))) errors.push(`${where}: pos 'phrase' is for entries of several words, and only for those`);
  if (!isPhrase && !w.syl) errors.push(`${where}: syl is missing`);
  if (isPhrase && (!w.parts || !w.literal?.en || !w.literal?.de)) errors.push(`${where}: a phrase needs parts and a literal meaning`);
  for (const part of w.parts ?? []) {
    // A verb form that stands without its pronoun is marked, so that the entry can explain it.
    const said = /^(yo|tú|nosotros) form/.exec(part.form?.en ?? '')?.[1];
    if (said !== part.person) errors.push(`${where}: part "${part.es}" is described as a ${said ?? 'different'} form, but person is ${part.person ?? 'missing'}`);
  }
  if (w.pos === 'verb' && w.forms && ![2, 5].includes(w.forms.length)) warnings.push(`${where}: a verb lists five forms (yo, tú, él, nosotros, ellos), or two for one that only has él and ellos`);
  if (isPhrase && w.parts && tokenize(w.parts.map((p) => p.es).join(' ')).join(' ') !== tokenize(w.es).join(' ')) {
    errors.push(`${where}: the parts do not spell the phrase`);
  }
  for (const part of w.parts ?? []) {
    if (!part.es || !part.en || !part.de || (part.form && (!part.form.en || !part.form.de))) errors.push(`${where}: part "${part.es}" is incomplete`);
  }
  if (!LEVEL_IDS.has(w.level)) errors.push(`${where}: unknown level ${w.level}`);
  if (!w.en?.length || !w.de?.length) errors.push(`${where}: needs English and German translations`);
  if (!w.note?.en || !w.note?.de) errors.push(`${where}: needs an English and a German note`);
  if (w.pos === 'noun' && !['el', 'la'].includes(w.article)) errors.push(`${where}: noun without article`);
  if (w.feminine && w.article && w.article !== 'el') errors.push(`${where}: a noun with a feminine form is listed in its masculine form, with el`);
  if (w.feminine && (w.forms ?? []).includes(w.feminine)) errors.push(`${where}: the feminine form does not belong in forms as well`);
  if (w.feminine) {
    const split = w.en.some((text) => text.includes(' / '));
    if (!split && w.hints?.length !== 2) errors.push(`${where}: a word with a feminine form needs hints for both forms, or a translation such as 'brother / sister'`);
    if (w.hints && w.hints[0].en === w.hints[1].en) errors.push(`${where}: both forms have the same hint`);
    for (const { en, de } of w.hints ?? []) { // a Spanish noun as a hint has to be known
      if (en === de && !vocabularyOf(en).every((part) => part.candidates.some((other) => other.level <= w.level))) errors.push(`${where}: the hint "${en}" is not taught by level ${w.level}`);
    }
  }
  if (w.syl && w.syl.replace(/[*-]/g, '') !== w.es.replace(/[¿?¡!]/g, '')) errors.push(`${where}: syllables do not spell "${w.es}"`);
  if (w.syl && w.syl.split('*').length !== 3) errors.push(`${where}: mark exactly one stressed syllable with *`);
  const twin = mainTranslations.get(w.en?.[0]);
  if (twin && !(w.hint && twin.hint)) errors.push(`${where} and "${twin.id}" share "${w.en[0]}": both need a hint`);
  mainTranslations.set(w.en?.[0], w);
}

const checkVocabulary = (text, where, report) => {
  const missing = vocabularyOf(text).filter((p) => !p.candidates.length).map((p) => p.text);
  if (missing.length) report.push(`${where}: not in words.js: ${missing.join(', ')}`);
};
const shownAs = new Map();
for (const s of sentences) {
  if (!s.en?.length || !s.de?.length) errors.push(`sentence "${s.id}": needs English and German translations`);
  checkVocabulary(s.es, `sentence "${s.id}"`, errors);
  for (const id of s.needs ?? []) if (!getWord(id)) errors.push(`sentence "${s.id}": needs an unknown word "${id}"`);
  for (const other of [...(s.accept ?? []), ...(s.other ? [s.other.es, ...(s.other.accept ?? [])] : [])]) {
    if (other === s.es) errors.push(`sentence "${s.id}": accepts itself`);
    // me and te can also be attached to a verb: ayudarme is ayudar and me.
    const apart = other.replace(/\p{L}+[aei]r(me|te)(?!\p{L})/gu, (word) => (vocabularyOf(word)[0].candidates.length ? word : `${word.slice(0, -2)} ${word.slice(-2)}`));
    checkVocabulary(apart, `sentence "${s.id}", accepted version`, errors);
  }
  if (Boolean(s.hint) !== Boolean(s.other) || (s.other && !s.other.hint)) errors.push(`sentence "${s.id}": two versions need a hint each, one version needs none`);
  if (s.other && s.hint.en === s.other.hint.en) errors.push(`sentence "${s.id}": both versions have the same hint`);
  // An accepted answer in the other gender would let the learner use one form only.
  for (const [es, accept] of [[s.es, s.accept], [s.other?.es, s.other?.accept]]) {
    for (const text of accept ?? []) {
      const [a, b] = [wordsKey(es), wordsKey(text)].map((key) => key.split(' '));
      const changed = b.filter((token) => !a.includes(token));
      if (changed.some((token) => a.some((x) => x !== token && !b.includes(x) && /[oa]s?$/.test(x) && /[oa]s?$/.test(token) && x.replace(/[oa](s?)$/, '$1') === token.replace(/[oa](s?)$/, '$1')))) errors.push(`sentence "${s.id}": "${text}" is the other gender, use other with a hint`);
    }
  }
  // The first English translation is the task the learner sees, so it must lead to one sentence only.
  const twin = shownAs.get(s.en?.[0]);
  if (twin) errors.push(`sentence "${s.id}" and "${twin.id}" are both shown as "${s.en[0]}"`);
  shownAs.set(s.en?.[0], s);
}

for (const g of grammar) {
  if (!LEVEL_IDS.has(g.level)) errors.push(`grammar "${g.id}": unknown level ${g.level}`);
  for (const id of g.words ?? []) if (!getWord(id)) errors.push(`grammar "${g.id}": unknown word "${id}"`);
  if (g.pos && !words.some((w) => w.pos === g.pos)) errors.push(`grammar "${g.id}": no word has the class "${g.pos}"`);
  for (const block of g.blocks) {
    if (block.table?.rows.some((r) => r.length !== block.table.head.length)) {
      errors.push(`grammar "${g.id}": table rows and head differ in length`);
    }
    for (const e of block.examples ?? []) checkVocabulary(e.es, `grammar "${g.id}" example`, warnings);
  }
}

// Texts for focused practice: every word must be taught by the level of the text.
const textIds = new Set();
for (const t of texts) {
  const where = `text "${t.id}"`;
  if (!t.id || textIds.has(t.id)) errors.push(`${where}: missing or duplicate id`);
  textIds.add(t.id);
  if (!LEVEL_IDS.has(t.level)) errors.push(`${where}: unknown level ${t.level}`);
  if (!t.title || !t.intro?.en || !t.intro?.de) errors.push(`${where}: needs a title and an intro`);
  const withinLevel = (spanish, what) => {
    const late = vocabularyOf(spanish).filter((p) => !p.candidates.some((w) => w.level <= t.level)).map((p) => p.text);
    if (late.length) errors.push(`${where}, ${what}: not taught by level ${t.level}: ${late.join(', ')}`);
  };
  t.lines.forEach((line, i) => {
    const what = `line ${i + 1}`;
    if (!line.who || !line.es || !line.en || !line.de) errors.push(`${where}, ${what}: needs who, es, en and de`);
    if (!line.gap || line.es.split(line.gap).length !== 2) errors.push(`${where}, ${what}: the gap "${line.gap}" must occur exactly once in the line`);
    withinLevel(line.es, what);
    const sentencesOf = (text) => text.split(/[.!?]+/).map(wordsKey);
    for (const other of line.accept ?? []) {
      if (!sentencesOf(line.es).includes(wordsKey(other))) errors.push(`${where}, ${what}: "${other}" is not another version of one of its sentences`);
    }
  });
  (t.changes ?? []).forEach((change, i) => {
    const what = `change ${i + 1}`;
    if (!change.task?.en || !change.task?.de || !change.from || !change.to?.length) errors.push(`${where}, ${what}: needs task, from and to`);
    [change.from, ...(change.to ?? [])].forEach((s) => withinLevel(s, what));
  });
  if (t.writing) {
    const w = t.writing;
    if (!w.prompt?.en || !w.points?.length || !w.model || !w.checklist?.length) errors.push(`${where}: writing needs prompt, points, model and checklist`);
    withinLevel(w.model ?? '', 'writing model');
  }
}

for (const { id, title } of levels) {
  const known = (w) => w.level <= id;
  const count = (list, test) => list.filter(test).length;
  console.log(`Level ${id} ${title}: ${count(words, known)} words, `
    + `${count(sentences, (s) => sentenceUsesOnly(s, known))} sentences, ${count(grammar, known)} grammar topics, ${count(texts, known)} texts in total`);
}
warnings.forEach((w) => console.warn(`warning  ${w}`));
errors.forEach((e) => console.error(`error    ${e}`));
console.log(errors.length ? `${errors.length} error(s)` : 'Content is fine.');
process.exit(errors.length ? 1 : 0);
