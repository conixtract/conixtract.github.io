/* PLACEHOLDER VOCABULARY.

   id       unique, used in URLs and in saved progress. Do not change it later.
   level    level that unlocks the word
   es       dictionary form
   article  nouns only: 'el' or 'la'
   pos      noun | verb | adjective | pronoun | article | preposition | conjunction | adverb | possessive | expression
   syl      syllables split by '-', the stressed one between '*'
   ipa      Castilian pronunciation
   en, de   translations; the first one is the main one, all are accepted as answers
   hint     optional { en, de }: tells apart words that share a translation
   forms    other forms of the word that may appear in sentences
   note     { en, de }: short explanation */
export const words = [
  // ── Level 1 ──────────────────────────────────────────────────────────────
  {
    id: 'hola', level: 1, es: 'hola', pos: 'expression', syl: '*ho*-la', ipa: '/ˈola/',
    en: ['hello', 'hi'], de: ['hallo'],
    note: {
      en: 'The standard greeting, fine at any time of day and with anyone. The h is always silent in Spanish.',
      de: 'Die übliche Begrüßung, passend zu jeder Tageszeit und bei jedem. Das h ist im Spanischen immer stumm.',
    },
  },
  {
    id: 'adios', level: 1, es: 'adiós', pos: 'expression', syl: 'a-*diós*', ipa: '/aˈdjos/',
    en: ['goodbye', 'bye'], de: ['auf Wiedersehen', 'tschüss'],
    note: {
      en: 'Said when parting. The accent mark shows that the last syllable is stressed.',
      de: 'Sagt man zum Abschied. Der Akzent zeigt, dass die letzte Silbe betont wird.',
    },
  },
  {
    id: 'gracias', level: 1, es: 'gracias', pos: 'expression', syl: '*gra*-cias', ipa: '/ˈɡɾaθjas/',
    en: ['thank you', 'thanks'], de: ['danke'],
    note: {
      en: 'Used to thank someone. In most of Spain the c before i or e sounds like the th in "think".',
      de: 'Damit bedankt man sich. In den meisten Teilen Spaniens klingt das c vor i oder e wie das englische th in „think“.',
    },
  },
  {
    id: 'si', level: 1, es: 'sí', pos: 'adverb', syl: '*sí*', ipa: '/ˈsi/',
    en: ['yes'], de: ['ja'],
    note: {
      en: 'The answer yes. The accent matters: si without it means "if".',
      de: 'Die Antwort Ja. Der Akzent ist wichtig: si ohne Akzent bedeutet „wenn, falls“.',
    },
  },
  {
    id: 'no', level: 1, es: 'no', pos: 'adverb', syl: '*no*', ipa: '/ˈno/',
    en: ['no', 'not'], de: ['nein', 'nicht'],
    note: {
      en: 'Means both "no" and "not". To negate a sentence, put it directly before the verb.',
      de: 'Bedeutet sowohl „nein“ als auch „nicht“. Zum Verneinen steht es direkt vor dem Verb.',
    },
  },
  {
    id: 'yo', level: 1, es: 'yo', pos: 'pronoun', syl: '*yo*', ipa: '/ˈʝo/',
    en: ['I'], de: ['ich'],
    note: {
      en: 'The person speaking. It is often left out, because the verb ending already shows who is meant.',
      de: 'Die sprechende Person. Es wird oft weggelassen, weil die Verbendung schon zeigt, wer gemeint ist.',
    },
  },
  {
    id: 'tu', level: 1, es: 'tú', pos: 'pronoun', syl: '*tú*', ipa: '/ˈtu/',
    en: ['you'], de: ['du'],
    note: {
      en: 'Informal "you" for one person. The accent matters: tu without it means "your".',
      de: 'Das vertraute „du“ für eine Person. Der Akzent ist wichtig: tu ohne Akzent bedeutet „dein“.',
    },
  },
  {
    id: 'ser', level: 1, es: 'ser', pos: 'verb', syl: '*ser*', ipa: '/ˈseɾ/',
    en: ['to be'], de: ['sein'],
    hint: { en: 'identity, characteristics', de: 'Identität, Eigenschaften' },
    forms: ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
    note: {
      en: 'Used for what someone or something is: names, professions, origin, lasting characteristics. Spanish has a second verb for "to be", estar.',
      de: 'Für das, was jemand oder etwas ist: Namen, Berufe, Herkunft, dauerhafte Eigenschaften. Das Spanische hat ein zweites Verb für „sein“: estar.',
    },
  },
  {
    id: 'el', level: 1, es: 'el', pos: 'article', syl: '*el*', ipa: '/el/',
    en: ['the'], de: ['der', 'die', 'das'],
    forms: ['la', 'los', 'las'],
    note: {
      en: 'The definite article. It is el for masculine and la for feminine nouns, los and las in the plural.',
      de: 'Der bestimmte Artikel: el bei männlichen, la bei weiblichen Nomen, los und las im Plural.',
    },
  },
  {
    id: 'un', level: 1, es: 'un', pos: 'article', syl: '*un*', ipa: '/un/',
    en: ['a', 'an'], de: ['ein', 'eine'],
    forms: ['una'],
    note: {
      en: 'The indefinite article. It is un for masculine and una for feminine nouns.',
      de: 'Der unbestimmte Artikel: un bei männlichen, una bei weiblichen Nomen.',
    },
  },
  {
    id: 'y', level: 1, es: 'y', pos: 'conjunction', syl: '*y*', ipa: '/i/',
    en: ['and'], de: ['und'],
    note: {
      en: 'Connects words or sentences. On its own the letter y is pronounced like the ee in "see".',
      de: 'Verbindet Wörter oder Sätze. Allein stehend wird der Buchstabe y wie ein i gesprochen.',
    },
  },
  {
    id: 'casa', level: 1, es: 'casa', article: 'la', pos: 'noun', syl: '*ca*-sa', ipa: '/ˈkasa/',
    en: ['house', 'home'], de: ['Haus', 'Zuhause'],
    forms: ['casas'],
    note: {
      en: 'A building people live in, and also "home". En casa means "at home".',
      de: 'Ein Gebäude, in dem man wohnt, und auch das Zuhause. En casa heißt „zu Hause“.',
    },
  },
  {
    id: 'libro', level: 1, es: 'libro', article: 'el', pos: 'noun', syl: '*li*-bro', ipa: '/ˈlibɾo/',
    en: ['book'], de: ['Buch'],
    forms: ['libros'],
    note: {
      en: 'A book. Most nouns ending in -o are masculine, like this one.',
      de: 'Ein Buch. Die meisten Nomen auf -o sind männlich, so auch dieses.',
    },
  },
  {
    id: 'amigo', level: 1, es: 'amigo', article: 'el', pos: 'noun', syl: 'a-*mi*-go', ipa: '/aˈmiɡo/',
    en: ['friend'], de: ['Freund'],
    forms: ['amiga', 'amigos', 'amigas'],
    note: {
      en: 'A male friend. A female friend is una amiga.',
      de: 'Ein Freund. Eine Freundin ist una amiga.',
    },
  },

  // ── Level 2 ──────────────────────────────────────────────────────────────
  {
    id: 'mujer', level: 2, es: 'mujer', article: 'la', pos: 'noun', syl: 'mu-*jer*', ipa: '/muˈxeɾ/',
    en: ['woman'], de: ['Frau'],
    forms: ['mujeres'],
    note: {
      en: 'An adult woman. The j is a rough sound from the throat, like the ch in Scottish "loch".',
      de: 'Eine erwachsene Frau. Das j klingt wie das deutsche ch in „Bach“.',
    },
  },
  {
    id: 'hombre', level: 2, es: 'hombre', article: 'el', pos: 'noun', syl: '*hom*-bre', ipa: '/ˈombɾe/',
    en: ['man'], de: ['Mann'],
    forms: ['hombres'],
    note: {
      en: 'An adult man. The h is silent.',
      de: 'Ein erwachsener Mann. Das h ist stumm.',
    },
  },
  {
    id: 'nino', level: 2, es: 'niño', article: 'el', pos: 'noun', syl: '*ni*-ño', ipa: '/ˈniɲo/',
    en: ['boy', 'child'], de: ['Junge', 'Kind'],
    forms: ['niña', 'niños', 'niñas'],
    note: {
      en: 'A boy, or a child in general. A girl is una niña. The ñ sounds like the ny in "canyon".',
      de: 'Ein Junge oder allgemein ein Kind. Ein Mädchen ist una niña. Das ñ klingt wie das gn in „Champagner“.',
    },
  },
  {
    id: 'perro', level: 2, es: 'perro', article: 'el', pos: 'noun', syl: '*pe*-rro', ipa: '/ˈpero/',
    en: ['dog'], de: ['Hund'],
    forms: ['perros'],
    note: {
      en: 'A dog. The double r is rolled, which separates it from pero, "but".',
      de: 'Ein Hund. Das doppelte r wird gerollt und unterscheidet das Wort von pero, „aber“.',
    },
  },
  {
    id: 'gato', level: 2, es: 'gato', article: 'el', pos: 'noun', syl: '*ga*-to', ipa: '/ˈɡato/',
    en: ['cat'], de: ['Katze', 'Kater'],
    forms: ['gatos'],
    note: {
      en: 'A cat. The noun is masculine even when the sex of the cat is not known.',
      de: 'Eine Katze. Anders als im Deutschen ist das Wort männlich, auch wenn das Geschlecht des Tiers nicht bekannt ist.',
    },
  },
  {
    id: 'grande', level: 2, es: 'grande', pos: 'adjective', syl: '*gran*-de', ipa: '/ˈɡɾande/',
    en: ['big', 'large'], de: ['groß'],
    forms: ['grandes'],
    note: {
      en: 'Describes size. The form is the same for masculine and feminine nouns.',
      de: 'Beschreibt die Größe. Die Form ist bei männlichen und weiblichen Nomen gleich.',
    },
  },
  {
    id: 'pequeno', level: 2, es: 'pequeño', pos: 'adjective', syl: 'pe-*que*-ño', ipa: '/peˈkeɲo/',
    en: ['small', 'little'], de: ['klein'],
    forms: ['pequeña', 'pequeños', 'pequeñas'],
    note: {
      en: 'The opposite of grande. The ending changes with the noun: un perro pequeño, una casa pequeña.',
      de: 'Das Gegenteil von grande. Die Endung richtet sich nach dem Nomen: un perro pequeño, una casa pequeña.',
    },
  },
  {
    id: 'tener', level: 2, es: 'tener', pos: 'verb', syl: 'te-*ner*', ipa: '/teˈneɾ/',
    en: ['to have'], de: ['haben'],
    forms: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
    note: {
      en: 'To have or own something. Also used for age: tengo treinta años, literally "I have thirty years".',
      de: 'Etwas haben oder besitzen. Auch für das Alter: tengo treinta años, wörtlich „ich habe dreißig Jahre“.',
    },
  },
  {
    id: 'estar', level: 2, es: 'estar', pos: 'verb', syl: 'es-*tar*', ipa: '/esˈtaɾ/',
    en: ['to be'], de: ['sein'],
    hint: { en: 'location, condition', de: 'Ort, Zustand' },
    forms: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
    note: {
      en: 'Used for where something is and how someone feels at the moment. For what something is, use ser.',
      de: 'Dafür, wo etwas ist und wie es jemandem gerade geht. Für das, was etwas ist, nimmt man ser.',
    },
  },
  {
    id: 'mi', level: 2, es: 'mi', pos: 'possessive', syl: '*mi*', ipa: '/mi/',
    en: ['my'], de: ['mein', 'meine'],
    forms: ['mis'],
    note: {
      en: 'Shows that something belongs to me. Before a plural noun it becomes mis.',
      de: 'Zeigt, dass etwas mir gehört. Vor einem Nomen im Plural wird es zu mis.',
    },
  },
  {
    id: 'en', level: 2, es: 'en', pos: 'preposition', syl: '*en*', ipa: '/en/',
    en: ['in', 'on', 'at'], de: ['in', 'auf', 'an'],
    note: {
      en: 'Says where something is. It covers "in", "on" and often "at".',
      de: 'Gibt an, wo etwas ist. Es steht für „in“, „auf“ und oft auch „an“.',
    },
  },

  // ── Level 3 ──────────────────────────────────────────────────────────────
  {
    id: 'comer', level: 3, es: 'comer', pos: 'verb', syl: 'co-*mer*', ipa: '/koˈmeɾ/',
    en: ['to eat'], de: ['essen'],
    forms: ['como', 'comes', 'come', 'comemos', 'coméis', 'comen'],
    note: {
      en: 'To eat. In Spain it also means "to have lunch", the main meal of the day.',
      de: 'Essen. In Spanien heißt es auch „zu Mittag essen“, die Hauptmahlzeit des Tages.',
    },
  },
  {
    id: 'beber', level: 3, es: 'beber', pos: 'verb', syl: 'be-*ber*', ipa: '/beˈbeɾ/',
    en: ['to drink'], de: ['trinken'],
    forms: ['bebo', 'bebes', 'bebe', 'bebemos', 'bebéis', 'beben'],
    note: {
      en: 'To drink. The letters b and v sound the same in Spanish.',
      de: 'Trinken. Die Buchstaben b und v klingen im Spanischen gleich.',
    },
  },
  {
    id: 'querer', level: 3, es: 'querer', pos: 'verb', syl: 'que-*rer*', ipa: '/keˈɾeɾ/',
    en: ['to want'], de: ['wollen'],
    forms: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'],
    note: {
      en: 'To want something. Said to a person, te quiero means "I love you".',
      de: 'Etwas wollen. Zu einer Person gesagt bedeutet te quiero „ich hab dich lieb“ oder „ich liebe dich“.',
    },
  },
  {
    id: 'agua', level: 3, es: 'agua', article: 'el', gender: 'f', pos: 'noun', syl: '*a*-gua', ipa: '/ˈaɡwa/',
    en: ['water'], de: ['Wasser'],
    forms: ['aguas'],
    note: {
      en: 'Water. The noun is feminine but takes el in the singular, because it starts with a stressed a.',
      de: 'Wasser. Das Wort ist weiblich, steht im Singular aber mit el, weil es mit einem betonten a beginnt.',
    },
  },
  {
    id: 'pan', level: 3, es: 'pan', article: 'el', pos: 'noun', syl: '*pan*', ipa: '/ˈpan/',
    en: ['bread'], de: ['Brot'],
    forms: ['panes'],
    note: {
      en: 'Bread, served with nearly every meal in Spain.',
      de: 'Brot, das in Spanien zu fast jeder Mahlzeit gehört.',
    },
  },
  {
    id: 'cafe', level: 3, es: 'café', article: 'el', pos: 'noun', syl: 'ca-*fé*', ipa: '/kaˈfe/',
    en: ['coffee', 'café'], de: ['Kaffee', 'Café'],
    forms: ['cafés'],
    note: {
      en: 'The drink, and also the place where you drink it.',
      de: 'Das Getränk und auch der Ort, an dem man es trinkt.',
    },
  },
  {
    id: 'leche', level: 3, es: 'leche', article: 'la', pos: 'noun', syl: '*le*-che', ipa: '/ˈletʃe/',
    en: ['milk'], de: ['Milch'],
    note: {
      en: 'Milk. The ch sounds like in "cheese".',
      de: 'Milch. Das ch klingt wie das tsch in „Tschüss“.',
    },
  },
  {
    id: 'manzana', level: 3, es: 'manzana', article: 'la', pos: 'noun', syl: 'man-*za*-na', ipa: '/manˈθana/',
    en: ['apple'], de: ['Apfel'],
    forms: ['manzanas'],
    note: {
      en: 'An apple. In Spain it can also mean a block of houses.',
      de: 'Ein Apfel. In Spanien kann es auch einen Häuserblock bezeichnen.',
    },
  },
  {
    id: 'con', level: 3, es: 'con', pos: 'preposition', syl: '*con*', ipa: '/kon/',
    en: ['with'], de: ['mit'],
    note: {
      en: 'Links things or people that belong together: café con leche is coffee with milk.',
      de: 'Verbindet Dinge oder Personen, die zusammengehören: café con leche ist Kaffee mit Milch.',
    },
  },
  {
    id: 'hoy', level: 3, es: 'hoy', pos: 'adverb', syl: '*hoy*', ipa: '/ˈoi/',
    en: ['today'], de: ['heute'],
    note: {
      en: 'This day. The h is silent, so it sounds like "oy".',
      de: 'Der heutige Tag. Das h ist stumm, das Wort klingt also wie „oi“.',
    },
  },
  {
    id: 'por-favor', level: 3, es: 'por favor', pos: 'expression', syl: 'por fa-*vor*', ipa: '/poɾ faˈboɾ/',
    en: ['please'], de: ['bitte'],
    note: {
      en: 'Makes a request polite. Usually placed at the end: un café, por favor.',
      de: 'Macht eine Bitte höflich. Steht meist am Ende: un café, por favor.',
    },
  },
];
