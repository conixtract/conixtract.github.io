/* Phonetic spelling (IPA) of Spanish text, worked out from the spelling. No browser
   dependency. Spanish is written almost as it is spoken, so rules are enough.

   Latin American pronunciation: c before e or i and z sound like s, ll like y.
   The result is a broad, word-by-word transcription. Words run together in speech. */

/* Short words without an accent mark that are not stressed in a sentence. */
const UNSTRESSED = new Set([
  'el', 'la', 'los', 'las', 'un', 'de', 'del', 'al', 'en', 'a', 'y', 'e', 'o', 'u', 'con', 'por', 'sin',
  'me', 'te', 'se', 'lo', 'le', 'les', 'nos', 'mi', 'tu', 'su', 'mis', 'tus', 'sus', 'que', 'si',
]);
/* Words whose spelling does not follow the rules. */
const EXCEPTIONS = { méxico: 'ˈmexiko', mexicano: 'mexiˈkano', mexicana: 'mexiˈkana' };

const PLAIN = { á: 'a', é: 'e', í: 'i', ó: 'o', ú: 'u', ü: 'u' };
const isVowelLetter = (c) => 'aeiouáéíóúü'.includes(c);
const SAME = new Set([...'pbtdkfmnls']);
const ONSET_FIRST = new Set(['p', 'b', 't', 'd', 'k', 'ɡ', 'f']);

/* Letters → sounds. Vowels keep what the syllables and the stress need to know. */
function soundsOf(word) {
  const sounds = [];
  const consonant = (ipa) => sounds.push({ ipa });
  for (let i = 0; i < word.length; i++) {
    const c = word[i];
    const next = word[i + 1] ?? '';
    const softens = 'eiéí'.includes(next);
    if (isVowelLetter(c)) {
      const letter = PLAIN[c] ?? c;
      const accented = 'áéíóú'.includes(c);
      sounds.push({ vowel: letter, accented, strong: accented || 'aeo'.includes(letter) });
    } else if (c === 'y') {
      if (i === word.length - 1) sounds.push({ vowel: 'i', accented: false, strong: false }); // y, hoy, muy
      else consonant('ʝ');
    } else if (c === 'c' && next === 'h') { consonant('tʃ'); i++; }
    else if (c === 'l' && next === 'l') { consonant('ʝ'); i++; }
    else if (c === 'r' && next === 'r') { consonant('r'); i++; }
    else if (c === 'q') { consonant('k'); if (next === 'u') i++; }
    else if (c === 'g' && next === 'u' && 'eiéí'.includes(word[i + 2] ?? '')) { consonant('ɡ'); i++; } // the u is silent
    else if (c === 'c') consonant(softens ? 's' : 'k');
    else if (c === 'g') consonant(softens ? 'x' : 'ɡ');
    else if (c === 'z') consonant('s');
    else if (c === 'j') consonant('x');
    else if (c === 'ñ') consonant('ɲ');
    else if (c === 'v') consonant('b');
    else if (c === 'x') { consonant('k'); consonant('s'); }
    else if (c === 'r') consonant(i === 0 || 'nls'.includes(word[i - 1]) ? 'r' : 'ɾ');
    else if (c === 'w') consonant('w');
    else if (SAME.has(c)) consonant(c);
    // h is silent, anything else is skipped
  }
  return sounds;
}

/* Groups the sounds into syllables: [{ onset: [ipa], vowels: [sound], coda: [ipa] }]. */
function syllablesOf(sounds) {
  const syllables = [];
  let pending = []; // consonants since the last vowel
  const open = (vowel) => {
    const last = syllables.at(-1);
    let onset = pending;
    if (last) {
      // Between two vowels, as many consonants as can start a syllable go to the next one.
      const pair = pending.length >= 2 && ONSET_FIRST.has(pending.at(-2)) && 'ɾl'.includes(pending.at(-1))
        && !(pending.at(-2) === 'd' && pending.at(-1) === 'l');
      const take = pending.length === 0 ? 0 : pair ? 2 : 1;
      last.coda = pending.slice(0, pending.length - take);
      onset = pending.slice(pending.length - take);
    }
    syllables.push({ onset, vowels: [vowel], coda: [] });
    pending = [];
  };
  for (const sound of sounds) {
    if (!sound.vowel) { pending.push(sound.ipa); continue; }
    const last = syllables.at(-1);
    if (!last || pending.length) { open(sound); continue; }
    // Two vowels in a row: one syllable unless both are strong.
    const hasStrong = last.vowels.some((v) => v.strong);
    if (sound.strong && hasStrong) {
      // A weak vowel between two strong ones glides into the second.
      const glide = last.vowels.length > 1 && !last.vowels.at(-1).strong ? last.vowels.pop() : null;
      open(sound);
      if (glide) syllables.at(-1).vowels.unshift(glide);
    } else last.vowels.push(sound);
  }
  if (syllables.length) syllables.at(-1).coda = pending;
  return syllables;
}

function nucleusOf(vowels) {
  let main = vowels.findIndex((v) => v.strong);
  if (main < 0) main = vowels.length - 1; // ui, iu: the second one carries the syllable
  return vowels.map((v, i) => (i < main ? { i: 'j', u: 'w' }[v.vowel] : v.vowel)).join('');
}

function wordIpa(word) {
  if (EXCEPTIONS[word]) return EXCEPTIONS[word];
  const syllables = syllablesOf(soundsOf(word));
  if (!syllables.length) return '';
  let stressed = syllables.findIndex((s) => s.vowels.some((v) => v.accented));
  if (stressed < 0) {
    if (syllables.length === 1) stressed = UNSTRESSED.has(word) ? -1 : 0;
    else stressed = syllables.length - (/[aeiouns]$/.test(word) ? 2 : 1);
  }
  return syllables
    .map((s, i) => (i === stressed ? 'ˈ' : '') + s.onset.join('') + nucleusOf(s.vowels) + s.coda.join(''))
    .join('');
}

/* 'Hola, ¿qué tal?' → '/ˈola ˈke ˈtal/' */
export function ipaOf(text) {
  const words = text.toLowerCase().normalize('NFC').match(/\p{L}+/gu) ?? [];
  return `/${words.map(wordIpa).filter(Boolean).join(' ')}/`;
}
