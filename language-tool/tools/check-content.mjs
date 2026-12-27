/* Checks the content in ../data. Run from anywhere:
     node language-tool/tools/check-content.mjs */
import { levels, words, sentences, grammar, getWord, vocabularyOf, sentenceUsesOnly } from '../js/content.js';
import { tokenize } from '../js/text.js';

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
for (const s of sentences) {
  if (!s.en?.length || !s.de?.length) errors.push(`sentence "${s.id}": needs English and German translations`);
  checkVocabulary(s.es, `sentence "${s.id}"`, errors);
}

for (const g of grammar) {
  if (!LEVEL_IDS.has(g.level)) errors.push(`grammar "${g.id}": unknown level ${g.level}`);
  for (const id of g.words ?? []) if (!getWord(id)) errors.push(`grammar "${g.id}": unknown word "${id}"`);
  for (const block of g.blocks) {
    if (block.table?.rows.some((r) => r.length !== block.table.head.length)) {
      errors.push(`grammar "${g.id}": table rows and head differ in length`);
    }
    for (const e of block.examples ?? []) checkVocabulary(e.es, `grammar "${g.id}" example`, warnings);
  }
}

for (const { id, title } of levels) {
  const known = (w) => w.level <= id;
  const count = (list, test) => list.filter(test).length;
  console.log(`Level ${id} ${title}: ${count(words, known)} words, `
    + `${count(sentences, (s) => sentenceUsesOnly(s, known))} sentences, ${count(grammar, known)} grammar topics in total`);
}
warnings.forEach((w) => console.warn(`warning  ${w}`));
errors.forEach((e) => console.error(`error    ${e}`));
console.log(errors.length ? `${errors.length} error(s)` : 'Content is fine.');
process.exit(errors.length ? 1 : 0);
