/* VOCABULARY: words and phrases, in the order in which they are introduced.

   id       unique, used in URLs and in saved progress. Do not change it later. If it
            cannot be avoided, add the change to renamedIds below, so that saved
            progress follows the word.
   level    level that teaches the item
   es       dictionary form. A phrase with a gap ends in ' …'.
   article  nouns only: 'el' or 'la'
   pos      noun | verb | adjective | pronoun | article | preposition | conjunction |
            adverb | question | name | expression | phrase
            ('expression' is a single word, 'phrase' has several)
            verb form | participle: a form of the past that is learned as an item of its
            own. It needs formOf and parts.
   syl      syllables split by '-', the stressed one between '*', without ¿ ? ¡ !.
            Not for phrases.
   ipa      optional. The phonetic spelling is worked out from the spelling by
            js/phonetics.js. Give it here only for a word where that is wrong.
   en, de   translations; the first one is the main one, all are accepted as answers
   hint     optional { en, de }: tells apart items that share a translation
   feminine the feminine form, for a word that has one: 'amiga', 'alemana'. Both forms
            are shown together (el amigo / la amiga), but a question asks for one of them.
            The two are asked in turn. Which one is meant has to be clear from
            - the translation: 'brother / sister' asks for brother or for sister, or
            - hints
   hints    [{ en, de }, { en, de }] for the masculine and the feminine form: a man and a
            woman, or a noun that goes with it (el vino, la cerveza)
   other    { es, hint } on a phrase with two forms, next to its own hint, as in sentences.js
   forms    further forms of the word that may appear in sentences. A verb lists its
            present in this order: yo, tú, él/ella, nosotros, ellos/ustedes. Five forms
            are shown with these persons, any other number as a plain list.
   past     verbs only, if irregular: the simple past in the same order as forms. The
            regular past is worked out by js/verbs.js. [] if it is not taught.
   participle  verbs only, if irregular: 'visto'. '' if it is not taught.
   formOf   { verbs: [ids], tense: 'past' | 'participle' } on an item that is one form of
            a verb, such as fui. Other forms of the past need no item. They appear in
            sentences once the item that teaches their pattern has been met.
   accept   other Spanish answers that are just as right
   parts    how the item is built: [{ es, en, de, form? }], one entry per word of a
            phrase, in order. form: { en, de } says which form of which word it is.
            person: 'yo' | 'tú' | 'nosotros' on a verb form that stands without its
            pronoun. The entry then explains why no yo or tú is said.
            Required for phrases. Useful for single words that are a form of another.
   literal  { en, de }: the item word for word, in Spanish word order. A hyphen joins
            what one Spanish word says: 'not I-understand'. Required for phrases.
   note     { en, de }: short explanation */
/* Old id → new id, for words whose id had to change. Entries stay here for good. */
export const renamedIds = {};

export const words = [
  // ── Level 1: Hello ───────────────────────────────────────────────────────
  {
    id: 'hola', level: 1, es: 'hola', pos: 'expression', syl: '*ho*-la',
    en: ['hello', 'hi'], de: ['hallo'],
    note: {
      en: 'The standard greeting, fine at any time of day and with anyone. The h is silent.',
      de: 'Die übliche Begrüßung, passend zu jeder Tageszeit und bei jedem. Das h ist stumm.',
    },
  },
  {
    id: 'buenos-dias', level: 1, es: 'buenos días', pos: 'phrase',
    en: ['good morning'], de: ['guten Morgen', 'guten Tag'],
    parts: [
      { es: 'buenos', en: 'good', de: 'gut', form: { en: 'masculine plural of bueno, to match días', de: 'männliche Mehrzahl von bueno, passend zu días' } },
      { es: 'días', en: 'days', de: 'Tage', form: { en: 'plural of el día', de: 'Mehrzahl von el día' } },
    ],
    literal: { en: 'good days', de: 'gute Tage' },
    note: {
      en: 'Greeting in the morning, until about noon. Spanish greetings are in the plural. It is buenos because día is masculine. With tardes and noches, which are feminine, it becomes buenas.',
      de: 'Gruß am Morgen, bis etwa zum Mittag. Spanische Grüße stehen in der Mehrzahl. Es heißt buenos, weil día männlich ist. Bei tardes und noches, die weiblich sind, wird es zu buenas.',
    },
  },
  {
    id: 'buenas-tardes', level: 1, es: 'buenas tardes', pos: 'phrase',
    en: ['good afternoon', 'good evening'], de: ['guten Tag', 'guten Abend'],
    parts: [
      { es: 'buenas', en: 'good', de: 'gut', form: { en: 'feminine plural of bueno, to match tardes', de: 'weibliche Mehrzahl von bueno, passend zu tardes' } },
      { es: 'tardes', en: 'afternoons', de: 'Nachmittage', form: { en: 'plural of la tarde, afternoon or early evening', de: 'Mehrzahl von la tarde, Nachmittag oder früher Abend' } },
    ],
    literal: { en: 'good afternoons', de: 'gute Nachmittage' },
    note: {
      en: 'Greeting from noon until it gets dark. It is buenas, not buenos, because tarde is feminine: the word for "good" takes the gender and number of its noun.',
      de: 'Gruß vom Mittag bis es dunkel wird. Es heißt buenas, nicht buenos, weil tarde weiblich ist: Das Wort für „gut“ richtet sich in Geschlecht und Zahl nach seinem Nomen.',
    },
  },
  {
    id: 'buenas-noches', level: 1, es: 'buenas noches', pos: 'phrase',
    en: ['good night', 'good evening'], de: ['gute Nacht', 'guten Abend'],
    parts: [
      { es: 'buenas', en: 'good', de: 'gut', form: { en: 'feminine plural of bueno, to match noches', de: 'weibliche Mehrzahl von bueno, passend zu noches' } },
      { es: 'noches', en: 'nights', de: 'Nächte', form: { en: 'plural of la noche', de: 'Mehrzahl von la noche' } },
    ],
    literal: { en: 'good nights', de: 'gute Nächte' },
    note: {
      en: 'Used after dark, both when you arrive and when you leave. Buenas again, because noche is feminine.',
      de: 'Sagt man, wenn es dunkel ist, beim Kommen und beim Gehen. Wieder buenas, weil noche weiblich ist.',
    },
  },
  {
    id: 'que', level: 1, es: 'qué', pos: 'question', syl: '*qué*',
    en: ['what?'], de: ['was?'],
    note: {
      en: 'Asks for a thing: ¿qué es?, what is it? Before a noun it means "which": ¿qué día?, which day? In exclamations it means "how": ¡qué bien! The u after q is silent.',
      de: 'Fragt nach einer Sache: ¿qué es?, was ist das? Vor einem Nomen heißt es „welcher“: ¿qué día?, welcher Tag? In Ausrufen heißt es „wie“: ¡qué bien! Das u nach q ist stumm.',
    },
  },
  {
    id: 'que-tal', level: 1, es: '¿qué tal?', pos: 'phrase',
    en: ['how\'s it going?', 'how are you?', 'how are things?'], de: ['wie geht\'s?'],
    parts: [
      { es: 'qué', en: 'what, how', de: 'was, wie' },
      { es: 'tal', en: 'such, so', de: 'solch, so' },
    ],
    literal: { en: 'what such?', de: 'was so?' },
    note: {
      en: 'Casual way to ask how someone is. Often said right after hola, as part of the greeting. A fixed expression: the two words do not add up to its meaning.',
      de: 'Lockere Frage nach dem Befinden. Oft direkt nach hola, als Teil der Begrüßung. Eine feste Wendung: Die zwei Wörter ergeben zusammen nicht die Bedeutung.',
    },
  },
  {
    id: 'bien', level: 1, es: 'bien', pos: 'adverb', syl: '*bien*',
    en: ['fine', 'well', 'good'], de: ['gut'],
    note: {
      en: 'The usual answer to ¿qué tal?. It describes how something is going or how it is done.',
      de: 'Die übliche Antwort auf ¿qué tal?. Beschreibt, wie etwas läuft oder gemacht wird.',
    },
  },
  {
    id: 'muy', level: 1, es: 'muy', pos: 'adverb', syl: '*muy*',
    en: ['very'], de: ['sehr'],
    note: {
      en: 'Makes the next word stronger: muy bien, very well.',
      de: 'Verstärkt das folgende Wort: muy bien, sehr gut.',
    },
  },
  {
    id: 'gracias', level: 1, es: 'gracias', pos: 'expression', syl: '*gra*-cias',
    en: ['thank you', 'thanks'], de: ['danke'],
    parts: [
      { es: 'gracias', en: 'thanks', de: 'Dank', form: { en: 'plural of la gracia, grace or favour', de: 'Mehrzahl von la gracia, Gnade oder Gunst' } },
    ],
    note: {
      en: 'Used to thank someone. The c before i or e sounds like s. In most of Spain it sounds like the th in "think".',
      de: 'Damit bedankt man sich. Das c vor i oder e klingt wie ein scharfes s. In den meisten Teilen Spaniens klingt es wie das englische th in „think“.',
    },
  },
  {
    id: 'y-tu', level: 1, es: '¿y tú?', pos: 'phrase',
    en: ['and you?'], de: ['und du?'],
    hint: { en: 'after bien, gracias', de: 'nach bien, gracias' },
    parts: [
      { es: 'y', en: 'and', de: 'und' },
      { es: 'tú', en: 'you', de: 'du', form: { en: 'informal, one person', de: 'vertraut, eine Person' } },
    ],
    literal: { en: 'and you?', de: 'und du?' },
    note: {
      en: 'Returns a question to the other person.',
      de: 'Gibt eine Frage an die andere Person zurück.',
    },
  },
  {
    id: 'si', level: 1, es: 'sí', pos: 'adverb', syl: '*sí*',
    en: ['yes'], de: ['ja'],
    note: {
      en: 'The answer yes. The accent matters: si without it means "if".',
      de: 'Die Antwort Ja. Der Akzent ist wichtig: si ohne Akzent bedeutet „wenn, falls“.',
    },
  },
  {
    id: 'no', level: 1, es: 'no', pos: 'adverb', syl: '*no*',
    en: ['no', 'not'], de: ['nein', 'nicht'],
    note: {
      en: 'Means both "no" and "not". To negate a sentence, put it directly before the verb.',
      de: 'Bedeutet sowohl „nein“ als auch „nicht“. Zum Verneinen steht es direkt vor dem Verb.',
    },
  },
  {
    id: 'me-llamo', level: 1, es: 'me llamo …', pos: 'phrase',
    en: ['my name is …', 'I am called …'], de: ['ich heiße …'],
    parts: [
      { es: 'me', en: 'myself', de: 'mich', form: { en: 'goes with yo', de: 'gehört zu yo' } },
      { es: 'llamo', en: 'I call', de: 'ich nenne', person: 'yo', form: { en: 'yo form of llamar, to call', de: 'yo-Form von llamar, nennen oder rufen' } },
    ],
    literal: { en: 'myself I-call …', de: 'mich ich-nenne …' },
    note: {
      en: 'How you give your name. The ll sounds like the y in "yes".',
      de: 'So nennt man seinen Namen. Das ll klingt wie ein j.',
    },
  },
  {
    id: 'como', level: 1, es: 'cómo', pos: 'question', syl: '*có*-mo',
    en: ['how?'], de: ['wie?'],
    note: {
      en: 'Asks for the way something is or is done. On its own, ¿cómo? means "pardon?". Without an accent, como is a different word: "like", or "I eat".',
      de: 'Fragt nach der Art und Weise. Allein heißt ¿cómo? „wie bitte?“. Ohne Akzent ist como ein anderes Wort: „wie“ im Vergleich, oder „ich esse“.',
    },
  },
  {
    id: 'como-te-llamas', level: 1, es: '¿cómo te llamas?', pos: 'phrase',
    en: ['what\'s your name?', 'what are you called?'], de: ['wie heißt du?'],
    parts: [
      { es: 'cómo', en: 'how', de: 'wie' },
      { es: 'te', en: 'yourself', de: 'dich', form: { en: 'goes with tú', de: 'gehört zu tú' } },
      { es: 'llamas', en: 'you call', de: 'du nennst', person: 'tú', form: { en: 'tú form of llamar, to call', de: 'tú-Form von llamar, nennen oder rufen' } },
    ],
    literal: { en: 'how yourself you-call?', de: 'wie dich du-nennst?' },
    note: {
      en: 'Asks for someone\'s name in the informal way, which is normal among dancers.',
      de: 'Fragt in der Du-Form nach dem Namen, wie unter Tänzern üblich.',
    },
  },
  {
    id: 'mucho-gusto', level: 1, es: 'mucho gusto', pos: 'phrase',
    en: ['nice to meet you'], de: ['freut mich'],
    parts: [
      { es: 'mucho', en: 'much', de: 'viel', form: { en: 'masculine, to match gusto', de: 'männlich, passend zu gusto' } },
      { es: 'gusto', en: 'pleasure', de: 'Vergnügen', form: { en: 'el gusto, related to me gusta', de: 'el gusto, verwandt mit me gusta' } },
    ],
    literal: { en: 'much pleasure', de: 'viel Vergnügen' },
    note: {
      en: 'The usual thing to say in Latin America when you are introduced to someone.',
      de: 'Das sagt man in Lateinamerika üblicherweise, wenn man jemandem vorgestellt wird.',
    },
  },
  {
    id: 'encantado', level: 1, es: 'encantado', pos: 'expression', syl: 'en-can-*ta*-do',
    en: ['delighted to meet you', 'delighted', 'pleased to meet you'], de: ['sehr erfreut', 'angenehm'],
    feminine: 'encantada',
    parts: [
      { es: 'encantado', en: 'enchanted, delighted', de: 'bezaubert, begeistert', form: { en: 'from encantar, to delight', de: 'von encantar, begeistern' } },
    ],
    hints: [{ en: 'a man says it', de: 'ein Mann sagt es' }, { en: 'a woman says it', de: 'eine Frau sagt es' }],
    note: {
      en: 'Said when you are introduced, a little more formal than mucho gusto. A man says encantado, a woman says encantada. The same verb is in me encanta.',
      de: 'Sagt man beim Kennenlernen, etwas förmlicher als mucho gusto. Ein Mann sagt encantado, eine Frau encantada. Dasselbe Verb steckt in me encanta.',
    },
  },
  {
    id: 'yo', level: 1, es: 'yo', pos: 'pronoun', syl: '*yo*',
    en: ['I'], de: ['ich'],
    note: {
      en: 'The person speaking. It is often left out, because the verb ending already shows who is meant.',
      de: 'Die sprechende Person. Es wird oft weggelassen, weil die Verbendung schon zeigt, wer gemeint ist.',
    },
  },
  {
    id: 'tu', level: 1, es: 'tú', pos: 'pronoun', syl: '*tú*',
    en: ['you'], de: ['du'],
    hint: { en: 'informal, one person', de: 'vertraut, eine Person' },
    note: {
      en: 'Informal "you" for one person. The accent matters: tu without it means "your".',
      de: 'Das vertraute „du“ für eine Person. Der Akzent ist wichtig: tu ohne Akzent bedeutet „dein“.',
    },
  },
  {
    id: 'y', level: 1, es: 'y', pos: 'conjunction', syl: '*y*',
    en: ['and'], de: ['und'],
    note: {
      en: 'Connects words or sentences. On its own the letter y is pronounced like the ee in "see".',
      de: 'Verbindet Wörter oder Sätze. Allein stehend wird der Buchstabe y wie ein i gesprochen.',
    },
  },
  {
    id: 'por-favor', level: 1, es: 'por favor', pos: 'phrase',
    en: ['please'], de: ['bitte'],
    parts: [
      { es: 'por', en: 'for, by', de: 'für, durch' },
      { es: 'favor', en: 'favour', de: 'Gefallen', form: { en: 'el favor', de: 'el favor' } },
    ],
    literal: { en: 'for favour', de: 'für Gefallen' },
    note: {
      en: 'Makes a request polite. Usually placed at the end.',
      de: 'Macht eine Bitte höflich. Steht meist am Ende.',
    },
  },
  {
    id: 'muchas-gracias', level: 1, es: 'muchas gracias', pos: 'phrase',
    en: ['thank you very much', 'thanks a lot', 'many thanks'], de: ['vielen Dank'],
    parts: [
      { es: 'muchas', en: 'many', de: 'viele', form: { en: 'feminine plural of mucho, to match gracias', de: 'weibliche Mehrzahl von mucho, passend zu gracias' } },
      { es: 'gracias', en: 'thanks', de: 'Dank', form: { en: 'plural of la gracia, grace or favour', de: 'Mehrzahl von la gracia, Gnade oder Gunst' } },
    ],
    literal: { en: 'many thanks', de: 'vielen Dank' },
    note: {
      en: 'A stronger gracias.',
      de: 'Ein stärkeres gracias.',
    },
  },
  {
    id: 'de-nada', level: 1, es: 'de nada', pos: 'phrase',
    en: ['you\'re welcome', 'not at all'], de: ['gern geschehen', 'bitte'],
    parts: [
      { es: 'de', en: 'of, from', de: 'von' },
      { es: 'nada', en: 'nothing', de: 'nichts' },
    ],
    literal: { en: 'of nothing', de: 'von nichts' },
    note: {
      en: 'The reply to gracias, like "it was nothing".',
      de: 'Die Antwort auf gracias, wie „nichts zu danken“.',
    },
  },
  {
    id: 'perdon', level: 1, es: 'perdón', pos: 'expression', syl: 'per-*dón*',
    en: ['excuse me', 'sorry', 'pardon'], de: ['Entschuldigung'],
    note: {
      en: 'For getting someone\'s attention, for passing through, and after a small mistake such as stepping on a foot.',
      de: 'Um jemanden anzusprechen, um vorbeizukommen und nach einem kleinen Missgeschick, etwa wenn man jemandem auf den Fuß tritt.',
    },
  },
  {
    id: 'adios', level: 1, es: 'adiós', pos: 'expression', syl: 'a-*diós*',
    en: ['goodbye', 'farewell'], de: ['auf Wiedersehen', 'leb wohl'],
    parts: [
      { es: 'a', en: 'to', de: 'zu' },
      { es: 'Dios', en: 'God', de: 'Gott' },
    ],
    literal: { en: 'to God', de: 'zu Gott' },
    note: {
      en: 'Said when parting, and it can sound a little final. The accent mark shows that the last syllable is stressed.',
      de: 'Sagt man zum Abschied, es kann etwas endgültig klingen. Der Akzent zeigt, dass die letzte Silbe betont wird.',
    },
  },
  {
    id: 'chao', level: 1, es: 'chao', pos: 'expression', syl: '*cha*-o',
    en: ['bye', 'ciao'], de: ['tschüss', 'ciao'],
    note: {
      en: 'The everyday goodbye in much of Latin America, taken from Italian ciao. Also written chau.',
      de: 'Der alltägliche Abschiedsgruß in weiten Teilen Lateinamerikas, vom italienischen ciao. Auch chau geschrieben.',
    },
  },
  {
    id: 'hasta-luego', level: 1, es: 'hasta luego', pos: 'phrase',
    en: ['see you later', 'see you'], de: ['bis später', 'bis dann'],
    parts: [
      { es: 'hasta', en: 'until', de: 'bis' },
      { es: 'luego', en: 'later, then', de: 'später, dann' },
    ],
    literal: { en: 'until later', de: 'bis später' },
    note: {
      en: 'A common goodbye, also when you do not know when you will meet again.',
      de: 'Ein häufiger Abschiedsgruß, auch wenn man nicht weiß, wann man sich wiedersieht.',
    },
  },
  {
    id: 'hasta-manana', level: 1, es: 'hasta mañana', pos: 'phrase',
    en: ['see you tomorrow'], de: ['bis morgen'],
    parts: [
      { es: 'hasta', en: 'until', de: 'bis' },
      { es: 'mañana', en: 'tomorrow', de: 'morgen', form: { en: 'la mañana is also the morning', de: 'la mañana ist auch der Morgen' } },
    ],
    literal: { en: 'until tomorrow', de: 'bis morgen' },
    note: {
      en: 'Goodbye when you will meet again the next day. The ñ sounds like the ny in "canyon".',
      de: 'Abschied, wenn man sich am nächsten Tag wiedersieht. Das ñ klingt wie das gn in „Champagner“.',
    },
  },
  {
    id: 'claro', level: 1, es: 'claro', pos: 'expression', syl: '*cla*-ro',
    en: ['of course', 'sure'], de: ['klar', 'natürlich'],
    note: {
      en: 'A friendly yes. Literally "clear".',
      de: 'Ein freundliches Ja. Wörtlich „klar“.',
    },
  },
  {
    id: 'esta-bien', level: 1, es: 'está bien', pos: 'phrase',
    en: ['OK', 'okay', 'all right', 'that is fine'], de: ['okay', 'in Ordnung', 'ist gut'],
    parts: [
      { es: 'está', en: 'it is', de: 'es ist', form: { en: 'él/ella form of estar, to be', de: 'él/ella-Form von estar, sein' } },
      { es: 'bien', en: 'well, fine', de: 'gut' },
    ],
    literal: { en: 'it-is well', de: 'es-ist gut' },
    note: {
      en: 'The everyday way to agree or to accept something. In Spain you will hear vale for this.',
      de: 'Die alltägliche Art, zuzustimmen oder etwas anzunehmen. In Spanien hört man dafür vale.',
    },
  },
  {
    id: 'amigo', level: 1, es: 'amigo', article: 'el', pos: 'noun', syl: 'a-*mi*-go',
    en: ['friend'], de: ['Freund / Freundin'],
    feminine: 'amiga', forms: ['amigos', 'amigas'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'El amigo for a man, la amiga for a woman. A mixed group is los amigos.',
      de: 'El amigo für einen Mann, la amiga für eine Frau. Eine gemischte Gruppe heißt los amigos.',
    },
  },
  {
    id: 'bailamos', level: 1, es: '¿bailamos?', pos: 'expression', syl: 'bai-*la*-mos',
    en: ['shall we dance?', 'do we dance?'], de: ['wollen wir tanzen?'],
    parts: [
      { es: 'bailamos', en: 'we dance', de: 'wir tanzen', person: 'nosotros', form: { en: 'nosotros form of bailar, to dance', de: 'nosotros-Form von bailar, tanzen' } },
    ],
    note: {
      en: 'The shortest way to ask someone for a dance.',
      de: 'Die kürzeste Art, jemanden zum Tanzen aufzufordern.',
    },
  },

  // ── Level 2: Where are you from? ─────────────────────────────────────────
  {
    id: 'ser', level: 2, es: 'ser', pos: 'verb', syl: '*ser*',
    en: ['to be'], de: ['sein'],
    hint: { en: 'identity, origin', de: 'Identität, Herkunft' },
    forms: ['soy', 'eres', 'es', 'somos', 'son'],
    past: ['fui', 'fuiste', 'fue', 'fuimos', 'fueron'],
    note: {
      en: 'Used for what someone or something is: names, origin, professions, lasting characteristics. Spanish has a second verb for "to be", estar.',
      de: 'Für das, was jemand oder etwas ist: Namen, Herkunft, Berufe, dauerhafte Eigenschaften. Das Spanische hat ein zweites Verb für „sein“: estar.',
    },
  },
  {
    id: 'de', level: 2, es: 'de', pos: 'preposition', syl: '*de*',
    en: ['from', 'of'], de: ['von', 'aus'],
    forms: ['del'],
    note: {
      en: 'Shows origin (soy de Alemania) and belonging (un amigo de Ana).',
      de: 'Zeigt Herkunft (soy de Alemania) und Zugehörigkeit (un amigo de Ana).',
    },
  },
  {
    id: 'soy-de', level: 2, es: 'soy de …', pos: 'phrase',
    en: ['I am from …', 'I come from …'], de: ['ich bin aus …', 'ich komme aus …'],
    parts: [
      { es: 'soy', en: 'I am', de: 'ich bin', person: 'yo', form: { en: 'yo form of ser', de: 'yo-Form von ser' } },
      { es: 'de', en: 'from', de: 'aus, von' },
    ],
    literal: { en: 'I-am from …', de: 'ich-bin aus …' },
    note: {
      en: 'Says where you are from: a country or a city.',
      de: 'Sagt, woher man kommt: ein Land oder eine Stadt.',
    },
  },
  {
    id: 'de-donde-eres', level: 2, es: '¿de dónde eres?', pos: 'phrase',
    en: ['where are you from?'], de: ['woher kommst du?', 'woher bist du?'],
    parts: [
      { es: 'de', en: 'from', de: 'von' },
      { es: 'dónde', en: 'where', de: 'wo' },
      { es: 'eres', en: 'you are', de: 'du bist', person: 'tú', form: { en: 'tú form of ser', de: 'tú-Form von ser' } },
    ],
    literal: { en: 'from where you-are?', de: 'von wo du-bist?' },
    note: {
      en: 'The small word de comes first and never goes to the end, unlike "from" in English.',
      de: 'Das kleine Wort de steht am Anfang, wie „von“ in „von wo“.',
    },
  },
  {
    id: 'alemania', level: 2, es: 'Alemania', pos: 'name', syl: 'A-le-*ma*-nia',
    en: ['Germany'], de: ['Deutschland'],
    note: {
      en: 'Countries are written with a capital letter, as in English.',
      de: 'Länder schreibt man groß, wie im Deutschen.',
    },
  },
  {
    id: 'espana', level: 2, es: 'España', pos: 'name', syl: 'Es-*pa*-ña',
    en: ['Spain'], de: ['Spanien'],
    note: {
      en: 'The ñ is a letter of its own and sounds like the ny in "canyon".',
      de: 'Das ñ ist ein eigener Buchstabe und klingt wie das gn in „Champagner“.',
    },
  },
  {
    id: 'aleman', level: 2, es: 'alemán', pos: 'adjective', syl: 'a-le-*mán*',
    en: ['German'], de: ['deutsch', 'Deutscher / Deutsche'],
    feminine: 'alemana', forms: ['alemanes', 'alemanas'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'The nationality and the language. Written with a small letter. A woman is alemana.',
      de: 'Die Nationalität und die Sprache. Man schreibt es klein. Eine Frau ist alemana.',
    },
  },
  {
    id: 'espanol', level: 2, es: 'español', pos: 'adjective', syl: 'es-pa-*ñol*',
    en: ['Spanish'], de: ['spanisch', 'Spanier / Spanierin'],
    feminine: 'española', forms: ['españoles', 'españolas'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'The nationality and the language. A woman is española.',
      de: 'Die Nationalität und die Sprache. Eine Frau ist española.',
    },
  },
  {
    id: 'ingles', level: 2, es: 'inglés', pos: 'adjective', syl: 'in-*glés*',
    en: ['English'], de: ['englisch', 'Engländer / Engländerin'],
    feminine: 'inglesa', forms: ['ingleses', 'inglesas'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'The nationality and the language. The feminine form inglesa has no accent.',
      de: 'Die Nationalität und die Sprache. Die weibliche Form inglesa hat keinen Akzent.',
    },
  },
  {
    id: 'hablar', level: 2, es: 'hablar', pos: 'verb', syl: 'ha-*blar*',
    en: ['to speak', 'to talk'], de: ['sprechen', 'reden'],
    forms: ['hablo', 'hablas', 'habla', 'hablamos', 'hablan'],
    note: {
      en: 'Hablo means "I speak", hablas "you speak". The ending shows the person.',
      de: 'Hablo heißt „ich spreche“, hablas „du sprichst“. Die Endung zeigt die Person.',
    },
  },
  {
    id: 'hablas-espanol', level: 2, es: '¿hablas español?', pos: 'phrase',
    en: ['do you speak Spanish?'], de: ['sprichst du Spanisch?'],
    parts: [
      { es: 'hablas', en: 'you speak', de: 'du sprichst', person: 'tú', form: { en: 'tú form of hablar', de: 'tú-Form von hablar' } },
      { es: 'español', en: 'Spanish', de: 'Spanisch' },
    ],
    literal: { en: 'you-speak Spanish?', de: 'du-sprichst Spanisch?' },
    note: {
      en: 'Spanish needs no "do" for questions. The voice goes up at the end.',
      de: 'Wie im Deutschen ohne Hilfsverb. Die Stimme geht am Ende nach oben.',
    },
  },
  {
    id: 'un-poco', level: 2, es: 'un poco', pos: 'phrase',
    en: ['a little', 'a bit', 'a little bit'], de: ['ein bisschen', 'ein wenig'],
    parts: [
      { es: 'un', en: 'a', de: 'ein' },
      { es: 'poco', en: 'little', de: 'wenig' },
    ],
    literal: { en: 'a little', de: 'ein wenig' },
    note: {
      en: 'Before a noun it takes de: un poco de español.',
      de: 'Vor einem Nomen steht de: un poco de español.',
    },
  },
  {
    id: 'estoy-aprendiendo', level: 2, es: 'estoy aprendiendo español', pos: 'phrase',
    en: ['I am learning Spanish'], de: ['ich lerne gerade Spanisch', 'ich lerne Spanisch'],
    parts: [
      { es: 'estoy', en: 'I am', de: 'ich bin', person: 'yo', form: { en: 'yo form of estar', de: 'yo-Form von estar' } },
      { es: 'aprendiendo', en: 'learning', de: 'lernend', form: { en: 'the -ing form of aprender, to learn', de: 'Verlaufsform von aprender, lernen' } },
      { es: 'español', en: 'Spanish', de: 'Spanisch' },
    ],
    literal: { en: 'I-am learning Spanish', de: 'ich-bin lernend Spanisch' },
    note: {
      en: 'A sentence that makes people slow down and help. Learn it as one piece for now.',
      de: 'Ein Satz, nach dem die Leute langsamer sprechen und helfen. Lerne ihn vorerst als Ganzes.',
    },
  },
  {
    id: 'no-entiendo', level: 2, es: 'no entiendo', pos: 'phrase',
    en: ['I don\'t understand'], de: ['ich verstehe nicht'],
    parts: [
      { es: 'no', en: 'not', de: 'nicht' },
      { es: 'entiendo', en: 'I understand', de: 'ich verstehe', person: 'yo', form: { en: 'yo form of entender; the e becomes ie', de: 'yo-Form von entender; das e wird zu ie' } },
    ],
    literal: { en: 'not I-understand', de: 'nicht ich-verstehe' },
    note: {
      en: 'The most useful sentence for a beginner. Entiendo alone means "I understand".',
      de: 'Der nützlichste Satz für Anfänger. Entiendo allein heißt „ich verstehe“.',
    },
  },
  {
    id: 'mas-despacio', level: 2, es: 'más despacio', pos: 'phrase',
    en: ['more slowly', 'slower'], de: ['langsamer'],
    parts: [
      { es: 'más', en: 'more', de: 'mehr' },
      { es: 'despacio', en: 'slowly', de: 'langsam' },
    ],
    literal: { en: 'more slowly', de: 'mehr langsam' },
    note: {
      en: 'Add por favor to ask someone to slow down.',
      de: 'Mit por favor bittet man jemanden, langsamer zu sprechen.',
    },
  },
  {
    id: 'puedes-repetir', level: 2, es: '¿puedes repetir?', pos: 'phrase',
    en: ['can you repeat that?', 'can you repeat?', 'could you repeat that?', 'can you say that again?'],
    de: ['kannst du das wiederholen?'],
    parts: [
      { es: 'puedes', en: 'you can', de: 'du kannst', person: 'tú', form: { en: 'tú form of poder; the o becomes ue', de: 'tú-Form von poder; das o wird zu ue' } },
      { es: 'repetir', en: 'to repeat', de: 'wiederholen', form: { en: 'basic form of the verb', de: 'Grundform des Verbs' } },
    ],
    literal: { en: 'you-can repeat?', de: 'du-kannst wiederholen?' },
    note: {
      en: 'Asks someone to say it again.',
      de: 'Bittet jemanden, es noch einmal zu sagen.',
    },
  },
  {
    id: 'otra-vez', level: 2, es: 'otra vez', pos: 'phrase',
    en: ['again', 'once more', 'one more time'], de: ['noch einmal', 'nochmal'],
    parts: [
      { es: 'otra', en: 'another', de: 'eine andere', form: { en: 'feminine of otro, to match vez', de: 'weibliche Form von otro, passend zu vez' } },
      { es: 'vez', en: 'time, occasion', de: 'Mal', form: { en: 'la vez', de: 'la vez' } },
    ],
    literal: { en: 'another time', de: 'anderes Mal' },
    note: {
      en: 'You will hear it in every class.',
      de: 'Hört man in jedem Kurs.',
    },
  },
  {
    id: 'como-se-dice', level: 2, es: '¿cómo se dice …?', pos: 'phrase',
    en: ['how do you say …?'], de: ['wie sagt man …?'],
    parts: [
      { es: 'cómo', en: 'how', de: 'wie' },
      { es: 'se', en: 'one', de: 'man', form: { en: 'makes the verb impersonal', de: 'macht das Verb unpersönlich' } },
      { es: 'dice', en: 'says', de: 'sagt', form: { en: 'él/ella form of decir, to say', de: 'él/ella-Form von decir, sagen' } },
    ],
    literal: { en: 'how one says …?', de: 'wie man sagt …?' },
    note: {
      en: 'Lets you ask for a word you are missing. You can say the missing word in English.',
      de: 'Damit fragt man nach einem fehlenden Wort. Das fehlende Wort kann man auf Englisch sagen.',
    },
  },
  {
    id: 'que-significa', level: 2, es: '¿qué significa …?', pos: 'phrase',
    en: ['what does … mean?'], de: ['was bedeutet …?'],
    parts: [
      { es: 'qué', en: 'what', de: 'was' },
      { es: 'significa', en: 'means', de: 'bedeutet', form: { en: 'él/ella form of significar, to mean', de: 'él/ella-Form von significar, bedeuten' } },
    ],
    literal: { en: 'what means …?', de: 'was bedeutet …?' },
    note: {
      en: 'Asks for the meaning of a word you heard.',
      de: 'Fragt nach der Bedeutung eines Wortes, das man gehört hat.',
    },
  },
  {
    id: 'lo-siento', level: 2, es: 'lo siento', pos: 'phrase',
    en: ['I am sorry'], de: ['es tut mir leid', 'tut mir leid'],
    parts: [
      { es: 'lo', en: 'it', de: 'es' },
      { es: 'siento', en: 'I feel', de: 'ich fühle', person: 'yo', form: { en: 'yo form of sentir, to feel or regret; the e becomes ie', de: 'yo-Form von sentir, fühlen oder bedauern; das e wird zu ie' } },
    ],
    literal: { en: 'it I-feel', de: 'es ich-fühle' },
    note: {
      en: 'Expresses regret. Stronger than perdón.',
      de: 'Drückt Bedauern aus. Stärker als perdón.',
    },
  },
  {
    id: 'donde', level: 2, es: 'dónde', pos: 'question', syl: '*dón*-de',
    en: ['where?'], de: ['wo?'],
    note: {
      en: 'Asks for a place. A small word like de goes in front of it: ¿de dónde?, from where?',
      de: 'Fragt nach einem Ort. Ein kleines Wort wie de steht davor: ¿de dónde?, woher?',
    },
  },
  {
    id: 'quien', level: 2, es: 'quién', pos: 'question', syl: '*quién*',
    en: ['who?'], de: ['wer?'],
    forms: ['quiénes'],
    note: {
      en: 'Asks for a person: ¿quién es? For several people it is quiénes. With con in front: ¿con quién?, with whom? The u after q is silent.',
      de: 'Fragt nach einer Person: ¿quién es? Bei mehreren Personen heißt es quiénes. Mit con davor: ¿con quién?, mit wem? Das u nach q ist stumm.',
    },
  },
  {
    id: 'vivo-en', level: 2, es: 'vivo en …', pos: 'phrase',
    en: ['I live in …'], de: ['ich wohne in …', 'ich lebe in …'],
    parts: [
      { es: 'vivo', en: 'I live', de: 'ich wohne', person: 'yo', form: { en: 'yo form of vivir, to live', de: 'yo-Form von vivir, wohnen oder leben' } },
      { es: 'en', en: 'in', de: 'in' },
    ],
    literal: { en: 'I-live in …', de: 'ich-wohne in …' },
    note: {
      en: 'Says where you live. The v sounds like a b.',
      de: 'Sagt, wo man wohnt. Das v klingt wie ein b.',
    },
  },
  {
    id: 'en', level: 2, es: 'en', pos: 'preposition', syl: '*en*',
    en: ['in', 'on', 'at'], de: ['in', 'auf', 'an'],
    note: {
      en: 'Says where something is. It covers "in", "on" and often "at". For languages too: en alemán.',
      de: 'Gibt an, wo etwas ist. Es steht für „in“, „auf“ und oft „an“. Auch bei Sprachen: en alemán.',
    },
  },
  {
    id: 'aqui', level: 2, es: 'aquí', pos: 'adverb', syl: 'a-*quí*',
    en: ['here'], de: ['hier'],
    note: {
      en: 'The place where the speaker is.',
      de: 'Der Ort, an dem man gerade ist.',
    },
  },
  {
    id: 'el-pronoun', level: 2, es: 'él', pos: 'pronoun', syl: '*él*',
    en: ['he'], de: ['er'],
    note: {
      en: 'The accent separates it from el, "the".',
      de: 'Der Akzent unterscheidet es von el, dem Artikel.',
    },
  },
  {
    id: 'ella', level: 2, es: 'ella', pos: 'pronoun', syl: '*e*-lla',
    en: ['she'], de: ['sie'],
    note: {
      en: 'The ll sounds like the y in "yes".',
      de: 'Das ll klingt wie ein j.',
    },
  },
  {
    id: 'pero', level: 2, es: 'pero', pos: 'conjunction', syl: '*pe*-ro',
    en: ['but'], de: ['aber'],
    note: {
      en: 'Connects two statements that contrast. The single r is one quick tap of the tongue.',
      de: 'Verbindet zwei Aussagen, die im Gegensatz stehen. Das einfache r ist ein kurzer Zungenschlag.',
    },
  },
  {
    id: 'tambien', level: 2, es: 'también', pos: 'adverb', syl: 'tam-*bién*',
    en: ['also', 'too', 'as well'], de: ['auch'],
    note: {
      en: 'Usually placed before the verb: yo también soy de Alemania.',
      de: 'Steht meist vor dem Verb: yo también soy de Alemania.',
    },
  },

  // ── Level 3: Small talk ──────────────────────────────────────────────────
  {
    id: 'como-estas', level: 3, es: '¿cómo estás?', pos: 'phrase',
    en: ['how are you?'], de: ['wie geht es dir?', 'wie geht\'s dir?'],
    parts: [
      { es: 'cómo', en: 'how', de: 'wie' },
      { es: 'estás', en: 'you are', de: 'du bist', person: 'tú', form: { en: 'tú form of estar', de: 'tú-Form von estar' } },
    ],
    literal: { en: 'how you-are?', de: 'wie du-bist?' },
    note: {
      en: 'Asks how someone is feeling. A little more personal than ¿qué tal?.',
      de: 'Fragt, wie es jemandem geht. Etwas persönlicher als ¿qué tal?.',
    },
  },
  {
    id: 'estar', level: 3, es: 'estar', pos: 'verb', syl: 'es-*tar*',
    en: ['to be'], de: ['sein'],
    hint: { en: 'condition, location', de: 'Zustand, Ort' },
    forms: ['estoy', 'estás', 'está', 'estamos', 'están'],
    past: ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvieron'],
    note: {
      en: 'Used for how someone feels at the moment and for where something is. For what something is, use ser.',
      de: 'Dafür, wie es jemandem gerade geht und wo etwas ist. Für das, was etwas ist, nimmt man ser.',
    },
  },
  {
    id: 'cansado', level: 3, es: 'cansado', pos: 'adjective', syl: 'can-*sa*-do',
    en: ['tired'], de: ['müde'],
    feminine: 'cansada', forms: ['cansados', 'cansadas'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'Goes with estar: estoy cansado. A woman says cansada.',
      de: 'Steht mit estar: estoy cansado. Eine Frau sagt cansada.',
    },
  },
  {
    id: 'contento', level: 3, es: 'contento', pos: 'adjective', syl: 'con-*ten*-to',
    en: ['happy', 'glad', 'pleased'], de: ['zufrieden', 'froh'],
    feminine: 'contenta', forms: ['contentos', 'contentas'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'Happy at the moment. Goes with estar. A woman says contenta.',
      de: 'Im Moment froh. Steht mit estar. Eine Frau sagt contenta.',
    },
  },
  {
    id: 'mal', level: 3, es: 'mal', pos: 'adverb', syl: '*mal*',
    en: ['badly', 'bad', 'not well'], de: ['schlecht'],
    note: {
      en: 'The opposite of bien: estoy mal.',
      de: 'Das Gegenteil von bien: estoy mal.',
    },
  },
  {
    id: 'regular', level: 3, es: 'regular', pos: 'adjective', syl: 're-gu-*lar*',
    en: ['so-so', 'not great'], de: ['geht so', 'mittelmäßig'],
    note: {
      en: 'An honest answer to ¿qué tal? when things are neither good nor bad.',
      de: 'Eine ehrliche Antwort auf ¿qué tal?, wenn es weder gut noch schlecht läuft.',
    },
  },
  {
    id: 'mas-o-menos', level: 3, es: 'más o menos', pos: 'phrase',
    en: ['more or less'], de: ['mehr oder weniger', 'so lala'],
    parts: [
      { es: 'más', en: 'more', de: 'mehr' },
      { es: 'o', en: 'or', de: 'oder' },
      { es: 'menos', en: 'less', de: 'weniger' },
    ],
    literal: { en: 'more or less', de: 'mehr oder weniger' },
    note: {
      en: 'Works like in English, and also as an answer to ¿qué tal?.',
      de: 'Wie im Deutschen, und auch als Antwort auf ¿qué tal?.',
    },
  },
  {
    id: 'hoy', level: 3, es: 'hoy', pos: 'adverb', syl: '*hoy*',
    en: ['today'], de: ['heute'],
    note: {
      en: 'This day. The h is silent, so it sounds like "oy".',
      de: 'Der heutige Tag. Das h ist stumm, das Wort klingt also wie „oi“.',
    },
  },
  {
    id: 'el', level: 3, es: 'el', pos: 'article', syl: '*el*',
    en: ['the'], de: ['der', 'die', 'das'],
    feminine: 'la', forms: ['los', 'las'], accept: ['los', 'las'],
    hints: [{ en: 'día', de: 'día' }, { en: 'noche', de: 'noche' }],
    note: {
      en: 'The definite article. It is el for masculine and la for feminine nouns, los and las in the plural.',
      de: 'Der bestimmte Artikel: el bei männlichen, la bei weiblichen Nomen, los und las im Plural.',
    },
  },
  {
    id: 'un', level: 3, es: 'un', pos: 'article', syl: '*un*',
    en: ['a', 'an'], de: ['ein', 'eine'],
    feminine: 'una',
    hints: [{ en: 'día', de: 'día' }, { en: 'noche', de: 'noche' }],
    note: {
      en: 'The indefinite article. It is un for masculine and una for feminine nouns.',
      de: 'Der unbestimmte Artikel: un bei männlichen, una bei weiblichen Nomen.',
    },
  },
  {
    id: 'musica', level: 3, es: 'música', article: 'la', pos: 'noun', syl: '*mú*-si-ca',
    en: ['music'], de: ['Musik'],
    note: {
      en: 'Stressed on the first syllable, which is why it has an accent mark.',
      de: 'Auf der ersten Silbe betont, deshalb der Akzent.',
    },
  },
  {
    id: 'cancion', level: 3, es: 'canción', article: 'la', pos: 'noun', syl: 'can-*ción*',
    en: ['song'], de: ['Lied', 'Song'],
    forms: ['canciones'],
    note: {
      en: 'Nouns ending in -ción are feminine. English words in -tion often match: nación, información.',
      de: 'Nomen auf -ción sind weiblich. Deutsche Wörter auf -tion passen oft dazu: nación, información.',
    },
  },
  {
    id: 'fiesta', level: 3, es: 'fiesta', article: 'la', pos: 'noun', syl: '*fies*-ta',
    en: ['party'], de: ['Party', 'Fest', 'Feier'],
    forms: ['fiestas'],
    note: {
      en: 'A party, and also a public festival or holiday.',
      de: 'Eine Party, aber auch ein Volksfest oder Feiertag.',
    },
  },
  {
    id: 'me-gusta', level: 3, es: 'me gusta …', pos: 'phrase',
    en: ['I like …'], de: ['ich mag …', 'mir gefällt …'],
    parts: [
      { es: 'me', en: 'to me', de: 'mir' },
      { es: 'gusta', en: 'pleases', de: 'gefällt', form: { en: 'él/ella form of gustar, to please', de: 'él/ella-Form von gustar, gefallen' } },
    ],
    literal: { en: 'to-me pleases …', de: 'mir gefällt …' },
    note: {
      en: 'The thing you like is what does the pleasing. Followed by a noun with its article or by a verb: me gusta la música, me gusta bailar.',
      de: 'Gebaut wie „mir gefällt“. Danach folgt ein Nomen mit Artikel oder ein Verb: me gusta la música, me gusta bailar.',
    },
  },
  {
    id: 'te-gusta', level: 3, es: '¿te gusta …?', pos: 'phrase',
    en: ['do you like …?'], de: ['magst du …?', 'gefällt dir …?'],
    parts: [
      { es: 'te', en: 'to you', de: 'dir' },
      { es: 'gusta', en: 'pleases', de: 'gefällt', form: { en: 'él/ella form of gustar, to please', de: 'él/ella-Form von gustar, gefallen' } },
    ],
    literal: { en: 'to-you pleases …?', de: 'dir gefällt …?' },
    note: {
      en: 'The question to me gusta. Only me changes to te.',
      de: 'Die Frage zu me gusta. Nur me wird zu te.',
    },
  },
  {
    id: 'me-encanta', level: 3, es: 'me encanta …', pos: 'phrase',
    en: ['I love …'], de: ['ich liebe …', 'ich finde … toll'],
    hint: { en: 'things and activities', de: 'Dinge und Tätigkeiten' },
    parts: [
      { es: 'me', en: 'me', de: 'mich' },
      { es: 'encanta', en: 'delights', de: 'begeistert', form: { en: 'él/ella form of encantar, to delight', de: 'él/ella-Form von encantar, begeistern' } },
    ],
    literal: { en: 'me delights …', de: 'mich begeistert …' },
    note: {
      en: 'Stronger than me gusta, for things and activities. Not used for loving a person.',
      de: 'Stärker als me gusta, für Dinge und Tätigkeiten. Nicht für die Liebe zu einer Person.',
    },
  },
  {
    id: 'mucho', level: 3, es: 'mucho', pos: 'adverb', syl: '*mu*-cho',
    en: ['a lot', 'much', 'very much'], de: ['viel', 'sehr'],
    forms: ['mucha', 'muchos', 'muchas'],
    note: {
      en: 'Goes with verbs: me gusta mucho. With adjectives use muy.',
      de: 'Steht bei Verben: me gusta mucho. Bei Adjektiven nimmt man muy.',
    },
  },
  {
    id: 'este', level: 3, es: 'este', pos: 'adjective', syl: '*es*-te',
    en: ['this'], de: ['dieser', 'diese', 'dieses'],
    feminine: 'esta', forms: ['estos', 'estas'],
    hints: [{ en: 'el día', de: 'el día' }, { en: 'la noche', de: 'la noche' }],
    note: {
      en: 'Points at something near you. It is este for masculine and esta for feminine nouns: esta canción.',
      de: 'Zeigt auf etwas in der Nähe: este bei männlichen, esta bei weiblichen Nomen: esta canción.',
    },
  },
  {
    id: 'bailar', level: 3, es: 'bailar', pos: 'verb', syl: 'bai-*lar*',
    en: ['to dance'], de: ['tanzen'],
    forms: ['bailo', 'bailas', 'baila', 'bailamos', 'bailan'],
    note: {
      en: 'Bailo means "I dance", bailas "you dance".',
      de: 'Bailo heißt „ich tanze“, bailas „du tanzt“.',
    },
  },
  {
    id: 'salsa', level: 3, es: 'salsa', article: 'la', pos: 'noun', syl: '*sal*-sa',
    en: ['salsa'], de: ['Salsa'],
    note: {
      en: 'The music and the dance. The word also means "sauce".',
      de: 'Die Musik und der Tanz. Das Wort bedeutet auch „Soße“.',
    },
  },
  {
    id: 'bueno', level: 3, es: 'bueno', pos: 'adjective', syl: '*bue*-no',
    en: ['good'], de: ['gut'],
    hint: { en: 'describes a thing or person', de: 'beschreibt eine Sache oder Person' },
    feminine: 'buena', forms: ['buenos', 'buenas', 'buen'],
    hints: [{ en: 'el día', de: 'el día' }, { en: 'la canción', de: 'la canción' }],
    note: {
      en: 'Describes a noun: la música es buena. Before a masculine noun it shortens to buen: un buen día.',
      de: 'Beschreibt ein Nomen: la música es buena. Vor einem männlichen Nomen wird es zu buen: un buen día.',
    },
  },
  {
    id: 'bonito', level: 3, es: 'bonito', pos: 'adjective', syl: 'bo-*ni*-to',
    en: ['pretty', 'nice', 'beautiful', 'lovely'], de: ['schön', 'hübsch'],
    feminine: 'bonita', forms: ['bonitos', 'bonitas'],
    hints: [{ en: 'el día', de: 'el día' }, { en: 'la canción', de: 'la canción' }],
    note: {
      en: 'For things, places, songs. The ending follows the noun: una canción bonita.',
      de: 'Für Dinge, Orte, Lieder. Die Endung richtet sich nach dem Nomen: una canción bonita.',
    },
  },
  {
    id: 'genial', level: 3, es: 'genial', pos: 'adjective', syl: 'ge-*nial*',
    en: ['great', 'brilliant', 'awesome'], de: ['toll', 'super', 'genial'],
    note: {
      en: 'Strong praise. The g before e sounds like the ch in Scottish "loch".',
      de: 'Starkes Lob. Das g vor e klingt wie das deutsche ch in „Bach“.',
    },
  },
  {
    id: 'que-bien', level: 3, es: '¡qué bien!', pos: 'phrase',
    en: ['how nice!', 'great!', 'how good!'], de: ['wie schön!', 'super!'],
    parts: [
      { es: 'qué', en: 'how', de: 'wie', form: { en: 'in exclamations', de: 'in Ausrufen' } },
      { es: 'bien', en: 'well', de: 'gut' },
    ],
    literal: { en: 'how well!', de: 'wie gut!' },
    note: {
      en: 'A happy reaction to good news. Qué plus a describing word makes an exclamation.',
      de: 'Eine freudige Reaktion auf gute Nachrichten. Qué mit einem beschreibenden Wort ergibt einen Ausruf.',
    },
  },
  {
    id: 'verdad', level: 3, es: '¿verdad?', pos: 'expression', syl: 'ver-*dad*',
    en: ['right?', 'isn\'t it?'], de: ['nicht wahr?', 'oder?'],
    note: {
      en: 'Added to the end of a statement to ask for agreement. Verdad means "truth".',
      de: 'Hängt man an eine Aussage, um Zustimmung zu erfragen. Verdad heißt „Wahrheit“.',
    },
  },
  {
    id: 'noche', level: 3, es: 'noche', article: 'la', pos: 'noun', syl: '*no*-che',
    en: ['night', 'evening'], de: ['Nacht', 'Abend'],
    forms: ['noches'],
    note: {
      en: 'The time after dark. Esta noche means "tonight".',
      de: 'Die Zeit nach Einbruch der Dunkelheit. Esta noche heißt „heute Abend“.',
    },
  },
  {
    id: 'dia', level: 3, es: 'día', article: 'el', pos: 'noun', syl: '*dí*-a',
    en: ['day'], de: ['Tag'],
    forms: ['días'],
    note: {
      en: 'Masculine although it ends in -a: el día.',
      de: 'Männlich, obwohl es auf -a endet: el día.',
    },
  },
  {
    id: 'o', level: 3, es: 'o', pos: 'conjunction', syl: '*o*',
    en: ['or'], de: ['oder'],
    note: {
      en: 'Offers a choice: ¿salsa o bachata?',
      de: 'Stellt zur Wahl: ¿salsa o bachata?',
    },
  },
  {
    id: 'por-que', level: 3, es: '¿por qué?', pos: 'phrase',
    en: ['why?'], de: ['warum?'],
    parts: [
      { es: 'por', en: 'for, because of', de: 'für, wegen' },
      { es: 'qué', en: 'what', de: 'was' },
    ],
    literal: { en: 'for what?', de: 'für was?' },
    note: {
      en: 'Two words with an accent in the question, one word without in the answer: porque.',
      de: 'Zwei Wörter mit Akzent in der Frage, ein Wort ohne in der Antwort: porque.',
    },
  },
  {
    id: 'porque', level: 3, es: 'porque', pos: 'conjunction', syl: '*por*-que',
    en: ['because'], de: ['weil'],
    note: {
      en: 'Gives the reason. Stressed on the first syllable, unlike the question ¿por qué?',
      de: 'Nennt den Grund. Auf der ersten Silbe betont, anders als die Frage ¿por qué?',
    },
  },

  // ── Level 4: Numbers and time ────────────────────────────────────────────────
  {
    id: 'uno', level: 4, es: 'uno', pos: 'number', syl: '*u*-no',
    en: ['one'], de: ['eins'],
    note: {
      en: 'Before a masculine noun it shortens to un, before a feminine one it is una: un amigo, una amiga.',
      de: 'Vor einem männlichen Nomen wird es zu un, vor einem weiblichen zu una: un amigo, una amiga.',
    },
  },
  {
    id: 'dos', level: 4, es: 'dos', pos: 'number', syl: '*dos*',
    en: ['two'], de: ['zwei'],
    note: {
      en: 'Like all numbers from two on, it does not change with the noun.',
      de: 'Wie alle Zahlen ab zwei bleibt sie unverändert.',
    },
  },
  {
    id: 'tres', level: 4, es: 'tres', pos: 'number', syl: '*tres*',
    en: ['three'], de: ['drei'],
    note: {
      en: 'The r is a single quick tap of the tongue.',
      de: 'Das r ist ein kurzer Zungenschlag.',
    },
  },
  {
    id: 'cuatro', level: 4, es: 'cuatro', pos: 'number', syl: '*cua*-tro',
    en: ['four'], de: ['vier'],
    note: {
      en: 'The u glides into the a: it sounds like "kwa".',
      de: 'Das u gleitet ins a: Es klingt wie „kwa“.',
    },
  },
  {
    id: 'cinco', level: 4, es: 'cinco', pos: 'number', syl: '*cin*-co',
    en: ['five'], de: ['fünf'],
    note: {
      en: 'The first c sounds like s, the second like k. In salsa the count often starts again here.',
      de: 'Das erste c klingt wie s, das zweite wie k. Im Salsa beginnt hier oft der zweite Teil des Zählens.',
    },
  },
  {
    id: 'seis', level: 4, es: 'seis', pos: 'number', syl: '*seis*',
    en: ['six'], de: ['sechs'],
    note: {
      en: 'One syllable: the e and the i are spoken together.',
      de: 'Eine Silbe: e und i werden zusammen gesprochen.',
    },
  },
  {
    id: 'siete', level: 4, es: 'siete', pos: 'number', syl: '*sie*-te',
    en: ['seven'], de: ['sieben'],
    note: {
      en: 'The i glides into the e: "sye-te".',
      de: 'Das i gleitet ins e: „sje-te“.',
    },
  },
  {
    id: 'ocho', level: 4, es: 'ocho', pos: 'number', syl: '*o*-cho',
    en: ['eight'], de: ['acht'],
    note: {
      en: 'The ch sounds like in "cheese". Dancers count in eights.',
      de: 'Das ch klingt wie tsch. Tänzer zählen in Achtern.',
    },
  },
  {
    id: 'nueve', level: 4, es: 'nueve', pos: 'number', syl: '*nue*-ve',
    en: ['nine'], de: ['neun'],
    note: {
      en: 'The v sounds like a b.',
      de: 'Das v klingt wie ein b.',
    },
  },
  {
    id: 'diez', level: 4, es: 'diez', pos: 'number', syl: '*diez*',
    en: ['ten'], de: ['zehn'],
    note: {
      en: 'The z sounds like s.',
      de: 'Das z klingt wie ein scharfes s.',
    },
  },
  {
    id: 'once', level: 4, es: 'once', pos: 'number', syl: '*on*-ce',
    en: ['eleven'], de: ['elf'],
    note: {
      en: 'Two syllables: on-ce.',
      de: 'Zwei Silben: on-ce.',
    },
  },
  {
    id: 'doce', level: 4, es: 'doce', pos: 'number', syl: '*do*-ce',
    en: ['twelve'], de: ['zwölf'],
    note: {
      en: 'Enough numbers to read a clock.',
      de: 'Genug Zahlen, um die Uhr zu lesen.',
    },
  },
  {
    id: 'numero', level: 4, es: 'número', article: 'el', pos: 'noun', syl: '*nú*-me-ro',
    en: ['number'], de: ['Zahl', 'Nummer'],
    forms: ['números'],
    note: {
      en: 'Stressed on the first syllable, shown by the accent. Also a phone number.',
      de: 'Auf der ersten Silbe betont, das zeigt der Akzent. Auch eine Telefonnummer.',
    },
  },
  {
    id: 'hora', level: 4, es: 'hora', article: 'la', pos: 'noun', syl: '*ho*-ra',
    en: ['hour', 'time'], de: ['Stunde', 'Uhrzeit'],
    forms: ['horas'],
    note: {
      en: 'An hour, and the time on the clock. The h is silent.',
      de: 'Eine Stunde, und die Uhrzeit. Das h ist stumm.',
    },
  },
  {
    id: 'que-hora-es', level: 4, es: '¿qué hora es?', pos: 'phrase',
    en: ['what time is it?'], de: ['wie spät ist es?', 'wie viel Uhr ist es?'],
    parts: [
      { es: 'qué', en: 'what', de: 'was' },
      { es: 'hora', en: 'hour', de: 'Stunde', form: { en: 'la hora', de: 'la hora' } },
      { es: 'es', en: 'is', de: 'ist', form: { en: 'él/ella form of ser', de: 'él/ella-Form von ser' } },
    ],
    literal: { en: 'what hour is?', de: 'welche Stunde ist?' },
    note: {
      en: 'The usual way to ask for the time.',
      de: 'Die übliche Frage nach der Uhrzeit.',
    },
  },
  {
    id: 'son-las', level: 4, es: 'son las …', pos: 'phrase',
    en: ['it is … o\'clock'], de: ['es ist … Uhr'],
    parts: [
      { es: 'son', en: 'they are', de: 'sie sind', form: { en: 'ellos form of ser', de: 'ellos-Form von ser' } },
      { es: 'las', en: 'the', de: 'die', form: { en: 'feminine plural of el, for las horas', de: 'weibliche Mehrzahl von el, für las horas' } },
    ],
    literal: { en: 'they-are the …', de: 'sie-sind die …' },
    note: {
      en: 'Says the time from two o\'clock on. The hours are counted as a plural: son las tres. For one o\'clock it is es la una.',
      de: 'Nennt die Uhrzeit ab zwei Uhr. Die Stunden stehen in der Mehrzahl: son las tres. Für ein Uhr heißt es es la una.',
    },
  },
  {
    id: 'a-que-hora', level: 4, es: '¿a qué hora?', pos: 'phrase',
    en: ['at what time?', 'what time?'], de: ['um wie viel Uhr?'],
    parts: [
      { es: 'a', en: 'at', de: 'um' },
      { es: 'qué', en: 'what', de: 'welche' },
      { es: 'hora', en: 'hour', de: 'Stunde' },
    ],
    literal: { en: 'at what hour?', de: 'um welche Stunde?' },
    note: {
      en: 'Asks when something happens. The small word a comes first.',
      de: 'Fragt, wann etwas stattfindet. Das kleine Wort a steht am Anfang.',
    },
  },
  {
    id: 'a-las', level: 4, es: 'a las …', pos: 'phrase',
    en: ['at … o\'clock'], de: ['um … Uhr'],
    parts: [
      { es: 'a', en: 'at', de: 'um' },
      { es: 'las', en: 'the', de: 'die', form: { en: 'for las horas', de: 'für las horas' } },
    ],
    literal: { en: 'at the …', de: 'um die …' },
    note: {
      en: 'Says when something happens: a las ocho. For one o\'clock it is a la una.',
      de: 'Sagt, wann etwas stattfindet: a las ocho. Für ein Uhr heißt es a la una.',
    },
  },
  {
    id: 'y-media', level: 4, es: 'y media', pos: 'phrase',
    en: ['half past'], de: ['halb', 'und eine halbe'],
    parts: [
      { es: 'y', en: 'and', de: 'und' },
      { es: 'media', en: 'half', de: 'halb', form: { en: 'feminine of medio, for la hora', de: 'weibliche Form von medio, für la hora' } },
    ],
    literal: { en: 'and half', de: 'und halb' },
    note: {
      en: 'Comes after the hour and adds half an hour: las ocho y media is half past eight. German counts towards the next hour, Spanish adds to the last one.',
      de: 'Steht nach der Stunde und fügt eine halbe hinzu: las ocho y media ist halb neun. Das Deutsche zählt zur nächsten Stunde, das Spanische zur letzten dazu.',
    },
  },
  {
    id: 'clase', level: 4, es: 'clase', article: 'la', pos: 'noun', syl: '*cla*-se',
    en: ['class', 'lesson'], de: ['Kurs', 'Unterricht', 'Stunde'],
    forms: ['clases'],
    note: {
      en: 'A lesson or a course: la clase de salsa.',
      de: 'Eine Unterrichtsstunde oder ein Kurs: la clase de salsa.',
    },
  },
  {
    id: 'empezar', level: 4, es: 'empezar', pos: 'verb', syl: 'em-pe-*zar*',
    en: ['to start', 'to begin'], de: ['anfangen', 'beginnen'],
    forms: ['empiezo', 'empiezas', 'empieza', 'empezamos', 'empiezan'],
    note: {
      en: 'The e of the stem becomes ie when it is stressed: empieza, it starts.',
      de: 'Das e im Stamm wird zu ie, wenn es betont ist: empieza, es beginnt.',
    },
  },
  {
    id: 'cuando', level: 4, es: 'cuándo', pos: 'question', syl: '*cuán*-do',
    en: ['when?'], de: ['wann?'],
    note: {
      en: 'Asks for a time or a day.',
      de: 'Fragt nach einer Zeit oder einem Tag.',
    },
  },
  {
    id: 'ahora', level: 4, es: 'ahora', pos: 'adverb', syl: 'a-*ho*-ra',
    en: ['now'], de: ['jetzt'],
    note: {
      en: 'This moment. The h is silent: a-o-ra.',
      de: 'Dieser Moment. Das h ist stumm: a-o-ra.',
    },
  },
  {
    id: 'manana', level: 4, es: 'mañana', pos: 'adverb', syl: 'ma-*ña*-na',
    en: ['tomorrow'], de: ['morgen'],
    note: {
      en: 'The day after today. With an article, la mañana, it means "the morning".',
      de: 'Der Tag nach heute. Mit Artikel, la mañana, bedeutet es „der Morgen“.',
    },
  },
  {
    id: 'semana', level: 4, es: 'semana', article: 'la', pos: 'noun', syl: 'se-*ma*-na',
    en: ['week'], de: ['Woche'],
    forms: ['semanas'],
    note: {
      en: 'Seven days. Esta semana is "this week".',
      de: 'Sieben Tage. Esta semana heißt „diese Woche“.',
    },
  },
  {
    id: 'lunes', level: 4, es: 'lunes', article: 'el', pos: 'noun', syl: '*lu*-nes',
    en: ['Monday'], de: ['Montag'],
    note: {
      en: 'Days are written with a small letter. El lunes means "on Monday", los lunes "on Mondays".',
      de: 'Tage schreibt man klein. El lunes heißt „am Montag“, los lunes „montags“.',
    },
  },
  {
    id: 'martes', level: 4, es: 'martes', article: 'el', pos: 'noun', syl: '*mar*-tes',
    en: ['Tuesday'], de: ['Dienstag'],
    note: {
      en: 'Like lunes, it has the same form in the plural: los martes.',
      de: 'Wie lunes bleibt es in der Mehrzahl gleich: los martes.',
    },
  },
  {
    id: 'miercoles', level: 4, es: 'miércoles', article: 'el', pos: 'noun', syl: '*miér*-co-les',
    en: ['Wednesday'], de: ['Mittwoch'],
    note: {
      en: 'Stressed on the first syllable, shown by the accent.',
      de: 'Auf der ersten Silbe betont, das zeigt der Akzent.',
    },
  },
  {
    id: 'jueves', level: 4, es: 'jueves', article: 'el', pos: 'noun', syl: '*jue*-ves',
    en: ['Thursday'], de: ['Donnerstag'],
    note: {
      en: 'The j sounds like the ch in Scottish "loch".',
      de: 'Das j klingt wie das ch in „Bach“.',
    },
  },
  {
    id: 'viernes', level: 4, es: 'viernes', article: 'el', pos: 'noun', syl: '*vier*-nes',
    en: ['Friday'], de: ['Freitag'],
    note: {
      en: 'The v sounds like a b.',
      de: 'Das v klingt wie ein b.',
    },
  },
  {
    id: 'sabado', level: 4, es: 'sábado', article: 'el', pos: 'noun', syl: '*sá*-ba-do',
    en: ['Saturday'], de: ['Samstag'],
    forms: ['sábados'],
    note: {
      en: 'The plural adds an s: los sábados.',
      de: 'Die Mehrzahl bekommt ein s: los sábados.',
    },
  },
  {
    id: 'domingo', level: 4, es: 'domingo', article: 'el', pos: 'noun', syl: 'do-*min*-go',
    en: ['Sunday'], de: ['Sonntag'],
    forms: ['domingos'],
    note: {
      en: 'The last day of the week in the Spanish calendar, which starts on Monday.',
      de: 'Der letzte Tag der Woche im spanischen Kalender, der am Montag beginnt.',
    },
  },

  // ── Level 5: Family and friends ──────────────────────────────────────────────
  {
    id: 'familia', level: 5, es: 'familia', article: 'la', pos: 'noun', syl: 'fa-*mi*-lia',
    en: ['family'], de: ['Familie'],
    forms: ['familias'],
    note: {
      en: 'Singular in Spanish, as in German: mi familia es de España.',
      de: 'Steht in der Einzahl, wie im Deutschen: mi familia es de España.',
    },
  },
  {
    id: 'madre', level: 5, es: 'madre', article: 'la', pos: 'noun', syl: '*ma*-dre',
    en: ['mother'], de: ['Mutter'],
    forms: ['madres'],
    note: {
      en: 'Mamá is the everyday word, like "mum".',
      de: 'Mamá ist das Alltagswort, wie „Mama“.',
    },
  },
  {
    id: 'padre', level: 5, es: 'padre', article: 'el', pos: 'noun', syl: '*pa*-dre',
    en: ['father'], de: ['Vater'],
    forms: ['padres'],
    note: {
      en: 'The plural los padres means "the parents". Papá is the everyday word.',
      de: 'Die Mehrzahl los padres heißt „die Eltern“. Papá ist das Alltagswort.',
    },
  },
  {
    id: 'hermano', level: 5, es: 'hermano', article: 'el', pos: 'noun', syl: 'her-*ma*-no',
    en: ['brother / sister'], de: ['Bruder / Schwester'],
    feminine: 'hermana', forms: ['hermanos', 'hermanas'],
    note: {
      en: 'El hermano is a brother, la hermana a sister. Los hermanos can mean brothers, or brothers and sisters together.',
      de: 'El hermano ist ein Bruder, la hermana eine Schwester. Los hermanos kann Brüder oder Geschwister bedeuten.',
    },
  },
  {
    id: 'hijo', level: 5, es: 'hijo', article: 'el', pos: 'noun', syl: '*hi*-jo',
    en: ['son / daughter'], de: ['Sohn / Tochter'],
    feminine: 'hija', forms: ['hijos', 'hijas'],
    note: {
      en: 'El hijo is a son, la hija a daughter. Los hijos are the children of a family. The h is silent and the j sounds like the ch in "loch".',
      de: 'El hijo ist ein Sohn, la hija eine Tochter. Los hijos sind die Kinder einer Familie. Das h ist stumm, das j klingt wie das ch in „Bach“.',
    },
  },
  {
    id: 'abuelo', level: 5, es: 'abuelo', article: 'el', pos: 'noun', syl: 'a-*bue*-lo',
    en: ['grandfather / grandmother'], de: ['Großvater / Großmutter'],
    feminine: 'abuela', forms: ['abuelos', 'abuelas'],
    note: {
      en: 'El abuelo is a grandfather, la abuela a grandmother. Los abuelos are the grandparents.',
      de: 'El abuelo ist ein Großvater, la abuela eine Großmutter. Los abuelos sind die Großeltern.',
    },
  },
  {
    id: 'novio', level: 5, es: 'novio', article: 'el', pos: 'noun', syl: '*no*-vio',
    en: ['boyfriend / girlfriend'], de: ['fester Freund / feste Freundin'],
    hint: { en: 'in a relationship', de: 'in einer Beziehung' },
    feminine: 'novia', forms: ['novios', 'novias'],
    note: {
      en: 'The person you are in a relationship with: el novio, la novia. A friend without romance is un amigo.',
      de: 'Die Person, mit der man zusammen ist: el novio, la novia. Ein Freund ohne Romantik ist un amigo.',
    },
  },
  {
    id: 'pareja', level: 5, es: 'pareja', article: 'la', pos: 'noun', syl: 'pa-*re*-ja',
    en: ['partner', 'couple'], de: ['Partner', 'Partnerin', 'Paar'],
    forms: ['parejas'],
    note: {
      en: 'A partner in life or in dance, and also the couple. Always la pareja, for a man too.',
      de: 'Ein Partner im Leben oder beim Tanzen, und auch das Paar. Immer la pareja, auch für einen Mann.',
    },
  },
  {
    id: 'hombre', level: 5, es: 'hombre', article: 'el', pos: 'noun', syl: '*hom*-bre',
    en: ['man'], de: ['Mann'],
    forms: ['hombres'],
    note: {
      en: 'An adult man. The h is silent.',
      de: 'Ein erwachsener Mann. Das h ist stumm.',
    },
  },
  {
    id: 'mujer', level: 5, es: 'mujer', article: 'la', pos: 'noun', syl: 'mu-*jer*',
    en: ['woman'], de: ['Frau'],
    forms: ['mujeres'],
    note: {
      en: 'An adult woman. Stressed on the last syllable.',
      de: 'Eine erwachsene Frau. Auf der letzten Silbe betont.',
    },
  },
  {
    id: 'chico', level: 5, es: 'chico', article: 'el', pos: 'noun', syl: '*chi*-co',
    en: ['boy / girl', 'guy / girl'], de: ['Junge / Mädchen', 'Typ / Mädchen'],
    feminine: 'chica', forms: ['chicos', 'chicas'],
    note: {
      en: 'Casual word for a young person: el chico, la chica. Teachers often call the class chicos.',
      de: 'Lockeres Wort für einen jungen Menschen: el chico, la chica. Lehrer sprechen die Gruppe oft mit chicos an.',
    },
  },
  {
    id: 'persona', level: 5, es: 'persona', article: 'la', pos: 'noun', syl: 'per-*so*-na',
    en: ['person'], de: ['Person', 'Mensch'],
    forms: ['personas'],
    note: {
      en: 'Always la persona, for a man too.',
      de: 'Immer la persona, auch für einen Mann.',
    },
  },
  {
    id: 'profesor', level: 5, es: 'profesor', article: 'el', pos: 'noun', syl: 'pro-fe-*sor*',
    en: ['teacher'], de: ['Lehrer / Lehrerin'],
    feminine: 'profesora', forms: ['profesores', 'profesoras'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'El profesor, la profesora. Stressed on the last syllable. Short and casual: el profe, la profe.',
      de: 'El profesor, la profesora. Auf der letzten Silbe betont. Kurz und locker: el profe, la profe.',
    },
  },
  {
    id: 'mi', level: 5, es: 'mi', pos: 'possessive', syl: '*mi*',
    en: ['my'], de: ['mein', 'meine'],
    forms: ['mis'],
    note: {
      en: 'Shows that something belongs to me. Before a plural noun it becomes mis: mis amigos.',
      de: 'Zeigt, dass etwas mir gehört. Vor einem Nomen in der Mehrzahl wird es zu mis: mis amigos.',
    },
  },
  {
    id: 'tu-your', level: 5, es: 'tu', pos: 'possessive', syl: '*tu*',
    en: ['your'], de: ['dein', 'deine'],
    forms: ['tus'],
    note: {
      en: 'Belongs to the person you call tú. Without an accent, unlike tú, "you". Plural: tus.',
      de: 'Gehört der Person, die man mit tú anspricht. Ohne Akzent, anders als tú, „du“. Mehrzahl: tus.',
    },
  },
  {
    id: 'su', level: 5, es: 'su', pos: 'possessive', syl: '*su*',
    en: ['his', 'her', 'their'], de: ['sein', 'ihr'],
    forms: ['sus'],
    note: {
      en: 'One word for his, her, its and their. Who is meant comes from the context. Plural: sus.',
      de: 'Ein Wort für sein und ihr. Wer gemeint ist, ergibt sich aus dem Zusammenhang. Mehrzahl: sus.',
    },
  },
  {
    id: 'se-llama', level: 5, es: 'se llama …', pos: 'phrase',
    en: ['his name is …', 'her name is …'], de: ['er heißt …', 'sie heißt …'],
    parts: [
      { es: 'se', en: 'himself, herself', de: 'sich', form: { en: 'goes with él and ella', de: 'gehört zu él und ella' } },
      { es: 'llama', en: 'he or she calls', de: 'er oder sie nennt', form: { en: 'él/ella form of llamar', de: 'él/ella-Form von llamar' } },
    ],
    literal: { en: 'himself he-calls …', de: 'sich er-nennt …' },
    note: {
      en: 'The same pattern as me llamo, for another person.',
      de: 'Dasselbe Muster wie me llamo, für eine andere Person.',
    },
  },
  {
    id: 'como-se-llama', level: 5, es: '¿cómo se llama?', pos: 'phrase',
    en: ['what is his name?', 'what is her name?'], de: ['wie heißt er?', 'wie heißt sie?'],
    parts: [
      { es: 'cómo', en: 'how', de: 'wie' },
      { es: 'se', en: 'himself, herself', de: 'sich' },
      { es: 'llama', en: 'he or she calls', de: 'er oder sie nennt', form: { en: 'él/ella form of llamar', de: 'él/ella-Form von llamar' } },
    ],
    literal: { en: 'how himself he-calls?', de: 'wie sich er-nennt?' },
    note: {
      en: 'Asks for the name of another person. Add who you mean: ¿cómo se llama tu hermano?',
      de: 'Fragt nach dem Namen einer anderen Person. Wen man meint, hängt man an: ¿cómo se llama tu hermano?',
    },
  },
  {
    id: 'cual', level: 5, es: 'cuál', pos: 'question', syl: '*cuál*',
    en: ['which?', 'which one?'], de: ['welcher?', 'welche?', 'welches?'],
    forms: ['cuáles'],
    note: {
      en: 'Picks one out of several: ¿cuál es tu hermano?, which one is your brother? Before es it often stands where English says "what": ¿cuál es tu número?, what is your number? Plural: cuáles.',
      de: 'Wählt eines aus mehreren aus: ¿cuál es tu hermano?, welcher ist dein Bruder? Vor es steht es oft, wo das Deutsche „wie“ oder „was“ sagt: ¿cuál es tu número?, wie ist deine Nummer? Mehrzahl: cuáles.',
    },
  },
  {
    id: 'este-es', level: 5, es: 'este es …', pos: 'phrase',
    en: ['this is …'], de: ['das ist …'],
    parts: [
      { es: 'este', en: 'this', de: 'dieser', form: { en: 'esta for a woman', de: 'esta bei einer Frau' } },
      { es: 'es', en: 'is', de: 'ist', form: { en: 'él/ella form of ser', de: 'él/ella-Form von ser' } },
    ],
    literal: { en: 'this is …', de: 'dieser ist …' },
    hint: { en: 'a man', de: 'ein Mann' }, other: { es: 'esta es …', hint: { en: 'a woman', de: 'eine Frau' } },
    note: {
      en: 'How you introduce someone. For a woman it is esta es: esta es mi hermana.',
      de: 'So stellt man jemanden vor. Bei einer Frau heißt es esta es: esta es mi hermana.',
    },
  },
  {
    id: 'tener', level: 5, es: 'tener', pos: 'verb', syl: 'te-*ner*',
    en: ['to have'], de: ['haben'],
    hint: { en: 'to own something', de: 'etwas besitzen' },
    forms: ['tengo', 'tienes', 'tiene', 'tenemos', 'tienen'],
    past: ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvieron'],
    note: {
      en: 'To have or own something. The yo form is irregular, tengo, and the e becomes ie in tienes, tiene, tienen.',
      de: 'Etwas haben oder besitzen. Die yo-Form ist unregelmäßig, tengo, und das e wird zu ie in tienes, tiene, tienen.',
    },
  },
  {
    id: 'con', level: 5, es: 'con', pos: 'preposition', syl: '*con*',
    en: ['with'], de: ['mit'],
    note: {
      en: 'Links people or things that belong together: bailo con mi pareja.',
      de: 'Verbindet Personen oder Dinge, die zusammengehören: bailo con mi pareja.',
    },
  },
  {
    id: 'nosotros', level: 5, es: 'nosotros', pos: 'pronoun', syl: 'no-*so*-tros',
    en: ['we'], de: ['wir'],
    feminine: 'nosotras',
    hints: [{ en: 'at least one man', de: 'mindestens ein Mann' }, { en: 'only women', de: 'nur Frauen' }],
    note: {
      en: 'A group that includes the speaker. A group of women only says nosotras. Usually left out, because the verb shows it.',
      de: 'Eine Gruppe mit der sprechenden Person. Eine Gruppe nur aus Frauen sagt nosotras. Meist weggelassen, weil das Verb es zeigt.',
    },
  },
  {
    id: 'ellos', level: 5, es: 'ellos', pos: 'pronoun', syl: '*e*-llos',
    en: ['they'], de: ['sie'],
    hint: { en: 'several people', de: 'mehrere Personen' },
    feminine: 'ellas',
    hints: [{ en: 'at least one man', de: 'mindestens ein Mann' }, { en: 'only women', de: 'nur Frauen' }],
    note: {
      en: 'Several people. A group of women only is ellas. The ll sounds like the y in "yes".',
      de: 'Mehrere Personen. Eine Gruppe nur aus Frauen ist ellas. Das ll klingt wie ein j.',
    },
  },
  {
    id: 'todos', level: 5, es: 'todos', pos: 'pronoun', syl: '*to*-dos',
    en: ['everyone', 'everybody', 'all'], de: ['alle'],
    feminine: 'todas', forms: ['todo', 'toda'],
    hints: [{ en: 'at least one man', de: 'mindestens ein Mann' }, { en: 'only women', de: 'nur Frauen' }],
    note: {
      en: 'All the people of a group. Todas for a group of women only.',
      de: 'Alle Personen einer Gruppe. Todas bei einer Gruppe nur aus Frauen.',
    },
  },
  {
    id: 'simpatico', level: 5, es: 'simpático', pos: 'adjective', syl: 'sim-*pá*-ti-co',
    en: ['nice', 'friendly', 'likeable'], de: ['nett', 'sympathisch'],
    feminine: 'simpática', forms: ['simpáticos', 'simpáticas'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'Describes a pleasant person. Not the same as English "sympathetic".',
      de: 'Beschreibt einen angenehmen Menschen.',
    },
  },
  {
    id: 'divertido', level: 5, es: 'divertido', pos: 'adjective', syl: 'di-ver-*ti*-do',
    en: ['fun', 'funny', 'entertaining'], de: ['lustig', 'unterhaltsam'],
    feminine: 'divertida', forms: ['divertidos', 'divertidas'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'For people and things that are fun: una clase divertida.',
      de: 'Für Menschen und Dinge, die Spaß machen: una clase divertida.',
    },
  },
  {
    id: 'alto', level: 5, es: 'alto', pos: 'adjective', syl: '*al*-to',
    en: ['tall', 'high'], de: ['groß', 'hoch'],
    feminine: 'alta', forms: ['altos', 'altas'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'For a tall person. Also "high" and, for music, "loud".',
      de: 'Für einen großen Menschen. Auch „hoch“ und, bei Musik, „laut“.',
    },
  },
  {
    id: 'guapo', level: 5, es: 'guapo', pos: 'adjective', syl: '*gua*-po',
    en: ['good-looking', 'handsome'], de: ['gut aussehend', 'hübsch'],
    feminine: 'guapa', forms: ['guapos', 'guapas'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'For an attractive person. The u glides into the a: "gwa-po".',
      de: 'Für einen attraktiven Menschen. Das u gleitet ins a: „gwa-po“.',
    },
  },
  {
    id: 'joven', level: 5, es: 'joven', pos: 'adjective', syl: '*jo*-ven',
    en: ['young'], de: ['jung'],
    forms: ['jóvenes'],
    note: {
      en: 'The same form for men and women. Plural: jóvenes.',
      de: 'Dieselbe Form für Männer und Frauen. Mehrzahl: jóvenes.',
    },
  },
  {
    id: 'nuevo', level: 5, es: 'nuevo', pos: 'adjective', syl: '*nue*-vo',
    en: ['new'], de: ['neu'],
    feminine: 'nueva', forms: ['nuevos', 'nuevas'],
    hints: [{ en: 'el número', de: 'el número' }, { en: 'la clase', de: 'la clase' }],
    note: {
      en: 'Usually after the noun: un amigo nuevo.',
      de: 'Steht meist hinter dem Nomen: un amigo nuevo.',
    },
  },

  // ── Level 6: Work and free time ──────────────────────────────────────────────
  {
    id: 'trabajar', level: 6, es: 'trabajar', pos: 'verb', syl: 'tra-ba-*jar*',
    en: ['to work'], de: ['arbeiten'],
    forms: ['trabajo', 'trabajas', 'trabaja', 'trabajamos', 'trabajan'],
    note: {
      en: 'A regular verb on -ar, the largest group. The j sounds like the ch in "loch".',
      de: 'Ein regelmäßiges Verb auf -ar, die größte Gruppe. Das j klingt wie das ch in „Bach“.',
    },
  },
  {
    id: 'trabajo', level: 6, es: 'trabajo', article: 'el', pos: 'noun', syl: 'tra-*ba*-jo',
    en: ['job', 'work'], de: ['Arbeit', 'Job'],
    forms: ['trabajos'],
    note: {
      en: 'The work you do and the place where you do it. It looks the same as "I work": trabajo.',
      de: 'Die Arbeit, die man macht, und der Ort dafür. Sieht genauso aus wie „ich arbeite“: trabajo.',
    },
  },
  {
    id: 'en-que-trabajas', level: 6, es: '¿en qué trabajas?', pos: 'phrase',
    en: ['what do you do for work?', 'what is your job?'], de: ['was machst du beruflich?', 'was arbeitest du?'],
    parts: [
      { es: 'en', en: 'in', de: 'in' },
      { es: 'qué', en: 'what', de: 'was' },
      { es: 'trabajas', en: 'you work', de: 'du arbeitest', person: 'tú', form: { en: 'tú form of trabajar', de: 'tú-Form von trabajar' } },
    ],
    literal: { en: 'in what you-work?', de: 'in was du-arbeitest?' },
    note: {
      en: 'Asks for someone\'s job. The answer starts with soy and the job, or with trabajo en and the place.',
      de: 'Fragt nach dem Beruf. Die Antwort beginnt mit soy und dem Beruf, oder mit trabajo en und dem Ort.',
    },
  },
  {
    id: 'oficina', level: 6, es: 'oficina', article: 'la', pos: 'noun', syl: 'o-fi-*ci*-na',
    en: ['office'], de: ['Büro'],
    forms: ['oficinas'],
    note: {
      en: 'Where many people work: trabajo en una oficina.',
      de: 'Wo viele Menschen arbeiten: trabajo en una oficina.',
    },
  },
  {
    id: 'empresa', level: 6, es: 'empresa', article: 'la', pos: 'noun', syl: 'em-*pre*-sa',
    en: ['company'], de: ['Firma', 'Unternehmen'],
    forms: ['empresas'],
    note: {
      en: 'A business that employs people.',
      de: 'Ein Betrieb, der Menschen beschäftigt.',
    },
  },
  {
    id: 'estudiar', level: 6, es: 'estudiar', pos: 'verb', syl: 'es-tu-*diar*',
    en: ['to study'], de: ['studieren', 'lernen'],
    forms: ['estudio', 'estudias', 'estudia', 'estudiamos', 'estudian'],
    note: {
      en: 'To study at a school or university, and to study for yourself: estudio español.',
      de: 'An einer Schule oder Universität studieren, und für sich lernen: estudio español.',
    },
  },
  {
    id: 'estudiante', level: 6, es: 'estudiante', article: 'el', pos: 'noun', syl: 'es-tu-*dian*-te',
    en: ['student'], de: ['Student / Studentin'],
    feminine: 'estudiante', forms: ['estudiantes'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'The same word for men and women, only the article changes. A job comes without un or una: soy estudiante.',
      de: 'Dasselbe Wort für Männer und Frauen, nur der Artikel wechselt. Ein Beruf steht ohne un oder una: soy estudiante.',
    },
  },
  {
    id: 'universidad', level: 6, es: 'universidad', article: 'la', pos: 'noun', syl: 'u-ni-ver-si-*dad*',
    en: ['university'], de: ['Universität'],
    forms: ['universidades'],
    note: {
      en: 'Words on -dad are feminine. Stressed on the last syllable.',
      de: 'Wörter auf -dad sind weiblich. Auf der letzten Silbe betont.',
    },
  },
  {
    id: 'casa', level: 6, es: 'casa', article: 'la', pos: 'noun', syl: '*ca*-sa',
    en: ['house', 'home'], de: ['Haus', 'Zuhause'],
    forms: ['casas'],
    note: {
      en: 'A house, and home. En casa means "at home", without an article.',
      de: 'Ein Haus, und das Zuhause. En casa heißt „zu Hause“, ohne Artikel.',
    },
  },
  {
    id: 'tiempo', level: 6, es: 'tiempo', article: 'el', pos: 'noun', syl: '*tiem*-po',
    en: ['time'], de: ['Zeit'],
    note: {
      en: 'Time in general. The time on the clock is la hora.',
      de: 'Zeit allgemein. Die Uhrzeit ist la hora.',
    },
  },
  {
    id: 'libre', level: 6, es: 'libre', pos: 'adjective', syl: '*li*-bre',
    en: ['free'], de: ['frei'],
    forms: ['libres'],
    note: {
      en: 'Not busy, not taken. The same form for masculine and feminine. El tiempo libre is "free time".',
      de: 'Nicht beschäftigt, nicht besetzt. Dieselbe Form für männlich und weiblich. El tiempo libre ist „die Freizeit“.',
    },
  },
  {
    id: 'escuchar', level: 6, es: 'escuchar', pos: 'verb', syl: 'es-cu-*char*',
    en: ['to listen to', 'to listen'], de: ['hören', 'zuhören'],
    forms: ['escucho', 'escuchas', 'escucha', 'escuchamos', 'escuchan'],
    note: {
      en: 'To listen on purpose. No extra word is needed for "to": escucho música.',
      de: 'Bewusst zuhören. Die Sache folgt direkt: escucho música.',
    },
  },
  {
    id: 'cantar', level: 6, es: 'cantar', pos: 'verb', syl: 'can-*tar*',
    en: ['to sing'], de: ['singen'],
    forms: ['canto', 'cantas', 'canta', 'cantamos', 'cantan'],
    note: {
      en: 'Related to la canción, the song.',
      de: 'Verwandt mit la canción, das Lied.',
    },
  },
  {
    id: 'cocinar', level: 6, es: 'cocinar', pos: 'verb', syl: 'co-ci-*nar*',
    en: ['to cook'], de: ['kochen'],
    forms: ['cocino', 'cocinas', 'cocina', 'cocinamos', 'cocinan'],
    note: {
      en: 'The first c sounds like k, the second like s.',
      de: 'Das erste c klingt wie k, das zweite wie s.',
    },
  },
  {
    id: 'viajar', level: 6, es: 'viajar', pos: 'verb', syl: 'via-*jar*',
    en: ['to travel'], de: ['reisen'],
    forms: ['viajo', 'viajas', 'viaja', 'viajamos', 'viajan'],
    note: {
      en: 'The v sounds like a b, the j like the ch in "loch".',
      de: 'Das v klingt wie ein b, das j wie das ch in „Bach“.',
    },
  },
  {
    id: 'descansar', level: 6, es: 'descansar', pos: 'verb', syl: 'des-can-*sar*',
    en: ['to rest', 'to relax'], de: ['sich ausruhen', 'ausruhen'],
    forms: ['descanso', 'descansas', 'descansa', 'descansamos', 'descansan'],
    note: {
      en: 'To take a break or recover. Related to cansado, tired.',
      de: 'Eine Pause machen oder sich erholen. Verwandt mit cansado, müde.',
    },
  },
  {
    id: 'practicar', level: 6, es: 'practicar', pos: 'verb', syl: 'prac-ti-*car*',
    en: ['to practise', 'to practice'], de: ['üben'],
    forms: ['practico', 'practicas', 'practica', 'practicamos', 'practican'],
    note: {
      en: 'To do something again and again to get better at it.',
      de: 'Etwas immer wieder tun, um besser zu werden.',
    },
  },
  {
    id: 'tomar', level: 6, es: 'tomar', pos: 'verb', syl: 'to-*mar*',
    en: ['to take', 'to have (a drink)'], de: ['nehmen', 'trinken'],
    forms: ['tomo', 'tomas', 'toma', 'tomamos', 'toman'],
    note: {
      en: 'To take something, also classes: tomo clases de salsa. In Latin America it is also the usual word for having a drink.',
      de: 'Etwas nehmen, auch Unterricht: tomo clases de salsa. In Lateinamerika auch das übliche Wort für „etwas trinken“.',
    },
  },
  {
    id: 'necesitar', level: 6, es: 'necesitar', pos: 'verb', syl: 'ne-ce-si-*tar*',
    en: ['to need'], de: ['brauchen'],
    forms: ['necesito', 'necesitas', 'necesita', 'necesitamos', 'necesitan'],
    note: {
      en: 'Followed by a noun or by a verb in its basic form: necesito descansar.',
      de: 'Danach folgt ein Nomen oder ein Verb in der Grundform: necesito descansar.',
    },
  },
  {
    id: 'deporte', level: 6, es: 'deporte', article: 'el', pos: 'noun', syl: 'de-*por*-te',
    en: ['sport'], de: ['Sport'],
    forms: ['deportes'],
    note: {
      en: 'Sport in general, or one kind of sport.',
      de: 'Sport allgemein, oder eine Sportart.',
    },
  },
  {
    id: 'idioma', level: 6, es: 'idioma', article: 'el', pos: 'noun', syl: 'i-*dio*-ma',
    en: ['language'], de: ['Sprache'],
    forms: ['idiomas'],
    note: {
      en: 'Masculine although it ends in a: el idioma.',
      de: 'Männlich, obwohl es auf a endet: el idioma.',
    },
  },
  {
    id: 'ano', level: 6, es: 'año', article: 'el', pos: 'noun', syl: '*a*-ño',
    en: ['year'], de: ['Jahr'],
    forms: ['años'],
    note: {
      en: 'The ñ sounds like the ny in "canyon". Never write it with a plain n: that is a different word.',
      de: 'Das ñ klingt wie nj. Nie mit einfachem n schreiben: Das ist ein anderes Wort.',
    },
  },
  {
    id: 'mes', level: 6, es: 'mes', article: 'el', pos: 'noun', syl: '*mes*',
    en: ['month'], de: ['Monat'],
    forms: ['meses'],
    note: {
      en: 'Plural: los meses.',
      de: 'Mehrzahl: los meses.',
    },
  },
  {
    id: 'desde-hace', level: 6, es: 'desde hace …', pos: 'phrase',
    en: ['for … (up to now)'], de: ['seit …'],
    parts: [
      { es: 'desde', en: 'since', de: 'seit' },
      { es: 'hace', en: 'it makes', de: 'es macht', form: { en: 'él/ella form of hacer, to make', de: 'él/ella-Form von hacer, machen' } },
    ],
    literal: { en: 'since it-makes …', de: 'seit es-macht …' },
    note: {
      en: 'Says how long something has been going on, with the verb in the present: bailo desde hace dos años, I have been dancing for two years.',
      de: 'Sagt, wie lange etwas schon andauert, mit dem Verb in der Gegenwart: bailo desde hace dos años, ich tanze seit zwei Jahren.',
    },
  },
  {
    id: 'cuanto', level: 6, es: 'cuánto', pos: 'question', syl: '*cuán*-to',
    en: ['how much?', 'how many?'], de: ['wie viel?', 'wie viele?'],
    forms: ['cuánta', 'cuántos', 'cuántas'],
    note: {
      en: 'Asks for an amount or a number. Before a noun it follows it: cuánto tiempo, cuánta agua, cuántos años, cuántas horas.',
      de: 'Fragt nach einer Menge oder Zahl. Vor einem Nomen richtet es sich danach: cuánto tiempo, cuánta agua, cuántos años, cuántas horas.',
    },
  },
  {
    id: 'cuanto-tiempo', level: 6, es: '¿cuánto tiempo?', pos: 'phrase',
    en: ['how long?'], de: ['wie lange?'],
    parts: [
      { es: 'cuánto', en: 'how much', de: 'wie viel' },
      { es: 'tiempo', en: 'time', de: 'Zeit' },
    ],
    literal: { en: 'how-much time?', de: 'wie-viel Zeit?' },
    note: {
      en: 'Asks for a length of time. With desde hace before it: ¿desde hace cuánto tiempo bailas?',
      de: 'Fragt nach einer Dauer. Mit desde hace davor: ¿desde hace cuánto tiempo bailas?',
    },
  },
  {
    id: 'para', level: 6, es: 'para', pos: 'preposition', syl: '*pa*-ra',
    en: ['for', 'in order to'], de: ['für', 'um zu'],
    note: {
      en: 'Names the goal or the person something is meant for. Before a verb in its basic form it means "in order to": para hablar.',
      de: 'Nennt das Ziel oder die Person, für die etwas gedacht ist. Vor einem Verb in der Grundform heißt es „um zu“: para hablar.',
    },
  },
  {
    id: 'siempre', level: 6, es: 'siempre', pos: 'adverb', syl: '*siem*-pre',
    en: ['always'], de: ['immer'],
    note: {
      en: 'Every time. Usually before the verb.',
      de: 'Jedes Mal. Steht meist vor dem Verb.',
    },
  },
  {
    id: 'a-veces', level: 6, es: 'a veces', pos: 'phrase',
    en: ['sometimes'], de: ['manchmal'],
    parts: [
      { es: 'a', en: 'at', de: 'zu' },
      { es: 'veces', en: 'times', de: 'Male', form: { en: 'plural of la vez, one time', de: 'Mehrzahl von la vez, ein Mal' } },
    ],
    literal: { en: 'at times', de: 'zu Malen' },
    note: {
      en: 'Now and then.',
      de: 'Ab und zu.',
    },
  },
  {
    id: 'nunca', level: 6, es: 'nunca', pos: 'adverb', syl: '*nun*-ca',
    en: ['never'], de: ['nie', 'niemals'],
    note: {
      en: 'Before the verb it stands alone: nunca canto. After the verb, no comes first: no canto nunca.',
      de: 'Vor dem Verb steht es allein: nunca canto. Nach dem Verb steht zuerst no: no canto nunca.',
    },
  },
  {
    id: 'fin-de-semana', level: 6, es: 'el fin de semana', pos: 'phrase',
    en: ['the weekend', 'at the weekend'], de: ['das Wochenende', 'am Wochenende'],
    parts: [
      { es: 'el', en: 'the', de: 'das' },
      { es: 'fin', en: 'end', de: 'Ende' },
      { es: 'de', en: 'of', de: 'von' },
      { es: 'semana', en: 'week', de: 'Woche' },
    ],
    literal: { en: 'the end of week', de: 'das Ende von Woche' },
    note: {
      en: 'Saturday and Sunday. With el it also means "at the weekend".',
      de: 'Samstag und Sonntag. Mit el heißt es auch „am Wochenende“.',
    },
  },

  // ── Level 7: My day ──────────────────────────────────────────────────────────
  {
    id: 'comer', level: 7, es: 'comer', pos: 'verb', syl: 'co-*mer*',
    en: ['to eat'], de: ['essen'],
    forms: ['como', 'comes', 'come', 'comemos', 'comen'],
    note: {
      en: 'A regular verb on -er. Also "to have lunch".',
      de: 'Ein regelmäßiges Verb auf -er. Auch „zu Mittag essen“.',
    },
  },
  {
    id: 'beber', level: 7, es: 'beber', pos: 'verb', syl: 'be-*ber*',
    en: ['to drink'], de: ['trinken'],
    forms: ['bebo', 'bebes', 'bebe', 'bebemos', 'beben'],
    note: {
      en: 'Regular, on -er. In Latin America people often say tomar for having a drink.',
      de: 'Regelmäßig, auf -er. In Lateinamerika sagt man für „etwas trinken“ oft tomar.',
    },
  },
  {
    id: 'aprender', level: 7, es: 'aprender', pos: 'verb', syl: 'a-pren-*der*',
    en: ['to learn'], de: ['lernen'],
    forms: ['aprendo', 'aprendes', 'aprende', 'aprendemos', 'aprenden'],
    note: {
      en: 'To get to know or be able to do something new. You know it from estoy aprendiendo español.',
      de: 'Etwas Neues wissen oder können lernen. Bekannt aus estoy aprendiendo español.',
    },
  },
  {
    id: 'leer', level: 7, es: 'leer', pos: 'verb', syl: 'le-*er*',
    en: ['to read'], de: ['lesen'],
    forms: ['leo', 'lees', 'lee', 'leemos', 'leen'],
    note: {
      en: 'Both e are spoken: le-er.',
      de: 'Beide e werden gesprochen: le-er.',
    },
  },
  {
    id: 'ver', level: 7, es: 'ver', pos: 'verb', syl: '*ver*',
    en: ['to see', 'to watch'], de: ['sehen', 'schauen'],
    forms: ['veo', 'ves', 've', 'vemos', 'ven'],
    past: ['vi', 'viste', 'vio', 'vimos', 'vieron'], participle: 'visto',
    note: {
      en: 'To see, and to watch a film or a show. The yo form keeps an e: veo.',
      de: 'Sehen, und einen Film oder eine Show schauen. Die yo-Form behält ein e: veo.',
    },
  },
  {
    id: 'hacer', level: 7, es: 'hacer', pos: 'verb', syl: 'ha-*cer*',
    en: ['to do', 'to make'], de: ['machen', 'tun'],
    forms: ['hago', 'haces', 'hace', 'hacemos', 'hacen'],
    past: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicieron'], participle: 'hecho',
    note: {
      en: 'One verb for doing and making. The yo form is irregular: hago. The h is silent.',
      de: 'Ein Verb für machen und tun. Die yo-Form ist unregelmäßig: hago. Das h ist stumm.',
    },
  },
  {
    id: 'que-haces', level: 7, es: '¿qué haces?', pos: 'phrase',
    en: ['what are you doing?', 'what do you do?'], de: ['was machst du?'],
    parts: [
      { es: 'qué', en: 'what', de: 'was' },
      { es: 'haces', en: 'you do', de: 'du machst', person: 'tú', form: { en: 'tú form of hacer', de: 'tú-Form von hacer' } },
    ],
    literal: { en: 'what you-do?', de: 'was du-machst?' },
    note: {
      en: 'Asks what someone is doing now, or does in general: ¿qué haces el fin de semana?',
      de: 'Fragt, was jemand gerade oder allgemein macht: ¿qué haces el fin de semana?',
    },
  },
  {
    id: 'vivir', level: 7, es: 'vivir', pos: 'verb', syl: 'vi-*vir*',
    en: ['to live'], de: ['wohnen', 'leben'],
    forms: ['vivo', 'vives', 'vive', 'vivimos', 'viven'],
    note: {
      en: 'A regular verb on -ir. You know vivo en … already.',
      de: 'Ein regelmäßiges Verb auf -ir. Vivo en … ist schon bekannt.',
    },
  },
  {
    id: 'escribir', level: 7, es: 'escribir', pos: 'verb', syl: 'es-cri-*bir*',
    en: ['to write'], de: ['schreiben'],
    forms: ['escribo', 'escribes', 'escribe', 'escribimos', 'escriben'],
    participle: 'escrito',
    note: {
      en: 'Regular, on -ir.',
      de: 'Regelmäßig, auf -ir.',
    },
  },
  {
    id: 'dormir', level: 7, es: 'dormir', pos: 'verb', syl: 'dor-*mir*',
    en: ['to sleep'], de: ['schlafen'],
    forms: ['duermo', 'duermes', 'duerme', 'dormimos', 'duermen'],
    past: ['dormí', 'dormiste', 'durmió', 'dormimos', 'durmieron'],
    note: {
      en: 'The o becomes ue when it is stressed: duermo, I sleep. Not in dormimos.',
      de: 'Das o wird zu ue, wenn es betont ist: duermo, ich schlafe. Nicht in dormimos.',
    },
  },
  {
    id: 'llegar', level: 7, es: 'llegar', pos: 'verb', syl: 'lle-*gar*',
    en: ['to arrive', 'to get (to a place)'], de: ['ankommen'],
    forms: ['llego', 'llegas', 'llega', 'llegamos', 'llegan'],
    note: {
      en: 'To reach a place. The place follows after a: llego a casa.',
      de: 'Einen Ort erreichen. Der Ort folgt nach a: llego a casa.',
    },
  },
  {
    id: 'desayunar', level: 7, es: 'desayunar', pos: 'verb', syl: 'de-sa-yu-*nar*',
    en: ['to have breakfast'], de: ['frühstücken'],
    forms: ['desayuno', 'desayunas', 'desayuna', 'desayunamos', 'desayunan'],
    note: {
      en: 'One verb where English needs three words. The y sounds like in "yes".',
      de: 'Ein Verb, wie im Deutschen. Das y klingt wie ein j.',
    },
  },
  {
    id: 'cenar', level: 7, es: 'cenar', pos: 'verb', syl: 'ce-*nar*',
    en: ['to have dinner'], de: ['zu Abend essen'],
    forms: ['ceno', 'cenas', 'cena', 'cenamos', 'cenan'],
    note: {
      en: 'To eat the evening meal. The c sounds like s.',
      de: 'Die Abendmahlzeit essen. Das c klingt wie s.',
    },
  },
  {
    id: 'me-levanto', level: 7, es: 'me levanto', pos: 'phrase',
    en: ['I get up'], de: ['ich stehe auf'],
    parts: [
      { es: 'me', en: 'myself', de: 'mich' },
      { es: 'levanto', en: 'I raise', de: 'ich hebe', person: 'yo', form: { en: 'yo form of levantar', de: 'yo-Form von levantar' } },
    ],
    literal: { en: 'myself I-raise', de: 'mich ich-hebe' },
    note: {
      en: 'What you do in the morning. Spanish says "I raise myself", so me comes first.',
      de: 'Was man morgens tut. Das Spanische sagt „ich erhebe mich“, deshalb steht me davor.',
    },
  },
  {
    id: 'a', level: 7, es: 'a', pos: 'preposition', syl: '*a*',
    en: ['to', 'at'], de: ['zu', 'nach', 'um'],
    forms: ['al'],
    note: {
      en: 'Names where a movement ends, llego a casa, and the time on the clock, a las ocho. A and el merge into al.',
      de: 'Nennt das Ziel einer Bewegung, llego a casa, und die Uhrzeit, a las ocho. A und el verschmelzen zu al.',
    },
  },
  {
    id: 'por-la-manana', level: 7, es: 'por la mañana', pos: 'phrase',
    en: ['in the morning'], de: ['morgens', 'am Morgen'],
    parts: [
      { es: 'por', en: 'during, through', de: 'während, durch' },
      { es: 'la', en: 'the', de: 'den' },
      { es: 'mañana', en: 'morning', de: 'Morgen', form: { en: 'la mañana', de: 'la mañana' } },
    ],
    literal: { en: 'during the morning', de: 'während dem Morgen' },
    note: {
      en: 'La mañana with an article is the morning. Without one, mañana is "tomorrow".',
      de: 'La mañana mit Artikel ist der Morgen. Ohne Artikel heißt mañana „morgen“.',
    },
  },
  {
    id: 'por-la-tarde', level: 7, es: 'por la tarde', pos: 'phrase',
    en: ['in the afternoon'], de: ['nachmittags', 'am Nachmittag'],
    parts: [
      { es: 'por', en: 'during, through', de: 'während, durch' },
      { es: 'la', en: 'the', de: 'den' },
      { es: 'tarde', en: 'afternoon', de: 'Nachmittag', form: { en: 'la tarde', de: 'la tarde' } },
    ],
    literal: { en: 'during the afternoon', de: 'während dem Nachmittag' },
    note: {
      en: 'La tarde runs from midday until it gets dark. You know it from buenas tardes.',
      de: 'La tarde dauert vom Mittag bis es dunkel wird. Bekannt aus buenas tardes.',
    },
  },
  {
    id: 'por-la-noche', level: 7, es: 'por la noche', pos: 'phrase',
    en: ['in the evening', 'at night'], de: ['abends', 'nachts', 'am Abend'],
    parts: [
      { es: 'por', en: 'during, through', de: 'während, durch' },
      { es: 'la', en: 'the', de: 'die' },
      { es: 'noche', en: 'night', de: 'Nacht', form: { en: 'la noche', de: 'la noche' } },
    ],
    literal: { en: 'during the night', de: 'während der Nacht' },
    note: {
      en: 'La noche covers the evening and the night.',
      de: 'La noche umfasst den Abend und die Nacht.',
    },
  },
  {
    id: 'temprano', level: 7, es: 'temprano', pos: 'adverb', syl: 'tem-*pra*-no',
    en: ['early'], de: ['früh'],
    note: {
      en: 'Before the usual time. The opposite is tarde.',
      de: 'Vor der üblichen Zeit. Das Gegenteil ist tarde.',
    },
  },
  {
    id: 'tarde', level: 7, es: 'tarde', pos: 'adverb', syl: '*tar*-de',
    en: ['late'], de: ['spät'],
    note: {
      en: 'After the usual time: llego tarde. With an article, la tarde, it is the afternoon.',
      de: 'Nach der üblichen Zeit: llego tarde. Mit Artikel, la tarde, ist es der Nachmittag.',
    },
  },
  {
    id: 'despues', level: 7, es: 'después', pos: 'adverb', syl: 'des-*pués*',
    en: ['afterwards', 'then', 'later'], de: ['danach', 'später'],
    note: {
      en: 'Says what comes next. Before a noun or verb it needs de: después de la clase.',
      de: 'Sagt, was als Nächstes kommt. Vor einem Nomen oder Verb braucht es de: después de la clase.',
    },
  },
  {
    id: 'normalmente', level: 7, es: 'normalmente', pos: 'adverb', syl: 'nor-mal-*men*-te',
    en: ['usually', 'normally'], de: ['normalerweise'],
    note: {
      en: 'Words on -mente work like English words on -ly.',
      de: 'Wörter auf -mente entsprechen deutschen auf -weise.',
    },
  },
  {
    id: 'todos-los-dias', level: 7, es: 'todos los días', pos: 'phrase',
    en: ['every day'], de: ['jeden Tag'],
    parts: [
      { es: 'todos', en: 'all', de: 'alle' },
      { es: 'los', en: 'the', de: 'die', form: { en: 'plural of el', de: 'Mehrzahl von el' } },
      { es: 'días', en: 'days', de: 'Tage', form: { en: 'plural of el día', de: 'Mehrzahl von el día' } },
    ],
    literal: { en: 'all the days', de: 'alle die Tage' },
    note: {
      en: 'Spanish says "all the days". Día is masculine although it ends in a.',
      de: 'Das Spanische sagt „alle die Tage“. Día ist männlich, obwohl es auf a endet.',
    },
  },
  {
    id: 'vez', level: 7, es: 'vez', article: 'la', pos: 'noun', syl: '*vez*',
    en: ['time (occasion)'], de: ['Mal'],
    hint: { en: 'once, twice', de: 'einmal, zweimal' },
    forms: ['veces'],
    note: {
      en: 'One occasion: una vez, once. The plural changes z to c: dos veces, twice. You know it from otra vez and a veces.',
      de: 'Ein einzelnes Mal: una vez, einmal. In der Mehrzahl wird z zu c: dos veces, zweimal. Bekannt aus otra vez und a veces.',
    },
  },
  {
    id: 'a-la-semana', level: 7, es: 'a la semana', pos: 'phrase',
    en: ['a week', 'per week'], de: ['pro Woche', 'in der Woche'],
    parts: [
      { es: 'a', en: 'to, per', de: 'zu, pro' },
      { es: 'la', en: 'the', de: 'die' },
      { es: 'semana', en: 'week', de: 'Woche' },
    ],
    literal: { en: 'to the week', de: 'zu der Woche' },
    note: {
      en: 'Comes after a number of times: dos veces a la semana, twice a week.',
      de: 'Steht nach einer Anzahl: dos veces a la semana, zweimal pro Woche.',
    },
  },
  {
    id: 'tengo-hambre', level: 7, es: 'tengo hambre', pos: 'phrase',
    en: ['I am hungry'], de: ['ich habe Hunger', 'ich bin hungrig'],
    parts: [
      { es: 'tengo', en: 'I have', de: 'ich habe', person: 'yo', form: { en: 'yo form of tener', de: 'yo-Form von tener' } },
      { es: 'hambre', en: 'hunger', de: 'Hunger' },
    ],
    literal: { en: 'I-have hunger', de: 'ich-habe Hunger' },
    note: {
      en: 'Spanish has hunger, like German, where English is hungry. That is why it uses tener, not estar.',
      de: 'Das Spanische hat Hunger, wie das Deutsche. Deshalb steht tener und nicht estar.',
    },
  },
  {
    id: 'tengo-sueno', level: 7, es: 'tengo sueño', pos: 'phrase',
    en: ['I am sleepy'], de: ['ich bin müde', 'ich bin schläfrig'],
    parts: [
      { es: 'tengo', en: 'I have', de: 'ich habe', person: 'yo', form: { en: 'yo form of tener', de: 'yo-Form von tener' } },
      { es: 'sueño', en: 'sleep, sleepiness', de: 'Schlaf, Müdigkeit' },
    ],
    literal: { en: 'I-have sleepiness', de: 'ich-habe Müdigkeit' },
    note: {
      en: 'Sleepy, ready for bed. Cansado is tired after an effort.',
      de: 'Müde im Sinne von bettreif. Cansado ist erschöpft nach einer Anstrengung.',
    },
  },
  {
    id: 'comida', level: 7, es: 'comida', article: 'la', pos: 'noun', syl: 'co-*mi*-da',
    en: ['food', 'meal', 'lunch'], de: ['Essen', 'Mahlzeit', 'Mittagessen'],
    forms: ['comidas'],
    note: {
      en: 'Food in general, a meal, and in many countries the midday meal. From comer.',
      de: 'Essen allgemein, eine Mahlzeit, und in vielen Ländern das Mittagessen. Von comer.',
    },
  },
  {
    id: 'cafe', level: 7, es: 'café', article: 'el', pos: 'noun', syl: 'ca-*fé*',
    en: ['coffee'], de: ['Kaffee'],
    forms: ['cafés'],
    note: {
      en: 'Stressed on the last syllable, shown by the accent. Also the place where you drink it.',
      de: 'Auf der letzten Silbe betont, das zeigt der Akzent. Auch der Ort, an dem man ihn trinkt.',
    },
  },
  {
    id: 'agua', level: 7, es: 'agua', article: 'el', pos: 'noun', syl: '*a*-gua',
    en: ['water'], de: ['Wasser'],
    note: {
      en: 'Feminine, but with el in the singular, because it starts with a stressed a: el agua, mucha agua.',
      de: 'Weiblich, aber in der Einzahl mit el, weil es mit betontem a beginnt: el agua, mucha agua.',
    },
  },
  {
    id: 'pelicula', level: 7, es: 'película', article: 'la', pos: 'noun', syl: 'pe-*lí*-cu-la',
    en: ['film', 'movie'], de: ['Film'],
    forms: ['películas'],
    note: {
      en: 'Stressed on li, shown by the accent.',
      de: 'Auf li betont, das zeigt der Akzent.',
    },
  },
  {
    id: 'libro', level: 7, es: 'libro', article: 'el', pos: 'noun', syl: '*li*-bro',
    en: ['book'], de: ['Buch'],
    forms: ['libros'],
    note: {
      en: 'Do not confuse it with libre, free.',
      de: 'Nicht mit libre, frei, verwechseln.',
    },
  },

  // ── Level 8: Places and directions ───────────────────────────────────────────
  {
    id: 'donde-esta', level: 8, es: '¿dónde está …?', pos: 'phrase',
    en: ['where is …?'], de: ['wo ist …?'],
    parts: [
      { es: 'dónde', en: 'where', de: 'wo' },
      { es: 'está', en: 'is', de: 'ist', form: { en: 'él/ella form of estar', de: 'él/ella-Form von estar' } },
    ],
    literal: { en: 'where is …?', de: 'wo ist …?' },
    note: {
      en: 'Asks for the place of one thing or person. Location takes estar, not ser.',
      de: 'Fragt nach dem Ort einer Sache oder Person. Für den Ort steht estar, nicht ser.',
    },
  },
  {
    id: 'hay', level: 8, es: 'hay', pos: 'verb', syl: '*hay*',
    en: ['there is', 'there are'], de: ['es gibt'],
    past: ['hubo'],
    note: {
      en: 'Says that something exists, one thing or many. It never changes. The h is silent, and it sounds like English "eye".',
      de: 'Sagt, dass es etwas gibt, eines oder viele. Es verändert sich nie. Das h ist stumm, es klingt wie „ai“.',
    },
  },
  {
    id: 'buscar', level: 8, es: 'buscar', pos: 'verb', syl: 'bus-*car*',
    en: ['to look for'], de: ['suchen'],
    forms: ['busco', 'buscas', 'busca', 'buscamos', 'buscan'],
    note: {
      en: 'The thing follows directly, without a word for "for": busco el baño.',
      de: 'Die Sache folgt direkt: busco el baño.',
    },
  },
  {
    id: 'no-se', level: 8, es: 'no sé', pos: 'phrase',
    en: ['I don\'t know'], de: ['ich weiß nicht', 'ich weiß es nicht'],
    parts: [
      { es: 'no', en: 'not', de: 'nicht' },
      { es: 'sé', en: 'I know', de: 'ich weiß', person: 'yo', form: { en: 'yo form of saber, to know', de: 'yo-Form von saber, wissen' } },
    ],
    literal: { en: 'not I-know', de: 'nicht ich-weiß' },
    note: {
      en: 'The accent tells sé, "I know", apart from se in se llama.',
      de: 'Der Akzent unterscheidet sé, „ich weiß“, von se in se llama.',
    },
  },
  {
    id: 'calle', level: 8, es: 'calle', article: 'la', pos: 'noun', syl: '*ca*-lle',
    en: ['street'], de: ['Straße'],
    forms: ['calles'],
    note: {
      en: 'The ll sounds like the y in "yes".',
      de: 'Das ll klingt wie ein j.',
    },
  },
  {
    id: 'ciudad', level: 8, es: 'ciudad', article: 'la', pos: 'noun', syl: 'ciu-*dad*',
    en: ['city', 'town'], de: ['Stadt'],
    forms: ['ciudades'],
    note: {
      en: 'Words on -dad are feminine. Stressed on the last syllable.',
      de: 'Wörter auf -dad sind weiblich. Auf der letzten Silbe betont.',
    },
  },
  {
    id: 'centro', level: 8, es: 'centro', article: 'el', pos: 'noun', syl: '*cen*-tro',
    en: ['centre', 'center', 'downtown'], de: ['Zentrum', 'Innenstadt'],
    note: {
      en: 'The middle of a town, where the shops and bars are.',
      de: 'Die Mitte einer Stadt, wo die Läden und Bars sind.',
    },
  },
  {
    id: 'lugar', level: 8, es: 'lugar', article: 'el', pos: 'noun', syl: 'lu-*gar*',
    en: ['place'], de: ['Ort', 'Platz'],
    forms: ['lugares'],
    note: {
      en: 'Any place or spot. Stressed on the last syllable.',
      de: 'Irgendein Ort oder eine Stelle. Auf der letzten Silbe betont.',
    },
  },
  {
    id: 'bar', level: 8, es: 'bar', article: 'el', pos: 'noun', syl: '*bar*',
    en: ['bar'], de: ['Bar', 'Kneipe'],
    forms: ['bares'],
    note: {
      en: 'Plural: los bares.',
      de: 'Mehrzahl: los bares.',
    },
  },
  {
    id: 'restaurante', level: 8, es: 'restaurante', article: 'el', pos: 'noun', syl: 'res-tau-*ran*-te',
    en: ['restaurant'], de: ['Restaurant'],
    forms: ['restaurantes'],
    note: {
      en: 'The au is one syllable: res-tau-ran-te.',
      de: 'Das au ist eine Silbe: res-tau-ran-te.',
    },
  },
  {
    id: 'tienda', level: 8, es: 'tienda', article: 'la', pos: 'noun', syl: '*tien*-da',
    en: ['shop', 'store'], de: ['Laden', 'Geschäft'],
    forms: ['tiendas'],
    note: {
      en: 'Any small shop.',
      de: 'Irgendein kleiner Laden.',
    },
  },
  {
    id: 'bano', level: 8, es: 'baño', article: 'el', pos: 'noun', syl: '*ba*-ño',
    en: ['bathroom', 'toilet'], de: ['Toilette', 'Bad'],
    forms: ['baños'],
    note: {
      en: 'The usual word in Latin America when you ask for the toilet. In Spain you also hear el servicio and el aseo.',
      de: 'Das übliche Wort in Lateinamerika, wenn man nach der Toilette fragt. In Spanien hört man auch el servicio und el aseo.',
    },
  },
  {
    id: 'estacion', level: 8, es: 'estación', article: 'la', pos: 'noun', syl: 'es-ta-*ción*',
    en: ['station'], de: ['Bahnhof', 'Station'],
    forms: ['estaciones'],
    note: {
      en: 'Words on -ción are feminine and lose the accent in the plural: estaciones.',
      de: 'Wörter auf -ción sind weiblich und verlieren in der Mehrzahl den Akzent: estaciones.',
    },
  },
  {
    id: 'plaza', level: 8, es: 'plaza', article: 'la', pos: 'noun', syl: '*pla*-za',
    en: ['square'], de: ['Platz'],
    forms: ['plazas'],
    note: {
      en: 'An open square in a town. The z sounds like s.',
      de: 'Ein offener Platz in einer Stadt. Das z klingt wie ein scharfes s.',
    },
  },
  {
    id: 'esquina', level: 8, es: 'esquina', article: 'la', pos: 'noun', syl: 'es-*qui*-na',
    en: ['corner'], de: ['Ecke'],
    forms: ['esquinas'],
    note: {
      en: 'The corner of a street: en la esquina.',
      de: 'Die Straßenecke: en la esquina.',
    },
  },
  {
    id: 'minuto', level: 8, es: 'minuto', article: 'el', pos: 'noun', syl: 'mi-*nu*-to',
    en: ['minute'], de: ['Minute'],
    forms: ['minutos'],
    note: {
      en: 'With a it gives a distance: a cinco minutos, five minutes away.',
      de: 'Mit a nennt es eine Entfernung: a cinco minutos, fünf Minuten entfernt.',
    },
  },
  {
    id: 'a-la-derecha', level: 8, es: 'a la derecha', pos: 'phrase',
    en: ['on the right', 'to the right'], de: ['rechts', 'nach rechts'],
    parts: [
      { es: 'a', en: 'to, at', de: 'zu, an' },
      { es: 'la', en: 'the', de: 'die' },
      { es: 'derecha', en: 'right side', de: 'rechte Seite' },
    ],
    literal: { en: 'to the right', de: 'zu der Rechten' },
    note: {
      en: 'Where something is, and where to turn. Careful: derecho, with o, means "straight ahead".',
      de: 'Wo etwas ist, und wohin man abbiegt. Achtung: derecho, mit o, heißt „geradeaus“.',
    },
  },
  {
    id: 'a-la-izquierda', level: 8, es: 'a la izquierda', pos: 'phrase',
    en: ['on the left', 'to the left'], de: ['links', 'nach links'],
    parts: [
      { es: 'a', en: 'to, at', de: 'zu, an' },
      { es: 'la', en: 'the', de: 'die' },
      { es: 'izquierda', en: 'left side', de: 'linke Seite' },
    ],
    literal: { en: 'to the left', de: 'zu der Linken' },
    note: {
      en: 'The z sounds like s, and the qu like k.',
      de: 'Das z klingt wie ein scharfes s, das qu wie k.',
    },
  },
  {
    id: 'derecho', level: 8, es: 'derecho', pos: 'adverb', syl: 'de-*re*-cho',
    en: ['straight ahead', 'straight on'], de: ['geradeaus'],
    note: {
      en: 'The usual word in Latin America, often as todo derecho. Easy to confuse with a la derecha, on the right. In Spain people say todo recto.',
      de: 'Das übliche Wort in Lateinamerika, oft als todo derecho. Leicht zu verwechseln mit a la derecha, rechts. In Spanien sagt man todo recto.',
    },
  },
  {
    id: 'cerca', level: 8, es: 'cerca', pos: 'adverb', syl: '*cer*-ca',
    en: ['near', 'close'], de: ['nah', 'in der Nähe'],
    note: {
      en: 'Alone, or with de before a place: cerca de la plaza.',
      de: 'Allein, oder mit de vor einem Ort: cerca de la plaza.',
    },
  },
  {
    id: 'lejos', level: 8, es: 'lejos', pos: 'adverb', syl: '*le*-jos',
    en: ['far', 'far away'], de: ['weit', 'weit weg'],
    note: {
      en: 'Alone, or with de before a place: lejos de aquí. The j sounds like the ch in "loch".',
      de: 'Allein, oder mit de vor einem Ort: lejos de aquí. Das j klingt wie das ch in „Bach“.',
    },
  },
  {
    id: 'al-lado', level: 8, es: 'al lado', pos: 'phrase',
    en: ['next door', 'next to it'], de: ['nebenan', 'daneben'],
    parts: [
      { es: 'al', en: 'at the', de: 'an der', form: { en: 'a + el', de: 'a + el' } },
      { es: 'lado', en: 'side', de: 'Seite' },
    ],
    literal: { en: 'at the side', de: 'an der Seite' },
    note: {
      en: 'With de before a place it means "next to": al lado de la tienda.',
      de: 'Mit de vor einem Ort heißt es „neben“: al lado de la tienda.',
    },
  },
  {
    id: 'entre', level: 8, es: 'entre', pos: 'preposition', syl: '*en*-tre',
    en: ['between'], de: ['zwischen'],
    note: {
      en: 'Between two places or people: entre el bar y la tienda.',
      de: 'Zwischen zwei Orten oder Personen: entre el bar y la tienda.',
    },
  },
  {
    id: 'alli', level: 8, es: 'allí', pos: 'adverb', syl: 'a-*llí*',
    en: ['there'], de: ['dort', 'da'],
    note: {
      en: 'A place away from the speaker. Aquí is here. In Latin America you also hear allá and ahí.',
      de: 'Ein Ort entfernt vom Sprecher. Aquí ist hier. In Lateinamerika hört man auch allá und ahí.',
    },
  },
  {
    id: 'por-aqui', level: 8, es: 'por aquí', pos: 'phrase',
    en: ['around here', 'this way'], de: ['hier in der Nähe', 'hier entlang'],
    parts: [
      { es: 'por', en: 'around, through', de: 'durch, um' },
      { es: 'aquí', en: 'here', de: 'hier' },
    ],
    literal: { en: 'around here', de: 'um hier' },
    note: {
      en: 'Somewhere near here: ¿hay un bar por aquí?',
      de: 'Irgendwo hier in der Nähe: ¿hay un bar por aquí?',
    },
  },
  {
    id: 'grande', level: 8, es: 'grande', pos: 'adjective', syl: '*gran*-de',
    en: ['big', 'large'], de: ['groß'],
    forms: ['grandes'],
    note: {
      en: 'The same form for masculine and feminine. For a tall person, use alto.',
      de: 'Dieselbe Form für männlich und weiblich. Für einen großen Menschen sagt man alto.',
    },
  },
  {
    id: 'pequeno', level: 8, es: 'pequeño', pos: 'adjective', syl: 'pe-*que*-ño',
    en: ['small', 'little'], de: ['klein'],
    feminine: 'pequeña', forms: ['pequeños', 'pequeñas'],
    hints: [{ en: 'el bar', de: 'el bar' }, { en: 'la casa', de: 'la casa' }],
    note: {
      en: 'The opposite of grande.',
      de: 'Das Gegenteil von grande.',
    },
  },
  {
    id: 'abierto', level: 8, es: 'abierto', pos: 'adjective', syl: 'a-*bier*-to',
    en: ['open'], de: ['geöffnet', 'offen'],
    feminine: 'abierta', forms: ['abiertos', 'abiertas'],
    hints: [{ en: 'el restaurante', de: 'el restaurante' }, { en: 'la tienda', de: 'la tienda' }],
    note: {
      en: 'A state, so it goes with estar: la tienda está abierta.',
      de: 'Ein Zustand, deshalb mit estar: la tienda está abierta.',
    },
  },
  {
    id: 'cerrado', level: 8, es: 'cerrado', pos: 'adjective', syl: 'ce-*rra*-do',
    en: ['closed'], de: ['geschlossen'],
    feminine: 'cerrada', forms: ['cerrados', 'cerradas'],
    hints: [{ en: 'el bar', de: 'el bar' }, { en: 'la tienda', de: 'la tienda' }],
    note: {
      en: 'A state, so it goes with estar. The rr is rolled.',
      de: 'Ein Zustand, deshalb mit estar. Das rr wird gerollt.',
    },
  },

  // ── Level 9: Body and instructions ───────────────────────────────────────────
  {
    id: 'cuerpo', level: 9, es: 'cuerpo', article: 'el', pos: 'noun', syl: '*cuer*-po',
    en: ['body'], de: ['Körper'],
    forms: ['cuerpos'],
    note: {
      en: 'The whole body.',
      de: 'Der ganze Körper.',
    },
  },
  {
    id: 'cabeza', level: 9, es: 'cabeza', article: 'la', pos: 'noun', syl: 'ca-*be*-za',
    en: ['head'], de: ['Kopf'],
    forms: ['cabezas'],
    note: {
      en: 'The z sounds like s.',
      de: 'Das z klingt wie ein scharfes s.',
    },
  },
  {
    id: 'mano', level: 9, es: 'mano', article: 'la', pos: 'noun', syl: '*ma*-no',
    en: ['hand'], de: ['Hand'],
    forms: ['manos'],
    note: {
      en: 'Feminine although it ends in o: la mano, las manos.',
      de: 'Weiblich, obwohl es auf o endet: la mano, las manos.',
    },
  },
  {
    id: 'brazo', level: 9, es: 'brazo', article: 'el', pos: 'noun', syl: '*bra*-zo',
    en: ['arm'], de: ['Arm'],
    forms: ['brazos'],
    note: {
      en: 'From the shoulder to the hand.',
      de: 'Von der Schulter bis zur Hand.',
    },
  },
  {
    id: 'hombro', level: 9, es: 'hombro', article: 'el', pos: 'noun', syl: '*hom*-bro',
    en: ['shoulder'], de: ['Schulter'],
    forms: ['hombros'],
    note: {
      en: 'The h is silent. Do not confuse it with el hombre, the man.',
      de: 'Das h ist stumm. Nicht mit el hombre, der Mann, verwechseln.',
    },
  },
  {
    id: 'espalda', level: 9, es: 'espalda', article: 'la', pos: 'noun', syl: 'es-*pal*-da',
    en: ['back'], de: ['Rücken'],
    forms: ['espaldas'],
    note: {
      en: 'The back of the body.',
      de: 'Die Rückseite des Körpers.',
    },
  },
  {
    id: 'pierna', level: 9, es: 'pierna', article: 'la', pos: 'noun', syl: '*pier*-na',
    en: ['leg'], de: ['Bein'],
    forms: ['piernas'],
    note: {
      en: 'From the hip to the foot.',
      de: 'Von der Hüfte bis zum Fuß.',
    },
  },
  {
    id: 'pie', level: 9, es: 'pie', article: 'el', pos: 'noun', syl: '*pie*',
    en: ['foot'], de: ['Fuß'],
    forms: ['pies'],
    note: {
      en: 'One syllable. Plural: los pies.',
      de: 'Eine Silbe. Mehrzahl: los pies.',
    },
  },
  {
    id: 'paso', level: 9, es: 'paso', article: 'el', pos: 'noun', syl: '*pa*-so',
    en: ['step'], de: ['Schritt'],
    forms: ['pasos'],
    note: {
      en: 'A step you take, in walking and in dancing.',
      de: 'Ein Schritt, beim Gehen und beim Tanzen.',
    },
  },
  {
    id: 'mirar', level: 9, es: 'mirar', pos: 'verb', syl: 'mi-*rar*',
    en: ['to look', 'to look at', 'to watch'], de: ['schauen', 'ansehen'],
    forms: ['miro', 'miras', 'mira', 'miramos', 'miran'],
    note: {
      en: 'To look on purpose. As an instruction to one person: mira.',
      de: 'Bewusst hinschauen. Als Aufforderung an eine Person: mira.',
    },
  },
  {
    id: 'esperar', level: 9, es: 'esperar', pos: 'verb', syl: 'es-pe-*rar*',
    en: ['to wait'], de: ['warten'],
    forms: ['espero', 'esperas', 'espera', 'esperamos', 'esperan'],
    note: {
      en: 'As an instruction to one person: espera. It also means "to hope".',
      de: 'Als Aufforderung an eine Person: espera. Es bedeutet auch „hoffen“.',
    },
  },
  {
    id: 'cambiar', level: 9, es: 'cambiar', pos: 'verb', syl: 'cam-*biar*',
    en: ['to change'], de: ['wechseln', 'ändern'],
    forms: ['cambio', 'cambias', 'cambia', 'cambiamos', 'cambian'],
    note: {
      en: 'To change something. To switch to another one of the same kind it takes de: cambiar de pareja.',
      de: 'Etwas ändern. Für den Wechsel zu einem anderen derselben Art steht de: cambiar de pareja.',
    },
  },
  {
    id: 'mover', level: 9, es: 'mover', pos: 'verb', syl: 'mo-*ver*',
    en: ['to move'], de: ['bewegen'],
    forms: ['muevo', 'mueves', 'mueve', 'movemos', 'mueven'],
    note: {
      en: 'The o becomes ue when it is stressed: muevo, mueve. Not in movemos.',
      de: 'Das o wird zu ue, wenn es betont ist: muevo, mueve. Nicht in movemos.',
    },
  },
  {
    id: 'ven-aqui', level: 9, es: 'ven aquí', pos: 'phrase',
    en: ['come here'], de: ['komm her'],
    parts: [
      { es: 'ven', en: 'come', de: 'komm', form: { en: 'instruction form of venir, to come', de: 'Aufforderungsform von venir, kommen' } },
      { es: 'aquí', en: 'here', de: 'hier' },
    ],
    literal: { en: 'come here', de: 'komm hier' },
    note: {
      en: 'An instruction to one person. Ven is irregular and has to be learned as it is.',
      de: 'Eine Aufforderung an eine Person. Ven ist unregelmäßig und wird als Ganzes gelernt.',
    },
  },
  {
    id: 'dame', level: 9, es: 'dame', pos: 'expression', syl: '*da*-me',
    en: ['give me'], de: ['gib mir'],
    note: {
      en: 'Two words written as one: da, "give", and me, "to me". Followed by the thing: dame la mano.',
      de: 'Zwei Wörter, zusammengeschrieben: da, „gib“, und me, „mir“. Danach folgt die Sache: dame la mano.',
    },
  },
  {
    id: 'me-duele', level: 9, es: 'me duele …', pos: 'phrase',
    en: ['my … hurts'], de: ['mir tut … weh'],
    forms: ['me duelen'],
    parts: [
      { es: 'me', en: 'to me', de: 'mir' },
      { es: 'duele', en: 'it hurts', de: 'es tut weh', form: { en: 'él/ella form of doler', de: 'él/ella-Form von doler' } },
    ],
    literal: { en: 'to-me it-hurts …', de: 'mir es-tut-weh …' },
    note: {
      en: 'Works like me gusta: the body part is what hurts me. With several things it becomes me duelen: me duelen los pies.',
      de: 'Funktioniert wie me gusta: Der Körperteil tut mir weh. Bei mehreren Dingen heißt es me duelen: me duelen los pies.',
    },
  },
  {
    id: 'cuidado', level: 9, es: 'cuidado', pos: 'expression', syl: 'cui-*da*-do',
    en: ['careful!', 'watch out!'], de: ['Vorsicht!', 'Achtung!'],
    note: {
      en: 'A warning. With con it names the danger: cuidado con la cabeza.',
      de: 'Eine Warnung. Mit con nennt es die Gefahr: cuidado con la cabeza.',
    },
  },
  {
    id: 'asi', level: 9, es: 'así', pos: 'adverb', syl: 'a-*sí*',
    en: ['like this', 'like that'], de: ['so'],
    note: {
      en: 'Shows or confirms the way something is done: así, muy bien.',
      de: 'Zeigt oder bestätigt, wie etwas gemacht wird: así, muy bien.',
    },
  },
  {
    id: 'arriba', level: 9, es: 'arriba', pos: 'adverb', syl: 'a-*rri*-ba',
    en: ['up'], de: ['oben', 'nach oben'],
    note: {
      en: 'Up, and upwards. The rr is rolled.',
      de: 'Oben, und nach oben. Das rr wird gerollt.',
    },
  },
  {
    id: 'abajo', level: 9, es: 'abajo', pos: 'adverb', syl: 'a-*ba*-jo',
    en: ['down'], de: ['unten', 'nach unten'],
    note: {
      en: 'Down, and downwards.',
      de: 'Unten, und nach unten.',
    },
  },
  {
    id: 'adelante', level: 9, es: 'adelante', pos: 'adverb', syl: 'a-de-*lan*-te',
    en: ['forward'], de: ['nach vorne', 'vorwärts'],
    note: {
      en: 'Towards the front. Also said for "come in" and "go ahead".',
      de: 'In Richtung vorne. Auch für „herein“ und „nur zu“.',
    },
  },
  {
    id: 'atras', level: 9, es: 'atrás', pos: 'adverb', syl: 'a-*trás*',
    en: ['backwards', 'back'], de: ['nach hinten', 'zurück'],
    note: {
      en: 'Towards the back. Stressed on the last syllable.',
      de: 'In Richtung hinten. Auf der letzten Silbe betont.',
    },
  },
  {
    id: 'derecho-right', level: 9, es: 'derecho', pos: 'adjective', syl: 'de-*re*-cho',
    en: ['right'], de: ['rechter', 'rechte'],
    hint: { en: 'side', de: 'Seite' },
    feminine: 'derecha', forms: ['derechos', 'derechas'],
    hints: [{ en: 'el pie', de: 'el pie' }, { en: 'la mano', de: 'la mano' }],
    note: {
      en: 'The right side of the body: el pie derecho, la mano derecha. As a word on its own, derecho means "straight ahead".',
      de: 'Die rechte Körperseite: el pie derecho, la mano derecha. Allein stehend heißt derecho „geradeaus“.',
    },
  },
  {
    id: 'izquierdo', level: 9, es: 'izquierdo', pos: 'adjective', syl: 'iz-*quier*-do',
    en: ['left'], de: ['linker', 'linke'],
    feminine: 'izquierda', forms: ['izquierdos', 'izquierdas'],
    hints: [{ en: 'el pie', de: 'el pie' }, { en: 'la mano', de: 'la mano' }],
    note: {
      en: 'The left side: el pie izquierdo, la mano izquierda.',
      de: 'Die linke Seite: el pie izquierdo, la mano izquierda.',
    },
  },
  {
    id: 'mas', level: 9, es: 'más', pos: 'adverb', syl: '*más*',
    en: ['more'], de: ['mehr'],
    note: {
      en: 'More of something, and before a describing word "-er": más lento, slower. You know it from más despacio.',
      de: 'Mehr von etwas, und vor einem beschreibenden Wort die Steigerung: más lento, langsamer. Bekannt aus más despacio.',
    },
  },
  {
    id: 'menos', level: 9, es: 'menos', pos: 'adverb', syl: '*me*-nos',
    en: ['less'], de: ['weniger'],
    note: {
      en: 'The opposite of más: menos rápido, less fast.',
      de: 'Das Gegenteil von más: menos rápido, weniger schnell.',
    },
  },
  {
    id: 'lento', level: 9, es: 'lento', pos: 'adjective', syl: '*len*-to',
    en: ['slow'], de: ['langsam'],
    feminine: 'lenta', forms: ['lentos', 'lentas'],
    hints: [{ en: 'el paso', de: 'el paso' }, { en: 'la canción', de: 'la canción' }],
    note: {
      en: 'Describes a thing or person. For how something is done, despacio is also common.',
      de: 'Beschreibt eine Sache oder Person. Dafür, wie etwas getan wird, sagt man auch despacio.',
    },
  },
  {
    id: 'rapido', level: 9, es: 'rápido', pos: 'adjective', syl: '*rá*-pi-do',
    en: ['fast', 'quick'], de: ['schnell'],
    feminine: 'rápida', forms: ['rápidos', 'rápidas'],
    hints: [{ en: 'el paso', de: 'el paso' }, { en: 'la canción', de: 'la canción' }],
    note: {
      en: 'Stressed on the first syllable, shown by the accent. Also used for "quickly".',
      de: 'Auf der ersten Silbe betont, das zeigt der Akzent.',
    },
  },
  {
    id: 'facil', level: 9, es: 'fácil', pos: 'adjective', syl: '*fá*-cil',
    en: ['easy'], de: ['einfach', 'leicht'],
    forms: ['fáciles'],
    note: {
      en: 'The same form for masculine and feminine. Plural: fáciles.',
      de: 'Dieselbe Form für männlich und weiblich. Mehrzahl: fáciles.',
    },
  },
  {
    id: 'dificil', level: 9, es: 'difícil', pos: 'adjective', syl: 'di-*fí*-cil',
    en: ['difficult', 'hard'], de: ['schwierig', 'schwer'],
    forms: ['difíciles'],
    note: {
      en: 'The opposite of fácil. Plural: difíciles.',
      de: 'Das Gegenteil von fácil. Mehrzahl: difíciles.',
    },
  },
  {
    id: 'sin', level: 9, es: 'sin', pos: 'preposition', syl: '*sin*',
    en: ['without'], de: ['ohne'],
    note: {
      en: 'The opposite of con. Before a verb it takes the basic form: sin mirar, without looking.',
      de: 'Das Gegenteil von con. Vor einem Verb steht die Grundform: sin mirar, ohne zu schauen.',
    },
  },
  {
    id: 'primero', level: 9, es: 'primero', pos: 'adverb', syl: 'pri-*me*-ro',
    en: ['first'], de: ['zuerst'],
    note: {
      en: 'Starts a sequence. Después continues it.',
      de: 'Beginnt eine Reihenfolge. Después setzt sie fort.',
    },
  },

  // ── Level 10: Eating and drinking ────────────────────────────────────────────
  {
    id: 'querer', level: 10, es: 'querer', pos: 'verb', syl: 'que-*rer*',
    en: ['to want'], de: ['wollen', 'möchten'],
    forms: ['quiero', 'quieres', 'quiere', 'queremos', 'quieren'],
    past: ['quise', 'quisiste', 'quiso', 'quisimos', 'quisieron'],
    note: {
      en: 'The e becomes ie when it is stressed: quiero, quieres, quiere. Followed by a thing, or by a verb in its basic form: quiero bailar.',
      de: 'Das e wird zu ie, wenn es betont ist: quiero, quieres, quiere. Danach folgt eine Sache oder ein Verb in der Grundform: quiero bailar.',
    },
  },
  {
    id: 'algo', level: 10, es: 'algo', pos: 'pronoun', syl: '*al*-go',
    en: ['something', 'anything'], de: ['etwas'],
    note: {
      en: 'An unnamed thing: ¿quieres tomar algo?',
      de: 'Eine nicht genannte Sache: ¿quieres tomar algo?',
    },
  },
  {
    id: 'nada', level: 10, es: 'nada', pos: 'pronoun', syl: '*na*-da',
    en: ['nothing'], de: ['nichts'],
    note: {
      en: 'After the verb it needs no before it: no quiero nada. You know it from de nada.',
      de: 'Nach dem Verb braucht es no davor: no quiero nada. Bekannt aus de nada.',
    },
  },
  {
    id: 'otro', level: 10, es: 'otro', pos: 'adjective', syl: '*o*-tro',
    en: ['another', 'other'], de: ['noch ein', 'ein anderer'],
    feminine: 'otra', forms: ['otros', 'otras'],
    hints: [{ en: 'el café', de: 'el café' }, { en: 'la cerveza', de: 'la cerveza' }],
    note: {
      en: 'One more, or a different one. Never with un or una before it: otra cerveza. You know it from otra vez.',
      de: 'Noch eins, oder ein anderes. Nie mit un oder una davor: otra cerveza. Bekannt aus otra vez.',
    },
  },
  {
    id: 'ustedes', level: 10, es: 'ustedes', pos: 'pronoun', syl: 'us-*te*-des',
    en: ['you (several people)'], de: ['ihr'],
    note: {
      en: 'How you address two or more people in Latin America, friends included. It takes the same verb form as ellos. Spain uses vosotros for friends.',
      de: 'So spricht man in Lateinamerika zwei oder mehr Personen an, auch Freunde. Es bekommt dieselbe Verbform wie ellos. Spanien nimmt für Freunde vosotros.',
    },
  },
  {
    id: 'para-mi', level: 10, es: 'para mí', pos: 'phrase',
    en: ['for me'], de: ['für mich'],
    parts: [
      { es: 'para', en: 'for', de: 'für' },
      { es: 'mí', en: 'me', de: 'mich', form: { en: 'the form of yo after a preposition', de: 'die Form von yo nach einer Präposition' } },
    ],
    literal: { en: 'for me', de: 'für mich' },
    note: {
      en: 'How you say what you would like when ordering: para mí, un café.',
      de: 'So sagt man beim Bestellen, was man möchte: para mí, un café.',
    },
  },
  {
    id: 'cerveza', level: 10, es: 'cerveza', article: 'la', pos: 'noun', syl: 'cer-*ve*-za',
    en: ['beer'], de: ['Bier'],
    forms: ['cervezas'],
    note: {
      en: 'Both c and z sound like s.',
      de: 'C und z klingen beide wie ein scharfes s.',
    },
  },
  {
    id: 'vino', level: 10, es: 'vino', article: 'el', pos: 'noun', syl: '*vi*-no',
    en: ['wine'], de: ['Wein'],
    forms: ['vinos'],
    note: {
      en: 'The v sounds like a b.',
      de: 'Das v klingt wie ein b.',
    },
  },
  {
    id: 'jugo', level: 10, es: 'jugo', article: 'el', pos: 'noun', syl: '*ju*-go',
    en: ['juice'], de: ['Saft'],
    forms: ['jugos'],
    note: {
      en: 'The word in Latin America. In Spain it is el zumo.',
      de: 'Das Wort in Lateinamerika. In Spanien heißt es el zumo.',
    },
  },
  {
    id: 'botella', level: 10, es: 'botella', article: 'la', pos: 'noun', syl: 'bo-*te*-lla',
    en: ['bottle'], de: ['Flasche'],
    forms: ['botellas'],
    note: {
      en: 'With de for what is in it: una botella de agua.',
      de: 'Mit de für den Inhalt: una botella de agua.',
    },
  },
  {
    id: 'pan', level: 10, es: 'pan', article: 'el', pos: 'noun', syl: '*pan*',
    en: ['bread'], de: ['Brot'],
    note: {
      en: 'Bread in general, without an article after quiero and hay.',
      de: 'Brot allgemein, ohne Artikel nach quiero und hay.',
    },
  },
  {
    id: 'carne', level: 10, es: 'carne', article: 'la', pos: 'noun', syl: '*car*-ne',
    en: ['meat'], de: ['Fleisch'],
    note: {
      en: 'Feminine: la carne.',
      de: 'Weiblich: la carne.',
    },
  },
  {
    id: 'pollo', level: 10, es: 'pollo', article: 'el', pos: 'noun', syl: '*po*-llo',
    en: ['chicken'], de: ['Hähnchen', 'Huhn'],
    note: {
      en: 'The ll sounds like the y in "yes".',
      de: 'Das ll klingt wie ein j.',
    },
  },
  {
    id: 'arroz', level: 10, es: 'arroz', article: 'el', pos: 'noun', syl: 'a-*rroz*',
    en: ['rice'], de: ['Reis'],
    note: {
      en: 'Stressed on the last syllable, with a rolled rr.',
      de: 'Auf der letzten Silbe betont, mit gerolltem rr.',
    },
  },
  {
    id: 'ensalada', level: 10, es: 'ensalada', article: 'la', pos: 'noun', syl: 'en-sa-*la*-da',
    en: ['salad'], de: ['Salat'],
    forms: ['ensaladas'],
    note: {
      en: 'A dish of raw vegetables.',
      de: 'Ein Gericht aus rohem Gemüse.',
    },
  },
  {
    id: 'mesa', level: 10, es: 'mesa', article: 'la', pos: 'noun', syl: '*me*-sa',
    en: ['table'], de: ['Tisch'],
    forms: ['mesas'],
    note: {
      en: 'With para for the number of people: una mesa para dos.',
      de: 'Mit para für die Zahl der Personen: una mesa para dos.',
    },
  },
  {
    id: 'cuenta', level: 10, es: 'cuenta', article: 'la', pos: 'noun', syl: '*cuen*-ta',
    en: ['bill', 'check'], de: ['Rechnung'],
    forms: ['cuentas'],
    note: {
      en: 'What you ask for at the end: la cuenta, por favor.',
      de: 'Worum man am Ende bittet: la cuenta, por favor.',
    },
  },
  {
    id: 'costar', level: 10, es: 'costar', pos: 'verb', syl: 'cos-*tar*',
    en: ['to cost'], de: ['kosten'],
    forms: ['cuesta', 'cuestan'],
    note: {
      en: 'The o becomes ue when it is stressed: cuesta, it costs; cuestan, they cost.',
      de: 'Das o wird zu ue, wenn es betont ist: cuesta, es kostet; cuestan, sie kosten.',
    },
  },
  {
    id: 'euro', level: 10, es: 'euro', article: 'el', pos: 'noun', syl: '*eu*-ro',
    en: ['euro'], de: ['Euro'],
    forms: ['euros'],
    note: {
      en: 'Three sounds in two syllables: eu-ro, with e and u glided together.',
      de: 'Zwei Silben: eu-ro, wobei e und u ineinander gleiten, nicht wie deutsches „oi“.',
    },
  },
  {
    id: 'pagar', level: 10, es: 'pagar', pos: 'verb', syl: 'pa-*gar*',
    en: ['to pay'], de: ['bezahlen', 'zahlen'],
    forms: ['pago', 'pagas', 'paga', 'pagamos', 'pagan'],
    note: {
      en: 'The thing you pay for follows directly: pago la cuenta.',
      de: 'Die Sache folgt direkt: pago la cuenta.',
    },
  },
  {
    id: 'invitar', level: 10, es: 'invitar', pos: 'verb', syl: 'in-vi-*tar*',
    en: ['to invite', 'to treat'], de: ['einladen'],
    forms: ['invito', 'invitas', 'invita', 'invitamos', 'invitan'],
    note: {
      en: 'To invite someone, and to pay for someone: hoy invito yo, today it is on me.',
      de: 'Jemanden einladen, auch zum Essen oder Trinken: hoy invito yo, heute lade ich ein.',
    },
  },
  {
    id: 'caro', level: 10, es: 'caro', pos: 'adjective', syl: '*ca*-ro',
    en: ['expensive'], de: ['teuer'],
    feminine: 'cara', forms: ['caros', 'caras'],
    hints: [{ en: 'el vino', de: 'el vino' }, { en: 'la cerveza', de: 'la cerveza' }],
    note: {
      en: 'With a single r. Carro, with rr, is a car.',
      de: 'Mit einfachem r. Carro, mit rr, ist ein Auto.',
    },
  },
  {
    id: 'barato', level: 10, es: 'barato', pos: 'adjective', syl: 'ba-*ra*-to',
    en: ['cheap'], de: ['billig', 'günstig'],
    feminine: 'barata', forms: ['baratos', 'baratas'],
    hints: [{ en: 'el vino', de: 'el vino' }, { en: 'la cerveza', de: 'la cerveza' }],
    note: {
      en: 'The opposite of caro.',
      de: 'Das Gegenteil von caro.',
    },
  },
  {
    id: 'frio', level: 10, es: 'frío', pos: 'adjective', syl: '*frí*-o',
    en: ['cold'], de: ['kalt'],
    feminine: 'fría', forms: ['fríos', 'frías'],
    hints: [{ en: 'el café', de: 'el café' }, { en: 'la cerveza', de: 'la cerveza' }],
    note: {
      en: 'For food and drink it goes with estar: la cerveza está fría.',
      de: 'Bei Essen und Getränken steht es mit estar: la cerveza está fría.',
    },
  },
  {
    id: 'caliente', level: 10, es: 'caliente', pos: 'adjective', syl: 'ca-*lien*-te',
    en: ['hot', 'warm'], de: ['heiß', 'warm'],
    forms: ['calientes'],
    note: {
      en: 'The same form for masculine and feminine. For food and drink, not for the weather.',
      de: 'Dieselbe Form für männlich und weiblich. Für Essen und Getränke, nicht für das Wetter.',
    },
  },
  {
    id: 'rico', level: 10, es: 'rico', pos: 'adjective', syl: '*ri*-co',
    en: ['tasty', 'delicious'], de: ['lecker'],
    feminine: 'rica', forms: ['ricos', 'ricas'],
    hints: [{ en: 'el pollo', de: 'el pollo' }, { en: 'la ensalada', de: 'la ensalada' }],
    note: {
      en: 'For food and drink, with estar: está muy rico. With ser, about a person, it means "rich".',
      de: 'Für Essen und Getränke, mit estar: está muy rico. Mit ser, über eine Person, heißt es „reich“.',
    },
  },
  {
    id: 'tengo-sed', level: 10, es: 'tengo sed', pos: 'phrase',
    en: ['I am thirsty'], de: ['ich habe Durst', 'ich bin durstig'],
    parts: [
      { es: 'tengo', en: 'I have', de: 'ich habe', person: 'yo', form: { en: 'yo form of tener', de: 'yo-Form von tener' } },
      { es: 'sed', en: 'thirst', de: 'Durst' },
    ],
    literal: { en: 'I-have thirst', de: 'ich-habe Durst' },
    note: {
      en: 'Like tengo hambre: Spanish has thirst.',
      de: 'Wie tengo hambre: Das Spanische hat Durst.',
    },
  },
  {
    id: 'salud', level: 10, es: 'salud', pos: 'expression', syl: 'sa-*lud*',
    en: ['cheers!'], de: ['Prost!', 'zum Wohl!'],
    note: {
      en: 'Said when raising a glass. The word means "health", la salud.',
      de: 'Sagt man beim Anstoßen. Das Wort bedeutet „Gesundheit“, la salud.',
    },
  },
  {
    id: 'quince', level: 10, es: 'quince', pos: 'number', syl: '*quin*-ce',
    en: ['fifteen'], de: ['fünfzehn'],
    note: {
      en: 'The qu sounds like k, the c like s.',
      de: 'Das qu klingt wie k, das c wie ein scharfes s.',
    },
  },
  {
    id: 'veinte', level: 10, es: 'veinte', pos: 'number', syl: '*vein*-te',
    en: ['twenty'], de: ['zwanzig'],
    note: {
      en: 'Two syllables: vein-te. The v sounds like a b.',
      de: 'Zwei Silben: vein-te. Das v klingt wie ein b.',
    },
  },
  {
    id: 'cincuenta', level: 10, es: 'cincuenta', pos: 'number', syl: 'cin-*cuen*-ta',
    en: ['fifty'], de: ['fünfzig'],
    note: {
      en: 'From cinco, five. The tens end in -enta.',
      de: 'Von cinco, fünf. Die Zehner enden auf -enta.',
    },
  },
  {
    id: 'cien', level: 10, es: 'cien', pos: 'number', syl: '*cien*',
    en: ['a hundred', 'one hundred'], de: ['hundert'],
    note: {
      en: 'Without un before it: cien euros.',
      de: 'Ohne un davor: cien euros.',
    },
  },

  // ── Level 11: When and where ─────────────────────────────────────────────────
  {
    id: 'ir', level: 11, es: 'ir', pos: 'verb', syl: '*ir*',
    en: ['to go'], de: ['gehen', 'fahren'],
    forms: ['voy', 'vas', 'va', 'vamos', 'van'],
    past: ['fui', 'fuiste', 'fue', 'fuimos', 'fueron'],
    note: {
      en: 'Irregular in every form: voy, vas, va, vamos, van. The place follows after a: voy a casa. Vamos also means "let\'s go".',
      de: 'In jeder Form unregelmäßig: voy, vas, va, vamos, van. Der Ort folgt nach a: voy a casa. Vamos heißt auch „los geht\'s“.',
    },
  },
  {
    id: 'adonde', level: 11, es: 'adónde', pos: 'question', syl: 'a-*dón*-de',
    en: ['where to?'], de: ['wohin?'],
    accept: ['a dónde'],
    note: {
      en: 'Asks for a destination. It is a and dónde written as one word, and a dónde in two words is just as right.',
      de: 'Fragt nach einem Ziel. Es ist a und dónde in einem Wort, und a dónde in zwei Wörtern ist genauso richtig.',
    },
  },
  {
    id: 'salir', level: 11, es: 'salir', pos: 'verb', syl: 'sa-*lir*',
    en: ['to go out', 'to leave'], de: ['ausgehen', 'weggehen'],
    forms: ['salgo', 'sales', 'sale', 'salimos', 'salen'],
    note: {
      en: 'To go out in the evening, and to leave a place: salgo del trabajo. The yo form is irregular: salgo.',
      de: 'Abends ausgehen, und einen Ort verlassen: salgo del trabajo. Die yo-Form ist unregelmäßig: salgo.',
    },
  },
  {
    id: 'volver', level: 11, es: 'volver', pos: 'verb', syl: 'vol-*ver*',
    en: ['to return', 'to come back', 'to go back'], de: ['zurückkommen', 'zurückkehren'],
    forms: ['vuelvo', 'vuelves', 'vuelve', 'volvemos', 'vuelven'],
    participle: 'vuelto',
    note: {
      en: 'The o becomes ue when it is stressed: vuelvo. Both v sound like b.',
      de: 'Das o wird zu ue, wenn es betont ist: vuelvo. Beide v klingen wie b.',
    },
  },
  {
    id: 'llamar', level: 11, es: 'llamar', pos: 'verb', syl: 'lla-*mar*',
    en: ['to call'], de: ['anrufen', 'rufen', 'nennen'],
    forms: ['llamo', 'llamas', 'llama', 'llamamos', 'llaman'],
    note: {
      en: 'To phone someone, and to call out. Me llamo is this verb: "I call myself".',
      de: 'Jemanden anrufen, und rufen. Me llamo ist dieses Verb: „ich nenne mich“.',
    },
  },
  {
    id: 'me', level: 11, es: 'me', pos: 'pronoun', syl: '*me*',
    en: ['me, to me'], de: ['mich, mir'],
    note: {
      en: 'Stands before the verb: ¿me llamas?, will you call me? You know it from me llamo and me gusta.',
      de: 'Steht vor dem Verb: ¿me llamas?, rufst du mich an? Bekannt aus me llamo und me gusta.',
    },
  },
  {
    id: 'te', level: 11, es: 'te', pos: 'pronoun', syl: '*te*',
    en: ['you, to you'], de: ['dich, dir'],
    note: {
      en: 'The person something is done to or for, when that is the one you call tú. It stands before the verb: te llamo, I will call you.',
      de: 'Die Person, der oder für die etwas getan wird, wenn man sie mit tú anspricht. Es steht vor dem Verb: te llamo, ich rufe dich an.',
    },
  },
  {
    id: 'nos-vemos', level: 11, es: 'nos vemos', pos: 'phrase',
    en: ['see you', 'we will meet'], de: ['wir sehen uns', 'bis dann'],
    parts: [
      { es: 'nos', en: 'each other, us', de: 'uns' },
      { es: 'vemos', en: 'we see', de: 'wir sehen', person: 'nosotros', form: { en: 'nosotros form of ver', de: 'nosotros-Form von ver' } },
    ],
    literal: { en: 'each-other we-see', de: 'uns wir-sehen' },
    note: {
      en: 'Fixes a meeting, nos vemos a las ocho, and on its own says goodbye.',
      de: 'Legt ein Treffen fest, nos vemos a las ocho, und verabschiedet allein stehend.',
    },
  },
  {
    id: 'de-acuerdo', level: 11, es: 'de acuerdo', pos: 'phrase',
    en: ['agreed', 'all right', 'OK'], de: ['einverstanden', 'in Ordnung'],
    parts: [
      { es: 'de', en: 'of', de: 'von' },
      { es: 'acuerdo', en: 'agreement', de: 'Einigung', form: { en: 'el acuerdo', de: 'el acuerdo' } },
    ],
    literal: { en: 'of agreement', de: 'von Einigung' },
    note: {
      en: 'Says yes to a suggestion. Understood everywhere.',
      de: 'Stimmt einem Vorschlag zu. Wird überall verstanden.',
    },
  },
  {
    id: 'perfecto', level: 11, es: 'perfecto', pos: 'adjective', syl: 'per-*fec*-to',
    en: ['perfect'], de: ['perfekt'],
    feminine: 'perfecta', forms: ['perfectos', 'perfectas'],
    hints: [{ en: 'el plan', de: 'el plan' }, { en: 'la noche', de: 'la noche' }],
    note: {
      en: 'Also said on its own to agree: ¡perfecto!',
      de: 'Auch allein als Zustimmung: ¡perfecto!',
    },
  },
  {
    id: 'entonces', level: 11, es: 'entonces', pos: 'adverb', syl: 'en-*ton*-ces',
    en: ['then', 'so'], de: ['dann', 'also'],
    note: {
      en: 'Draws a conclusion or sums up: entonces, ¿a las ocho?',
      de: 'Zieht einen Schluss oder fasst zusammen: entonces, ¿a las ocho?',
    },
  },
  {
    id: 'hasta', level: 11, es: 'hasta', pos: 'preposition', syl: '*has*-ta',
    en: ['until', 'up to'], de: ['bis'],
    note: {
      en: 'Marks the end of a time or a way: hasta las diez. You know it from hasta luego.',
      de: 'Nennt das Ende einer Zeit oder Strecke: hasta las diez. Bekannt aus hasta luego.',
    },
  },
  {
    id: 'desde', level: 11, es: 'desde', pos: 'preposition', syl: '*des*-de',
    en: ['since', 'from'], de: ['seit', 'ab', 'von'],
    hint: { en: 'a starting point', de: 'ein Anfangspunkt' },
    note: {
      en: 'Marks the start of a time or a way: desde las ocho hasta las diez. You know it from desde hace.',
      de: 'Nennt den Anfang einer Zeit oder Strecke: desde las ocho hasta las diez. Bekannt aus desde hace.',
    },
  },
  {
    id: 'antes', level: 11, es: 'antes', pos: 'adverb', syl: '*an*-tes',
    en: ['before', 'earlier'], de: ['vorher', 'davor'],
    note: {
      en: 'The opposite of después. Before a noun or verb it needs de: antes de la fiesta.',
      de: 'Das Gegenteil von después. Vor einem Nomen oder Verb braucht es de: antes de la fiesta.',
    },
  },
  {
    id: 'luego', level: 11, es: 'luego', pos: 'adverb', syl: '*lue*-go',
    en: ['later', 'then'], de: ['später', 'dann'],
    note: {
      en: 'A little later, or the next step in a sequence. You know it from hasta luego.',
      de: 'Etwas später, oder der nächste Schritt in einer Reihenfolge. Bekannt aus hasta luego.',
    },
  },
  {
    id: 'pronto', level: 11, es: 'pronto', pos: 'adverb', syl: '*pron*-to',
    en: ['soon'], de: ['bald'],
    note: {
      en: 'In a short time: llego pronto. Hasta pronto is "see you soon".',
      de: 'In kurzer Zeit: llego pronto. Hasta pronto heißt „bis bald“.',
    },
  },
  {
    id: 'ya', level: 11, es: 'ya', pos: 'adverb', syl: '*ya*',
    en: ['already', 'now'], de: ['schon', 'jetzt'],
    note: {
      en: 'Something has happened or is so by now: ya tengo la entrada. Ya voy means "I am coming".',
      de: 'Etwas ist inzwischen geschehen oder der Fall: ya tengo la entrada. Ya voy heißt „ich komme schon“.',
    },
  },
  {
    id: 'todavia', level: 11, es: 'todavía', pos: 'adverb', syl: 'to-da-*ví*-a',
    en: ['still', 'yet'], de: ['noch'],
    note: {
      en: 'Something goes on, or has not happened so far: todavía no, not yet.',
      de: 'Etwas dauert an, oder ist bisher nicht geschehen: todavía no, noch nicht.',
    },
  },
  {
    id: 'proximo', level: 11, es: 'próximo', pos: 'adjective', syl: '*pró*-xi-mo',
    en: ['next'], de: ['nächster', 'nächste'],
    feminine: 'próxima', forms: ['próximos', 'próximas'],
    hints: [{ en: 'el sábado', de: 'el sábado' }, { en: 'la semana', de: 'la semana' }],
    note: {
      en: 'The one that comes next. It stands before the noun: el próximo sábado, la próxima semana.',
      de: 'Der oder die Nächste. Es steht vor dem Nomen: el próximo sábado, la próxima semana.',
    },
  },
  {
    id: 'juntos', level: 11, es: 'juntos', pos: 'adjective', syl: '*jun*-tos',
    en: ['together'], de: ['zusammen', 'gemeinsam'],
    feminine: 'juntas',
    hints: [{ en: 'at least one man', de: 'mindestens ein Mann' }, { en: 'only women', de: 'nur Frauen' }],
    note: {
      en: 'Always plural. Juntas for a group of women only.',
      de: 'Immer in der Mehrzahl. Juntas bei einer Gruppe nur aus Frauen.',
    },
  },
  {
    id: 'plan', level: 11, es: 'plan', article: 'el', pos: 'noun', syl: '*plan*',
    en: ['plan'], de: ['Plan'],
    forms: ['planes'],
    note: {
      en: 'Often in the plural: ¿tienes planes?',
      de: 'Oft in der Mehrzahl: ¿tienes planes?',
    },
  },
  {
    id: 'cumpleanos', level: 11, es: 'cumpleaños', article: 'el', pos: 'noun', syl: 'cum-ple-*a*-ños',
    en: ['birthday'], de: ['Geburtstag'],
    note: {
      en: 'From cumplir, to complete, and años, years. It ends in s in the singular too: el cumpleaños.',
      de: 'Von cumplir, vollenden, und años, Jahre. Es endet auch in der Einzahl auf s: el cumpleaños.',
    },
  },
  {
    id: 'concierto', level: 11, es: 'concierto', article: 'el', pos: 'noun', syl: 'con-*cier*-to',
    en: ['concert'], de: ['Konzert'],
    forms: ['conciertos'],
    note: {
      en: 'The first c sounds like k, the second like s.',
      de: 'Das erste c klingt wie k, das zweite wie ein scharfes s.',
    },
  },
  {
    id: 'cine', level: 11, es: 'cine', article: 'el', pos: 'noun', syl: '*ci*-ne',
    en: ['cinema', 'movie theater', 'the movies'], de: ['Kino'],
    forms: ['cines'],
    note: {
      en: 'The place where films are shown: vamos al cine.',
      de: 'Der Ort, an dem Filme laufen: vamos al cine.',
    },
  },
  {
    id: 'taller', level: 11, es: 'taller', article: 'el', pos: 'noun', syl: 'ta-*ller*',
    en: ['workshop'], de: ['Workshop', 'Werkstatt'],
    forms: ['talleres'],
    note: {
      en: 'A class on one topic, such as a dance workshop at a festival. Stressed on the last syllable.',
      de: 'Ein Kurs zu einem Thema, etwa ein Tanzworkshop auf einem Festival. Auf der letzten Silbe betont.',
    },
  },
  {
    id: 'festival', level: 11, es: 'festival', article: 'el', pos: 'noun', syl: 'fes-ti-*val*',
    en: ['festival'], de: ['Festival'],
    forms: ['festivales'],
    note: {
      en: 'Stressed on the last syllable. Plural: los festivales.',
      de: 'Auf der letzten Silbe betont. Mehrzahl: los festivales.',
    },
  },
  {
    id: 'entrada', level: 11, es: 'entrada', article: 'la', pos: 'noun', syl: 'en-*tra*-da',
    en: ['ticket', 'entrance'], de: ['Eintrittskarte', 'Eingang'],
    forms: ['entradas'],
    note: {
      en: 'The ticket for an event, and the way in.',
      de: 'Die Karte für eine Veranstaltung, und der Eingang.',
    },
  },
  {
    id: 'tren', level: 11, es: 'tren', article: 'el', pos: 'noun', syl: '*tren*',
    en: ['train'], de: ['Zug'],
    forms: ['trenes'],
    note: {
      en: 'How you travel takes en: voy en tren.',
      de: 'Das Verkehrsmittel steht mit en: voy en tren.',
    },
  },
  {
    id: 'carro', level: 11, es: 'carro', article: 'el', pos: 'noun', syl: '*ca*-rro',
    en: ['car'], de: ['Auto'],
    forms: ['carros'],
    note: {
      en: 'The usual word in much of Latin America. You also hear auto, and in Spain coche. With rr: caro, with one r, means "expensive".',
      de: 'Das übliche Wort in weiten Teilen Lateinamerikas. Man hört auch auto, in Spanien coche. Mit rr: caro, mit einem r, heißt „teuer“.',
    },
  },
  {
    id: 'autobus', level: 11, es: 'autobús', article: 'el', pos: 'noun', syl: 'au-to-*bús*',
    en: ['bus'], de: ['Bus'],
    forms: ['autobuses'],
    note: {
      en: 'Understood everywhere. Many countries have a local word of their own. Plural without accent: autobuses.',
      de: 'Wird überall verstanden. Viele Länder haben ein eigenes Wort dafür. Mehrzahl ohne Akzent: autobuses.',
    },
  },

  // ── Level 12: Want, can, must ────────────────────────────────────────────────
  {
    id: 'poder', level: 12, es: 'poder', pos: 'verb', syl: 'po-*der*',
    en: ['can', 'to be able to'], de: ['können'],
    forms: ['puedo', 'puedes', 'puede', 'podemos', 'pueden'],
    past: ['pude', 'pudiste', 'pudo', 'pudimos', 'pudieron'],
    note: {
      en: 'The o becomes ue when it is stressed: puedo, puedes. Followed by a verb in its basic form: puedo venir. You know it from ¿puedes repetir?',
      de: 'Das o wird zu ue, wenn es betont ist: puedo, puedes. Danach folgt ein Verb in der Grundform: puedo venir. Bekannt aus ¿puedes repetir?',
    },
  },
  {
    id: 'venir', level: 12, es: 'venir', pos: 'verb', syl: 've-*nir*',
    en: ['to come'], de: ['kommen'],
    forms: ['vengo', 'vienes', 'viene', 'venimos', 'vienen'],
    past: ['vine', 'viniste', 'vino', 'vinimos', 'vinieron'],
    note: {
      en: 'The yo form is vengo, and the e becomes ie in vienes, viene, vienen. As an instruction: ven.',
      de: 'Die yo-Form ist vengo, und das e wird zu ie in vienes, viene, vienen. Als Aufforderung: ven.',
    },
  },
  {
    id: 'saber', level: 12, es: 'saber', pos: 'verb', syl: 'sa-*ber*',
    en: ['to know', 'to know how to'], de: ['wissen', 'können'],
    forms: ['sé', 'sabes', 'sabe', 'sabemos', 'saben'],
    past: ['supe', 'supiste', 'supo', 'supimos', 'supieron'],
    note: {
      en: 'To know a fact, and with a verb in its basic form to know how to do something: sé bailar. The yo form is sé.',
      de: 'Eine Tatsache wissen, und mit einem Verb in der Grundform etwas können: sé bailar. Die yo-Form ist sé.',
    },
  },
  {
    id: 'creer', level: 12, es: 'creer', pos: 'verb', syl: 'cre-*er*',
    en: ['to think', 'to believe'], de: ['glauben', 'denken'],
    hint: { en: 'to be of an opinion', de: 'eine Meinung haben' },
    forms: ['creo', 'crees', 'cree', 'creemos', 'creen'],
    note: {
      en: 'Gives an opinion, usually with que: creo que sí, I think so.',
      de: 'Drückt eine Meinung aus, meist mit que: creo que sí, ich glaube schon.',
    },
  },
  {
    id: 'ayudar', level: 12, es: 'ayudar', pos: 'verb', syl: 'a-yu-*dar*',
    en: ['to help'], de: ['helfen'],
    forms: ['ayudo', 'ayudas', 'ayuda', 'ayudamos', 'ayudan'],
    note: {
      en: 'The y sounds like in "yes". The person comes before the verb: ¿me ayudas?',
      de: 'Das y klingt wie ein j. Die Person steht vor dem Verb: ¿me ayudas?',
    },
  },
  {
    id: 'ensenar', level: 12, es: 'enseñar', pos: 'verb', syl: 'en-se-*ñar*',
    en: ['to teach', 'to show'], de: ['beibringen', 'zeigen'],
    forms: ['enseño', 'enseñas', 'enseña', 'enseñamos', 'enseñan'],
    note: {
      en: 'To teach someone something, and to show it: ¿me enseñas este paso?',
      de: 'Jemandem etwas beibringen, und es zeigen: ¿me enseñas este paso?',
    },
  },
  {
    id: 'comprar', level: 12, es: 'comprar', pos: 'verb', syl: 'com-*prar*',
    en: ['to buy'], de: ['kaufen'],
    forms: ['compro', 'compras', 'compra', 'compramos', 'compran'],
    note: {
      en: 'Regular, on -ar.',
      de: 'Regelmäßig, auf -ar.',
    },
  },
  {
    id: 'terminar', level: 12, es: 'terminar', pos: 'verb', syl: 'ter-mi-*nar*',
    en: ['to finish', 'to end'], de: ['aufhören', 'beenden', 'enden'],
    forms: ['termino', 'terminas', 'termina', 'terminamos', 'terminan'],
    note: {
      en: 'The opposite of empezar: la clase termina a las diez.',
      de: 'Das Gegenteil von empezar: la clase termina a las diez.',
    },
  },
  {
    id: 'que-that', level: 12, es: 'que', pos: 'conjunction', syl: '*que*',
    en: ['that'], de: ['dass'],
    hint: { en: 'joins two sentences', de: 'verbindet zwei Sätze' },
    note: {
      en: 'Links two parts of a sentence: creo que sí. English often drops "that", Spanish never drops que. Without an accent, unlike the question word qué.',
      de: 'Verbindet zwei Satzteile: creo que sí. Ohne Akzent, anders als das Fragewort qué.',
    },
  },
  {
    id: 'tener-que', level: 12, es: 'tener que …', pos: 'phrase',
    en: ['to have to …', 'must …'], de: ['müssen …'],
    parts: [
      { es: 'tener', en: 'to have', de: 'haben' },
      { es: 'que', en: 'that', de: 'dass' },
    ],
    literal: { en: 'to-have that …', de: 'haben dass …' },
    note: {
      en: 'Says what is necessary. Tener changes with the person, que stays, and the next verb is in its basic form: tengo que trabajar.',
      de: 'Sagt, was nötig ist. Tener richtet sich nach der Person, que bleibt, und das nächste Verb steht in der Grundform: tengo que trabajar.',
    },
  },
  {
    id: 'ir-a', level: 12, es: 'ir a …', pos: 'phrase',
    en: ['to be going to …'], de: ['werden …', 'vorhaben zu …'],
    parts: [
      { es: 'ir', en: 'to go', de: 'gehen' },
      { es: 'a', en: 'to', de: 'zu' },
    ],
    literal: { en: 'to-go to …', de: 'gehen zu …' },
    note: {
      en: 'Says what is going to happen. Ir changes with the person, and the next verb is in its basic form: voy a descansar, I am going to rest.',
      de: 'Sagt, was geschehen wird. Ir richtet sich nach der Person, und das nächste Verb steht in der Grundform: voy a descansar, ich werde mich ausruhen.',
    },
  },
  {
    id: 'me-gustaria', level: 12, es: 'me gustaría …', pos: 'phrase',
    en: ['I would like to …', 'I would like …'], de: ['ich würde gern …', 'ich möchte …'],
    parts: [
      { es: 'me', en: 'to me', de: 'mir' },
      { es: 'gustaría', en: 'would please', de: 'würde gefallen', form: { en: 'from gustar, to please', de: 'von gustar, gefallen' } },
    ],
    literal: { en: 'to-me would-please …', de: 'mir würde-gefallen …' },
    note: {
      en: 'A softer way to say quiero. It is me gusta moved into "would": it would please me.',
      de: 'Eine sanftere Art, quiero zu sagen. Es ist me gusta in der Möglichkeitsform: es würde mir gefallen.',
    },
  },
  {
    id: 'te-gustaria', level: 12, es: '¿te gustaría …?', pos: 'phrase',
    en: ['would you like to …?', 'would you like …?'], de: ['würdest du gern …?', 'möchtest du …?'],
    parts: [
      { es: 'te', en: 'to you', de: 'dir' },
      { es: 'gustaría', en: 'would please', de: 'würde gefallen', form: { en: 'from gustar, to please', de: 'von gustar, gefallen' } },
    ],
    literal: { en: 'to-you would-please …?', de: 'dir würde-gefallen …?' },
    note: {
      en: 'A polite way to invite someone: ¿te gustaría venir?',
      de: 'Eine höfliche Art, jemanden einzuladen: ¿te gustaría venir?',
    },
  },
  {
    id: 'tengo-ganas-de', level: 12, es: 'tengo ganas de …', pos: 'phrase',
    en: ['I feel like …'], de: ['ich habe Lust auf …', 'ich habe Lust zu …'],
    parts: [
      { es: 'tengo', en: 'I have', de: 'ich habe', person: 'yo', form: { en: 'yo form of tener', de: 'yo-Form von tener' } },
      { es: 'ganas', en: 'desire, appetite', de: 'Lust', form: { en: 'las ganas', de: 'las ganas' } },
      { es: 'de', en: 'of', de: 'von' },
    ],
    literal: { en: 'I-have desire of …', de: 'ich-habe Lust von …' },
    note: {
      en: 'Says what you are in the mood for. With no before it: no tengo ganas de salir.',
      de: 'Sagt, worauf man Lust hat. Mit no davor: no tengo ganas de salir.',
    },
  },
  {
    id: 'claro-que-si', level: 12, es: 'claro que sí', pos: 'phrase',
    en: ['yes, of course', 'of course'], de: ['aber sicher', 'na klar'],
    parts: [
      { es: 'claro', en: 'clear', de: 'klar' },
      { es: 'que', en: 'that', de: 'dass' },
      { es: 'sí', en: 'yes', de: 'ja' },
    ],
    literal: { en: 'clear that yes', de: 'klar dass ja' },
    note: {
      en: 'A warm yes to an invitation or a request.',
      de: 'Ein herzliches Ja auf eine Einladung oder Bitte.',
    },
  },
  {
    id: 'que-pena', level: 12, es: '¡qué pena!', pos: 'phrase',
    en: ['what a pity!', 'what a shame!'], de: ['wie schade!'],
    parts: [
      { es: 'qué', en: 'what a, how', de: 'was für, wie', form: { en: 'in exclamations', de: 'in Ausrufen' } },
      { es: 'pena', en: 'pity, sorrow', de: 'Kummer, Bedauern', form: { en: 'la pena', de: 'la pena' } },
    ],
    literal: { en: 'what pity!', de: 'was-für Bedauern!' },
    note: {
      en: 'What you say when someone cannot come.',
      de: 'Was man sagt, wenn jemand nicht kommen kann.',
    },
  },
  {
    id: 'si-if', level: 12, es: 'si', pos: 'conjunction', syl: '*si*',
    en: ['if'], de: ['wenn', 'falls'],
    note: {
      en: 'Names a condition: si quieres, if you want. Without an accent, unlike sí, "yes".',
      de: 'Nennt eine Bedingung: si quieres, wenn du willst. Ohne Akzent, anders als sí, „ja“.',
    },
  },
  {
    id: 'por', level: 12, es: 'por', pos: 'preposition', syl: '*por*',
    en: ['because of', 'for', 'through'], de: ['wegen', 'für', 'durch'],
    note: {
      en: 'Names the reason or the way: gracias por venir, thank you for coming. You know it from por favor, por qué and por la mañana. For a goal or a receiver Spanish uses para.',
      de: 'Nennt den Grund oder den Weg: gracias por venir, danke fürs Kommen. Bekannt aus por favor, por qué und por la mañana. Für ein Ziel oder einen Empfänger steht para.',
    },
  },
  {
    id: 'tampoco', level: 12, es: 'tampoco', pos: 'adverb', syl: 'tam-*po*-co',
    en: ['neither', 'not either'], de: ['auch nicht'],
    note: {
      en: 'The no-version of también: yo tampoco, me neither.',
      de: 'Die verneinte Form von también: yo tampoco, ich auch nicht.',
    },
  },
  {
    id: 'quizas', level: 12, es: 'quizás', pos: 'adverb', syl: 'qui-*zás*',
    en: ['maybe', 'perhaps'], de: ['vielleicht'],
    accept: ['quizá'],
    note: {
      en: 'Leaves a question open: quizás otro día. Also written quizá.',
      de: 'Lässt eine Frage offen: quizás otro día. Auch quizá geschrieben.',
    },
  },
  {
    id: 'mejor', level: 12, es: 'mejor', pos: 'adjective', syl: 'me-*jor*',
    en: ['better'], de: ['besser'],
    forms: ['mejores'],
    note: {
      en: 'The "more" form of bueno and bien, without más. Also a suggestion: mejor mañana, better tomorrow.',
      de: 'Die Steigerung von bueno und bien, ohne más. Auch als Vorschlag: mejor mañana, lieber morgen.',
    },
  },
  {
    id: 'demasiado', level: 12, es: 'demasiado', pos: 'adverb', syl: 'de-ma-*sia*-do',
    en: ['too', 'too much'], de: ['zu', 'zu viel'],
    forms: ['demasiada', 'demasiados', 'demasiadas'],
    note: {
      en: 'More than is good: es demasiado tarde, it is too late.',
      de: 'Mehr, als gut ist: es demasiado tarde, es ist zu spät.',
    },
  },
  {
    id: 'solo', level: 12, es: 'solo', pos: 'adjective', syl: '*so*-lo',
    en: ['alone', 'only'], de: ['allein', 'nur'],
    feminine: 'sola', forms: ['solos', 'solas'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'Alone: voy solo, voy sola. Before a number or a verb it means "only" and does not change: solo tengo diez euros.',
      de: 'Allein: voy solo, voy sola. Vor einer Zahl oder einem Verb heißt es „nur“ und bleibt unverändert: solo tengo diez euros.',
    },
  },
  {
    id: 'ocupado', level: 12, es: 'ocupado', pos: 'adjective', syl: 'o-cu-*pa*-do',
    en: ['busy'], de: ['beschäftigt'],
    feminine: 'ocupada', forms: ['ocupados', 'ocupadas'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'A state, so it goes with estar: estoy ocupada.',
      de: 'Ein Zustand, deshalb mit estar: estoy ocupada.',
    },
  },
  {
    id: 'enfermo', level: 12, es: 'enfermo', pos: 'adjective', syl: 'en-*fer*-mo',
    en: ['ill', 'sick'], de: ['krank'],
    feminine: 'enferma', forms: ['enfermos', 'enfermas'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'A state, so it goes with estar: estoy enfermo.',
      de: 'Ein Zustand, deshalb mit estar: estoy enfermo.',
    },
  },
  {
    id: 'seguro', level: 12, es: 'seguro', pos: 'adjective', syl: 'se-*gu*-ro',
    en: ['sure', 'certain'], de: ['sicher'],
    feminine: 'segura', forms: ['seguros', 'seguras'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'With estar: no estoy segura. As a question on its own: ¿seguro?, are you sure?',
      de: 'Mit estar: no estoy segura. Als Frage allein: ¿seguro?, sicher?',
    },
  },
  {
    id: 'idea', level: 12, es: 'idea', article: 'la', pos: 'noun', syl: 'i-*de*-a',
    en: ['idea'], de: ['Idee'],
    forms: ['ideas'],
    note: {
      en: 'Three syllables: i-de-a. Buena idea is "good idea".',
      de: 'Drei Silben: i-de-a. Buena idea heißt „gute Idee“.',
    },
  },
  {
    id: 'problema', level: 12, es: 'problema', article: 'el', pos: 'noun', syl: 'pro-*ble*-ma',
    en: ['problem'], de: ['Problem'],
    forms: ['problemas'],
    note: {
      en: 'Masculine although it ends in a: el problema. No hay problema is "no problem".',
      de: 'Männlich, obwohl es auf a endet: el problema. No hay problema heißt „kein Problem“.',
    },
  },
  {
    id: 'invitacion', level: 12, es: 'invitación', article: 'la', pos: 'noun', syl: 'in-vi-ta-*ción*',
    en: ['invitation'], de: ['Einladung'],
    forms: ['invitaciones'],
    note: {
      en: 'From invitar. Words on -ción are feminine.',
      de: 'Von invitar. Wörter auf -ción sind weiblich.',
    },
  },

  // ── Level 13: Today and yesterday ────────────────────────────────────────────
  {
    id: 'ayer', level: 13, es: 'ayer', pos: 'adverb', syl: 'a-*yer*',
    en: ['yesterday'], de: ['gestern'],
    note: {
      en: 'The day before today. It goes with the simple past: ayer trabajé.',
      de: 'Der Tag vor heute. Es steht mit der einfachen Vergangenheit: ayer trabajé.',
    },
  },
  {
    id: 'trabaje', level: 13, es: 'trabajé', pos: 'verb form', syl: 'tra-ba-*jé*',
    en: ['I worked'], de: ['ich habe gearbeitet', 'ich arbeitete'],
    parts: [
      { es: 'trabajé', en: 'I worked', de: 'ich habe gearbeitet', person: 'yo', form: { en: 'yo form of trabajar in the simple past', de: 'yo-Form von trabajar in der einfachen Vergangenheit' } },
    ],
    formOf: { verbs: ['trabajar'], tense: 'past' },
    note: {
      en: 'The model for all regular verbs on -ar: take off -ar and add é. Bailar gives bailé, hablar gives hablé. The stress moves to the end.',
      de: 'Das Muster für alle regelmäßigen Verben auf -ar: -ar weg, é dazu. Bailar wird zu bailé, hablar zu hablé. Die Betonung wandert ans Ende.',
    },
  },
  {
    id: 'trabajaste', level: 13, es: 'trabajaste', pos: 'verb form', syl: 'tra-ba-*jas*-te',
    en: ['you worked'], de: ['du hast gearbeitet', 'du arbeitetest'],
    parts: [
      { es: 'trabajaste', en: 'you worked', de: 'du hast gearbeitet', person: 'tú', form: { en: 'tú form of trabajar in the simple past', de: 'tú-Form von trabajar in der einfachen Vergangenheit' } },
    ],
    formOf: { verbs: ['trabajar'], tense: 'past' },
    note: {
      en: 'The tú form of the same pattern: -aste. ¿Bailaste? is "did you dance?". There is no word for "did".',
      de: 'Die tú-Form desselben Musters: -aste. ¿Bailaste? heißt „hast du getanzt?“.',
    },
  },
  {
    id: 'trabajo-past', level: 13, es: 'trabajó', pos: 'verb form', syl: 'tra-ba-*jó*',
    en: ['he worked', 'she worked'], de: ['er hat gearbeitet', 'sie hat gearbeitet', 'er arbeitete', 'sie arbeitete'],
    parts: [
      { es: 'trabajó', en: 'he or she worked', de: 'er oder sie hat gearbeitet', form: { en: 'él/ella form of trabajar in the simple past', de: 'él/ella-Form von trabajar in der einfachen Vergangenheit' } },
    ],
    formOf: { verbs: ['trabajar'], tense: 'past' },
    note: {
      en: 'The accent matters: trabajó, stressed at the end, is "he worked". Trabajo, stressed on ba, is "I work".',
      de: 'Der Akzent ist wichtig: trabajó, am Ende betont, heißt „er hat gearbeitet“. Trabajo, auf ba betont, heißt „ich arbeite“.',
    },
  },
  {
    id: 'anoche', level: 13, es: 'anoche', pos: 'adverb', syl: 'a-*no*-che',
    en: ['last night'], de: ['gestern Abend', 'letzte Nacht'],
    note: {
      en: 'Yesterday evening and the night after it, in one word. Related to la noche.',
      de: 'Der gestrige Abend und die Nacht danach, in einem Wort. Verwandt mit la noche.',
    },
  },
  {
    id: 'fui', level: 13, es: 'fui', pos: 'verb form', syl: '*fui*',
    en: ['I went', 'I was'], de: ['ich bin gegangen', 'ich war', 'ich ging'],
    parts: [
      { es: 'fui', en: 'I went, I was', de: 'ich bin gegangen, ich war', person: 'yo', form: { en: 'yo form of ir or ser in the simple past', de: 'yo-Form von ir oder ser in der einfachen Vergangenheit' } },
    ],
    formOf: { verbs: ['ir', 'ser'], tense: 'past' },
    note: {
      en: 'Ir and ser share their whole past. What follows makes clear which one is meant: fui a la fiesta is "I went to the party". One syllable, no accent.',
      de: 'Ir und ser haben dieselbe Vergangenheit. Was folgt, zeigt, welches gemeint ist: fui a la fiesta heißt „ich bin zur Party gegangen“. Eine Silbe, kein Akzent.',
    },
  },
  {
    id: 'fuiste', level: 13, es: 'fuiste', pos: 'verb form', syl: '*fuis*-te',
    en: ['you went', 'you were'], de: ['du bist gegangen', 'du warst', 'du gingst'],
    parts: [
      { es: 'fuiste', en: 'you went, you were', de: 'du bist gegangen, du warst', person: 'tú', form: { en: 'tú form of ir or ser in the simple past', de: 'tú-Form von ir oder ser in der einfachen Vergangenheit' } },
    ],
    formOf: { verbs: ['ir', 'ser'], tense: 'past' },
    note: {
      en: 'Mostly met as a question: ¿adónde fuiste?, where did you go?',
      de: 'Begegnet einem meist als Frage: ¿adónde fuiste?, wohin bist du gegangen?',
    },
  },
  {
    id: 'fue', level: 13, es: 'fue', pos: 'verb form', syl: '*fue*',
    en: ['it was', 'he went', 'she went'], de: ['es war', 'er ist gegangen', 'sie ist gegangen', 'er ging', 'sie ging'],
    hint: { en: 'what it was, from ser', de: 'was es war, von ser' },
    parts: [
      { es: 'fue', en: 'it was, he or she went', de: 'es war, er oder sie ist gegangen', form: { en: 'él/ella form of ir or ser in the simple past', de: 'él/ella-Form von ir oder ser in der einfachen Vergangenheit' } },
    ],
    formOf: { verbs: ['ir', 'ser'], tense: 'past' },
    note: {
      en: 'From ser, "it was", for what something was: fue una buena idea. From ir, "he went" or "she went".',
      de: 'Von ser, „es war“, dafür, was etwas war: fue una buena idea. Von ir, „er ist gegangen“ oder „sie ist gegangen“.',
    },
  },
  {
    id: 'comi', level: 13, es: 'comí', pos: 'verb form', syl: 'co-*mí*',
    en: ['I ate'], de: ['ich habe gegessen', 'ich aß'],
    parts: [
      { es: 'comí', en: 'I ate', de: 'ich habe gegessen', person: 'yo', form: { en: 'yo form of comer in the simple past', de: 'yo-Form von comer in der einfachen Vergangenheit' } },
    ],
    formOf: { verbs: ['comer'], tense: 'past' },
    note: {
      en: 'The model for all regular verbs on -er and -ir: take off the ending and add í. Aprender gives aprendí, vivir gives viví.',
      de: 'Das Muster für alle regelmäßigen Verben auf -er und -ir: Endung weg, í dazu. Aprender wird zu aprendí, vivir zu viví.',
    },
  },
  {
    id: 'comiste', level: 13, es: 'comiste', pos: 'verb form', syl: 'co-*mis*-te',
    en: ['you ate'], de: ['du hast gegessen', 'du aßt'],
    parts: [
      { es: 'comiste', en: 'you ate', de: 'du hast gegessen', person: 'tú', form: { en: 'tú form of comer in the simple past', de: 'tú-Form von comer in der einfachen Vergangenheit' } },
    ],
    formOf: { verbs: ['comer'], tense: 'past' },
    note: {
      en: 'The tú form of the same pattern: -iste. ¿Qué comiste? is "what did you eat?".',
      de: 'Die tú-Form desselben Musters: -iste. ¿Qué comiste? heißt „was hast du gegessen?“.',
    },
  },
  {
    id: 'comio', level: 13, es: 'comió', pos: 'verb form', syl: 'co-*mió*',
    en: ['he ate', 'she ate'], de: ['er hat gegessen', 'sie hat gegessen', 'er aß', 'sie aß'],
    parts: [
      { es: 'comió', en: 'he or she ate', de: 'er oder sie hat gegessen', form: { en: 'él/ella form of comer in the simple past', de: 'él/ella-Form von comer in der einfachen Vergangenheit' } },
    ],
    formOf: { verbs: ['comer'], tense: 'past' },
    note: {
      en: 'The ending is -ió, one syllable, stressed.',
      de: 'Die Endung ist -ió, eine Silbe, betont.',
    },
  },
  {
    id: 'gente', level: 13, es: 'gente', article: 'la', pos: 'noun', syl: '*gen*-te',
    en: ['people'], de: ['Leute', 'Menschen'],
    note: {
      en: 'Many people, but one word in the singular: la gente es simpática. The g sounds like the ch in "loch".',
      de: 'Viele Menschen, aber ein Wort in der Einzahl: la gente es simpática. Das g klingt wie das ch in „Bach“.',
    },
  },
  {
    id: 'hice', level: 13, es: 'hice', pos: 'verb form', syl: '*hi*-ce',
    en: ['I did', 'I made'], de: ['ich habe gemacht', 'ich machte'],
    parts: [
      { es: 'hice', en: 'I did, I made', de: 'ich habe gemacht', person: 'yo', form: { en: 'yo form of hacer in the simple past', de: 'yo-Form von hacer in der einfachen Vergangenheit' } },
    ],
    formOf: { verbs: ['hacer'], tense: 'past' },
    note: {
      en: 'Irregular verbs have their own stem in the past and no accents: hacer gives hic-, with -e for yo.',
      de: 'Unregelmäßige Verben haben in der Vergangenheit einen eigenen Stamm und keine Akzente: hacer wird zu hic-, mit -e für yo.',
    },
  },
  {
    id: 'hiciste', level: 13, es: 'hiciste', pos: 'verb form', syl: 'hi-*cis*-te',
    en: ['you did', 'you made'], de: ['du hast gemacht', 'du machtest'],
    parts: [
      { es: 'hiciste', en: 'you did, you made', de: 'du hast gemacht', person: 'tú', form: { en: 'tú form of hacer in the simple past', de: 'tú-Form von hacer in der einfachen Vergangenheit' } },
    ],
    formOf: { verbs: ['hacer'], tense: 'past' },
    note: {
      en: 'The question to know: ¿qué hiciste?, what did you do?',
      de: 'Die Frage, die man braucht: ¿qué hiciste?, was hast du gemacht?',
    },
  },
  {
    id: 'estuve', level: 13, es: 'estuve', pos: 'verb form', syl: 'es-*tu*-ve',
    en: ['I was'], de: ['ich war', 'ich bin gewesen'],
    hint: { en: 'where or how', de: 'wo oder wie' },
    parts: [
      { es: 'estuve', en: 'I was', de: 'ich war', person: 'yo', form: { en: 'yo form of estar in the simple past', de: 'yo-Form von estar in der einfachen Vergangenheit' } },
    ],
    formOf: { verbs: ['estar'], tense: 'past' },
    note: {
      en: 'From estar, so for where you were and how you were: estuve en casa, estuve enfermo.',
      de: 'Von estar, also dafür, wo und wie man war: estuve en casa, estuve enfermo.',
    },
  },
  {
    id: 'estuvo', level: 13, es: 'estuvo', pos: 'verb form', syl: 'es-*tu*-vo',
    en: ['it was', 'he was', 'she was'], de: ['es war', 'er war', 'sie war'],
    hint: { en: 'how or where it was, from estar', de: 'wie oder wo es war, von estar' },
    parts: [
      { es: 'estuvo', en: 'it, he or she was', de: 'es, er oder sie war', form: { en: 'él/ella form of estar in the simple past', de: 'él/ella-Form von estar in der einfachen Vergangenheit' } },
    ],
    formOf: { verbs: ['estar'], tense: 'past' },
    note: {
      en: 'What people say about an evening, a concert or a meal: estuvo genial. Fue genial is right as well.',
      de: 'Das sagt man über einen Abend, ein Konzert oder ein Essen: estuvo genial. Fue genial ist auch richtig.',
    },
  },
  {
    id: 'me-gusto', level: 13, es: 'me gustó …', pos: 'phrase',
    en: ['I liked …'], de: ['mir hat … gefallen', 'mir gefiel …'],
    forms: ['me gustaron'],
    parts: [
      { es: 'me', en: 'to me', de: 'mir' },
      { es: 'gustó', en: 'it pleased', de: 'es hat gefallen', form: { en: 'él/ella form of gustar in the simple past', de: 'él/ella-Form von gustar in der einfachen Vergangenheit' } },
    ],
    literal: { en: 'to-me it-pleased …', de: 'mir es-hat-gefallen …' },
    note: {
      en: 'The past of me gusta: it pleased me. For several things it is me gustaron.',
      de: 'Die Vergangenheit von me gusta: es hat mir gefallen. Bei mehreren Dingen heißt es me gustaron.',
    },
  },
  {
    id: 'te-gusto', level: 13, es: '¿te gustó …?', pos: 'phrase',
    en: ['did you like …?'], de: ['hat dir … gefallen?'],
    forms: ['te gustaron'],
    parts: [
      { es: 'te', en: 'to you', de: 'dir' },
      { es: 'gustó', en: 'it pleased', de: 'es hat gefallen', form: { en: 'él/ella form of gustar in the simple past', de: 'él/ella-Form von gustar in der einfachen Vergangenheit' } },
    ],
    literal: { en: 'to-you it-pleased …?', de: 'dir es-hat-gefallen …?' },
    note: {
      en: 'Asks what someone thought of something: ¿te gustó la clase?',
      de: 'Fragt, wie jemandem etwas gefallen hat: ¿te gustó la clase?',
    },
  },
  {
    id: 'pasado', level: 13, es: 'pasado', pos: 'adjective', syl: 'pa-*sa*-do',
    en: ['last', 'past'], de: ['letzter', 'letzte', 'vergangen'],
    feminine: 'pasada', forms: ['pasados', 'pasadas'],
    hints: [{ en: 'el año', de: 'el año' }, { en: 'la semana', de: 'la semana' }],
    note: {
      en: 'The one before this one. It stands after the noun: la semana pasada, el año pasado. Próximo stands before it.',
      de: 'Der oder die vor diesem. Es steht hinter dem Nomen: la semana pasada, el año pasado. Próximo steht davor.',
    },
  },
  {
    id: 'hace-ago', level: 13, es: 'hace', pos: 'preposition', syl: '*ha*-ce',
    en: ['ago'], de: ['vor'],
    hint: { en: 'time', de: 'Zeit' },
    note: {
      en: 'Stands before the time, where English puts "ago" after it: hace dos días, two days ago. It is a form of hacer: "it makes two days".',
      de: 'Steht vor der Zeitangabe, wie „vor“: hace dos días, vor zwei Tagen. Es ist eine Form von hacer: „es macht zwei Tage“.',
    },
  },
  {
    id: 'pasar', level: 13, es: 'pasar', pos: 'verb', syl: 'pa-*sar*',
    en: ['to happen', 'to spend (time)', 'to pass'], de: ['passieren', 'geschehen', 'verbringen'],
    forms: ['paso', 'pasas', 'pasa', 'pasamos', 'pasan'],
    note: {
      en: 'What happens, and how you spend time: pasé el domingo en casa.',
      de: 'Was geschieht, und wie man Zeit verbringt: pasé el domingo en casa.',
    },
  },
  {
    id: 'que-paso', level: 13, es: '¿qué pasó?', pos: 'phrase',
    en: ['what happened?'], de: ['was ist passiert?'],
    parts: [
      { es: 'qué', en: 'what', de: 'was' },
      { es: 'pasó', en: 'it happened', de: 'es ist passiert', form: { en: 'él/ella form of pasar in the simple past', de: 'él/ella-Form von pasar in der einfachen Vergangenheit' } },
    ],
    literal: { en: 'what it-happened?', de: 'was es-ist-passiert?' },
    note: {
      en: 'Asks about an event. In the present, ¿qué pasa? is "what is going on?".',
      de: 'Fragt nach einem Ereignis. In der Gegenwart heißt ¿qué pasa? „was ist los?“.',
    },
  },
  {
    id: 'tuve', level: 13, es: 'tuve', pos: 'verb form', syl: '*tu*-ve',
    en: ['I had'], de: ['ich hatte', 'ich habe gehabt'],
    parts: [
      { es: 'tuve', en: 'I had', de: 'ich hatte', person: 'yo', form: { en: 'yo form of tener in the simple past', de: 'yo-Form von tener in der einfachen Vergangenheit' } },
    ],
    formOf: { verbs: ['tener'], tense: 'past' },
    note: {
      en: 'With que it is "I had to": tuve que trabajar.',
      de: 'Mit que heißt es „ich musste“: tuve que trabajar.',
    },
  },
  {
    id: 'vi', level: 13, es: 'vi', pos: 'verb form', syl: '*vi*',
    en: ['I saw'], de: ['ich habe gesehen', 'ich sah'],
    parts: [
      { es: 'vi', en: 'I saw', de: 'ich habe gesehen', person: 'yo', form: { en: 'yo form of ver in the simple past', de: 'yo-Form von ver in der einfachen Vergangenheit' } },
    ],
    formOf: { verbs: ['ver'], tense: 'past' },
    note: {
      en: 'One syllable, so no accent. The other forms: viste, vio.',
      de: 'Eine Silbe, deshalb kein Akzent. Die anderen Formen: viste, vio.',
    },
  },
  {
    id: 'hubo', level: 13, es: 'hubo', pos: 'verb form', syl: '*hu*-bo',
    en: ['there was', 'there were'], de: ['es gab', 'es hat gegeben'],
    parts: [
      { es: 'hubo', en: 'there was, there were', de: 'es gab', form: { en: 'simple past of hay', de: 'einfache Vergangenheit von hay' } },
    ],
    formOf: { verbs: ['hay'], tense: 'past' },
    note: {
      en: 'The past of hay. Like hay, it never changes: hubo una fiesta, hubo dos fiestas. The h is silent.',
      de: 'Die Vergangenheit von hay. Wie hay verändert es sich nie: hubo una fiesta, hubo dos fiestas. Das h ist stumm.',
    },
  },
  {
    id: 'conocer', level: 13, es: 'conocer', pos: 'verb', syl: 'co-no-*cer*',
    en: ['to meet (for the first time)', 'to know'], de: ['kennenlernen', 'kennen'],
    forms: ['conozco', 'conoces', 'conoce', 'conocemos', 'conocen'],
    note: {
      en: 'To know a person or a place, and in the past to meet someone for the first time: conocí a Ana. For facts, use saber.',
      de: 'Eine Person oder einen Ort kennen, und in der Vergangenheit jemanden kennenlernen: conocí a Ana. Für Tatsachen nimmt man saber.',
    },
  },
  {
    id: 'como-te-fue', level: 13, es: '¿cómo te fue?', pos: 'phrase',
    en: ['how did it go?'], de: ['wie ist es gelaufen?', 'wie war es?'],
    parts: [
      { es: 'cómo', en: 'how', de: 'wie' },
      { es: 'te', en: 'to you, for you', de: 'dir' },
      { es: 'fue', en: 'it went', de: 'es ist gegangen', form: { en: 'él/ella form of ir in the simple past', de: 'él/ella-Form von ir in der einfachen Vergangenheit' } },
    ],
    literal: { en: 'how to-you it-went?', de: 'wie dir es-ist-gegangen?' },
    note: {
      en: 'Asks how something went for someone: a trip, a class, a day. The answer: me fue bien.',
      de: 'Fragt, wie etwas für jemanden gelaufen ist: eine Reise, ein Kurs, ein Tag. Die Antwort: me fue bien.',
    },
  },
  {
    id: 'viaje', level: 13, es: 'viaje', article: 'el', pos: 'noun', syl: '*via*-je',
    en: ['trip', 'journey'], de: ['Reise'],
    forms: ['viajes'],
    note: {
      en: 'Masculine: un viaje. From viajar.',
      de: 'Männlich: un viaje. Von viajar.',
    },
  },
  {
    id: 'playa', level: 13, es: 'playa', article: 'la', pos: 'noun', syl: '*pla*-ya',
    en: ['beach'], de: ['Strand'],
    forms: ['playas'],
    note: {
      en: 'The y sounds like in "yes".',
      de: 'Das y klingt wie ein j.',
    },
  },
  {
    id: 'perder', level: 13, es: 'perder', pos: 'verb', syl: 'per-*der*',
    en: ['to lose', 'to miss'], de: ['verlieren', 'verpassen'],
    forms: ['pierdo', 'pierdes', 'pierde', 'perdemos', 'pierden'],
    note: {
      en: 'To lose something, and to miss a train or a class. The e becomes ie when it is stressed: pierdo. The past is regular: perdí.',
      de: 'Etwas verlieren, und einen Zug oder einen Kurs verpassen. Das e wird zu ie, wenn es betont ist: pierdo. Die Vergangenheit ist regelmäßig: perdí.',
    },
  },
  {
    id: 'aburrido', level: 13, es: 'aburrido', pos: 'adjective', syl: 'a-bu-*rri*-do',
    en: ['boring', 'bored'], de: ['langweilig', 'gelangweilt'],
    feminine: 'aburrida', forms: ['aburridos', 'aburridas'],
    hints: [{ en: 'el viaje', de: 'el viaje' }, { en: 'la película', de: 'la película' }],
    note: {
      en: 'With ser it is boring, with estar it is bored: la película es aburrida, estoy aburrido.',
      de: 'Mit ser heißt es langweilig, mit estar gelangweilt: la película es aburrida, estoy aburrido.',
    },
  },
  {
    id: 'increible', level: 13, es: 'increíble', pos: 'adjective', syl: 'in-cre-*í*-ble',
    en: ['incredible', 'amazing'], de: ['unglaublich'],
    forms: ['increíbles'],
    note: {
      en: 'Very good, or hard to believe. The same form for masculine and feminine.',
      de: 'Sehr gut, oder kaum zu glauben. Dieselbe Form für männlich und weiblich.',
    },
  },

  // ── Level 14: Have you ever? ─────────────────────────────────────────────────
  {
    id: 'haber', level: 14, es: 'haber', pos: 'verb', syl: 'ha-*ber*',
    en: ['to have'], de: ['haben'],
    hint: { en: 'to have done something', de: 'etwas getan haben' },
    forms: ['he', 'has', 'ha', 'hemos', 'han'],
    past: [], participle: '',
    note: {
      en: 'The helping verb for what you have done: he bailado, I have danced. Only for that. To own something is tener. The h is silent.',
      de: 'Das Hilfsverb für das, was man getan hat: he bailado, ich habe getanzt. Nur dafür. Etwas besitzen heißt tener. Das h ist stumm.',
    },
  },
  {
    id: 'he', level: 14, es: 'he', pos: 'verb form', syl: '*he*',
    en: ['I have'], de: ['ich habe'],
    hint: { en: 'done something', de: 'etwas getan' },
    parts: [
      { es: 'he', en: 'I have', de: 'ich habe', person: 'yo', form: { en: 'yo form of haber', de: 'yo-Form von haber' } },
    ],
    note: {
      en: 'Always followed by the form of the past: he bailado, he estado. Nothing comes between the two. For things you own it is tengo.',
      de: 'Danach folgt immer die Form der Vergangenheit: he bailado, he estado. Dazwischen steht nichts. Für Dinge, die man besitzt, heißt es tengo.',
    },
  },
  {
    id: 'bailado', level: 14, es: 'bailado', pos: 'participle', syl: 'bai-*la*-do',
    en: ['danced'], de: ['getanzt'],
    parts: [
      { es: 'bailado', en: 'danced', de: 'getanzt', form: { en: 'participle of bailar', de: 'Partizip von bailar' } },
    ],
    formOf: { verbs: ['bailar'], tense: 'participle' },
    note: {
      en: 'The model for all verbs on -ar: take off -ar and add -ado. Hablar gives hablado. After haber it never changes, also for a woman: ella ha bailado.',
      de: 'Das Muster für alle Verben auf -ar: -ar weg, -ado dazu. Hablar wird zu hablado. Nach haber verändert es sich nie, auch bei einer Frau: ella ha bailado.',
    },
  },
  {
    id: 'has', level: 14, es: 'has', pos: 'verb form', syl: '*has*',
    en: ['you have'], de: ['du hast'],
    hint: { en: 'done something', de: 'etwas getan' },
    parts: [
      { es: 'has', en: 'you have', de: 'du hast', person: 'tú', form: { en: 'tú form of haber', de: 'tú-Form von haber' } },
    ],
    note: {
      en: 'Opens the question about an experience: ¿has bailado …?, have you danced …?',
      de: 'Damit beginnt die Frage nach einer Erfahrung: ¿has bailado …?, hast du … getanzt?',
    },
  },
  {
    id: 'estado', level: 14, es: 'estado', pos: 'participle', syl: 'es-*ta*-do',
    en: ['been'], de: ['gewesen'],
    parts: [
      { es: 'estado', en: 'been', de: 'gewesen', form: { en: 'participle of estar', de: 'Partizip von estar' } },
    ],
    formOf: { verbs: ['estar'], tense: 'participle' },
    note: {
      en: 'For places where you have been: he estado en Cuba. Spanish says "been in", not "been to".',
      de: 'Für Orte, an denen man gewesen ist: he estado en Cuba.',
    },
  },
  {
    id: 'has-estado', level: 14, es: '¿has estado en …?', pos: 'phrase',
    en: ['have you been to …?', 'have you been in …?'], de: ['bist du schon in … gewesen?', 'warst du schon in …?'],
    parts: [
      { es: 'has', en: 'you have', de: 'du hast', person: 'tú', form: { en: 'tú form of haber', de: 'tú-Form von haber' } },
      { es: 'estado', en: 'been', de: 'gewesen', form: { en: 'participle of estar', de: 'Partizip von estar' } },
      { es: 'en', en: 'in', de: 'in' },
    ],
    literal: { en: 'you-have been in …?', de: 'du-hast gewesen in …?' },
    note: {
      en: 'The question about places. Alguna vez makes it "have you ever".',
      de: 'Die Frage nach Orten. Mit alguna vez heißt es „jemals“.',
    },
  },
  {
    id: 'alguna-vez', level: 14, es: 'alguna vez', pos: 'phrase',
    en: ['ever', 'at some time'], de: ['jemals', 'schon einmal'],
    parts: [
      { es: 'alguna', en: 'some', de: 'irgendeine', form: { en: 'feminine of alguno, to match vez', de: 'weibliche Form von alguno, passend zu vez' } },
      { es: 'vez', en: 'time, occasion', de: 'Mal', form: { en: 'la vez', de: 'la vez' } },
    ],
    literal: { en: 'some time', de: 'irgendein Mal' },
    note: {
      en: 'In a question about experience: ¿has bailado bachata alguna vez? The opposite answer is nunca.',
      de: 'In einer Frage nach Erfahrungen: ¿has bailado bachata alguna vez? Die Gegenantwort ist nunca.',
    },
  },
  {
    id: 'nunca-he', level: 14, es: 'nunca he …', pos: 'phrase',
    en: ['I have never …'], de: ['ich habe noch nie …', 'ich bin noch nie …'],
    parts: [
      { es: 'nunca', en: 'never', de: 'nie' },
      { es: 'he', en: 'I have', de: 'ich habe', person: 'yo', form: { en: 'yo form of haber', de: 'yo-Form von haber' } },
    ],
    literal: { en: 'never I-have …', de: 'nie ich-habe …' },
    note: {
      en: 'Nunca stands before he, never between he and the next word: nunca he estado en México.',
      de: 'Nunca steht vor he, nie zwischen he und dem nächsten Wort: nunca he estado en México.',
    },
  },
  {
    id: 'comido', level: 14, es: 'comido', pos: 'participle', syl: 'co-*mi*-do',
    en: ['eaten'], de: ['gegessen'],
    parts: [
      { es: 'comido', en: 'eaten', de: 'gegessen', form: { en: 'participle of comer', de: 'Partizip von comer' } },
    ],
    formOf: { verbs: ['comer'], tense: 'participle' },
    note: {
      en: 'The model for all verbs on -er and -ir: take off the ending and add -ido. Aprender gives aprendido, vivir gives vivido.',
      de: 'Das Muster für alle Verben auf -er und -ir: Endung weg, -ido dazu. Aprender wird zu aprendido, vivir zu vivido.',
    },
  },
  {
    id: 'ha', level: 14, es: 'ha', pos: 'verb form', syl: '*ha*',
    en: ['he has', 'she has'], de: ['er hat', 'sie hat'],
    hint: { en: 'done something', de: 'etwas getan' },
    parts: [
      { es: 'ha', en: 'he has or she has', de: 'er hat oder sie hat', form: { en: 'él/ella form of haber', de: 'él/ella-Form von haber' } },
    ],
    note: {
      en: 'It sounds like a alone, because the h is silent: ha llegado, he has arrived.',
      de: 'Es klingt wie ein bloßes a, weil das h stumm ist: ha llegado, er ist angekommen.',
    },
  },
  {
    id: 'visto', level: 14, es: 'visto', pos: 'participle', syl: '*vis*-to',
    en: ['seen'], de: ['gesehen'],
    parts: [
      { es: 'visto', en: 'seen', de: 'gesehen', form: { en: 'participle of ver', de: 'Partizip von ver' } },
    ],
    formOf: { verbs: ['ver'], tense: 'participle' },
    note: {
      en: 'Irregular. ¿Has visto …? is one of the most useful questions: have you seen …?',
      de: 'Unregelmäßig. ¿Has visto …? ist eine der nützlichsten Fragen: hast du … gesehen?',
    },
  },
  {
    id: 'hecho', level: 14, es: 'hecho', pos: 'participle', syl: '*he*-cho',
    en: ['done', 'made'], de: ['gemacht', 'getan'],
    parts: [
      { es: 'hecho', en: 'done', de: 'gemacht', form: { en: 'participle of hacer', de: 'Partizip von hacer' } },
    ],
    formOf: { verbs: ['hacer'], tense: 'participle' },
    note: {
      en: 'Irregular: ¿qué has hecho?, what have you done? A few more end in -cho or -to: dicho, escrito, vuelto.',
      de: 'Unregelmäßig: ¿qué has hecho?, was hast du gemacht? Einige weitere enden auf -cho oder -to: dicho, escrito, vuelto.',
    },
  },
  {
    id: 'pais', level: 14, es: 'país', article: 'el', pos: 'noun', syl: 'pa-*ís*',
    en: ['country'], de: ['Land'],
    forms: ['países'],
    note: {
      en: 'Two syllables, shown by the accent: pa-ís. Plural: los países.',
      de: 'Zwei Silben, das zeigt der Akzent: pa-ís. Mehrzahl: los países.',
    },
  },
  {
    id: 'mundo', level: 14, es: 'mundo', article: 'el', pos: 'noun', syl: '*mun*-do',
    en: ['world'], de: ['Welt'],
    note: {
      en: 'Todo el mundo is "the whole world", and also "everybody".',
      de: 'Todo el mundo heißt „die ganze Welt“, und auch „alle“.',
    },
  },
  {
    id: 'visitar', level: 14, es: 'visitar', pos: 'verb', syl: 'vi-si-*tar*',
    en: ['to visit'], de: ['besuchen'],
    forms: ['visito', 'visitas', 'visita', 'visitamos', 'visitan'],
    note: {
      en: 'A place, or a person with a: visito a mi familia.',
      de: 'Einen Ort, oder mit a eine Person: visito a mi familia.',
    },
  },
  {
    id: 'avion', level: 14, es: 'avión', article: 'el', pos: 'noun', syl: 'a-*vión*',
    en: ['plane', 'airplane'], de: ['Flugzeug'],
    forms: ['aviones'],
    note: {
      en: 'How you travel takes en: en avión. Plural without accent: aviones.',
      de: 'Das Verkehrsmittel steht mit en: en avión. Mehrzahl ohne Akzent: aviones.',
    },
  },
  {
    id: 'de-vacaciones', level: 14, es: 'de vacaciones', pos: 'phrase',
    en: ['on holiday', 'on vacation'], de: ['im Urlaub', 'in den Urlaub'],
    parts: [
      { es: 'de', en: 'of', de: 'von' },
      { es: 'vacaciones', en: 'holidays', de: 'Ferien', form: { en: 'las vacaciones, always plural', de: 'las vacaciones, immer Mehrzahl' } },
    ],
    literal: { en: 'of holidays', de: 'von Ferien' },
    note: {
      en: 'With estar and with ir: estoy de vacaciones, voy de vacaciones. Vacaciones is always plural.',
      de: 'Mit estar und mit ir: estoy de vacaciones, voy de vacaciones. Vacaciones steht immer in der Mehrzahl.',
    },
  },
  {
    id: 'primera-vez', level: 14, es: 'la primera vez', pos: 'phrase',
    en: ['the first time'], de: ['das erste Mal'],
    parts: [
      { es: 'la', en: 'the', de: 'das' },
      { es: 'primera', en: 'first', de: 'erste', form: { en: 'feminine of primero, to match vez', de: 'weibliche Form von primero, passend zu vez' } },
      { es: 'vez', en: 'time, occasion', de: 'Mal', form: { en: 'la vez', de: 'la vez' } },
    ],
    literal: { en: 'the first time', de: 'das erste Mal' },
    note: {
      en: 'Es la primera vez que … says that you are doing something for the first time, with the verb in the present.',
      de: 'Es la primera vez que … sagt, dass man etwas zum ersten Mal tut, mit dem Verb in der Gegenwart.',
    },
  },
  {
    id: 'probar', level: 14, es: 'probar', pos: 'verb', syl: 'pro-*bar*',
    en: ['to try', 'to taste'], de: ['probieren', 'kosten'],
    forms: ['pruebo', 'pruebas', 'prueba', 'probamos', 'prueban'],
    note: {
      en: 'To try food, or to try something out. The o becomes ue when it is stressed: pruebo.',
      de: 'Essen probieren, oder etwas ausprobieren. Das o wird zu ue, wenn es betont ist: pruebo.',
    },
  },
  {
    id: 'encontrar', level: 14, es: 'encontrar', pos: 'verb', syl: 'en-con-*trar*',
    en: ['to find'], de: ['finden'],
    forms: ['encuentro', 'encuentras', 'encuentra', 'encontramos', 'encuentran'],
    note: {
      en: 'The o becomes ue when it is stressed: encuentro. The opposite of perder, the result of buscar.',
      de: 'Das o wird zu ue, wenn es betont ist: encuentro. Das Gegenteil von perder, das Ergebnis von buscar.',
    },
  },
  {
    id: 'olvidar', level: 14, es: 'olvidar', pos: 'verb', syl: 'ol-vi-*dar*',
    en: ['to forget'], de: ['vergessen'],
    forms: ['olvido', 'olvidas', 'olvida', 'olvidamos', 'olvidan'],
    note: {
      en: 'Regular. The thing follows directly: olvidé la entrada.',
      de: 'Regelmäßig. Die Sache folgt direkt: olvidé la entrada.',
    },
  },
  {
    id: 'decir', level: 14, es: 'decir', pos: 'verb', syl: 'de-*cir*',
    en: ['to say', 'to tell'], de: ['sagen'],
    forms: ['digo', 'dices', 'dice', 'decimos', 'dicen'],
    past: ['dije', 'dijiste', 'dijo', 'dijimos', 'dijeron'], participle: 'dicho',
    note: {
      en: 'Irregular: digo, dices. The past is dije, dijo, and the participle dicho. You know dice from ¿cómo se dice …?',
      de: 'Unregelmäßig: digo, dices. Die Vergangenheit ist dije, dijo, das Partizip dicho. Dice ist bekannt aus ¿cómo se dice …?',
    },
  },
  {
    id: 'alguien', level: 14, es: 'alguien', pos: 'pronoun', syl: '*al*-guien',
    en: ['someone', 'somebody', 'anyone', 'anybody'], de: ['jemand'],
    note: {
      en: 'An unnamed person. As the person something is done to it takes a: ¿conoces a alguien?',
      de: 'Eine nicht genannte Person. Als Person, der etwas gilt, steht a davor: ¿conoces a alguien?',
    },
  },
  {
    id: 'nadie', level: 14, es: 'nadie', pos: 'pronoun', syl: '*na*-die',
    en: ['nobody', 'no one'], de: ['niemand'],
    note: {
      en: 'Before the verb it stands alone: nadie baila. After the verb it needs no before it: no conozco a nadie.',
      de: 'Vor dem Verb steht es allein: nadie baila. Nach dem Verb braucht es no davor: no conozco a nadie.',
    },
  },
  {
    id: 'varios', level: 14, es: 'varios', pos: 'adjective', syl: '*va*-rios',
    en: ['several'], de: ['mehrere', 'einige'],
    feminine: 'varias',
    hints: [{ en: 'los países', de: 'los países' }, { en: 'las fotos', de: 'las fotos' }],
    note: {
      en: 'Always plural: varios países, varias veces.',
      de: 'Immer in der Mehrzahl: varios países, varias veces.',
    },
  },
  {
    id: 'foto', level: 14, es: 'foto', article: 'la', pos: 'noun', syl: '*fo*-to',
    en: ['photo', 'picture'], de: ['Foto'],
    forms: ['fotos'],
    note: {
      en: 'Feminine although it ends in o, because it is short for fotografía: la foto.',
      de: 'Weiblich, obwohl es auf o endet, weil es die Kurzform von fotografía ist: la foto.',
    },
  },
  {
    id: 'historia', level: 14, es: 'historia', article: 'la', pos: 'noun', syl: 'his-*to*-ria',
    en: ['story', 'history'], de: ['Geschichte'],
    forms: ['historias'],
    note: {
      en: 'A story you tell, and history. The h is silent.',
      de: 'Eine Geschichte, die man erzählt, und die Geschichte als Fach. Das h ist stumm.',
    },
  },
  {
    id: 'vida', level: 14, es: 'vida', article: 'la', pos: 'noun', syl: '*vi*-da',
    en: ['life'], de: ['Leben'],
    forms: ['vidas'],
    note: {
      en: 'Related to vivir. In general statements it takes the article: la vida es bonita.',
      de: 'Verwandt mit vivir. In allgemeinen Aussagen steht der Artikel: la vida es bonita.',
    },
  },
  {
    id: 'interesante', level: 14, es: 'interesante', pos: 'adjective', syl: 'in-te-re-*san*-te',
    en: ['interesting'], de: ['interessant'],
    forms: ['interesantes'],
    note: {
      en: 'The same form for masculine and feminine.',
      de: 'Dieselbe Form für männlich und weiblich.',
    },
  },
  {
    id: 'diferente', level: 14, es: 'diferente', pos: 'adjective', syl: 'di-fe-*ren*-te',
    en: ['different'], de: ['anders', 'verschieden'],
    forms: ['diferentes'],
    note: {
      en: 'Followed by de or a for the comparison: es diferente de Alemania.',
      de: 'Beim Vergleich folgt de oder a: es diferente de Alemania.',
    },
  },
  {
    id: 'casi', level: 14, es: 'casi', pos: 'adverb', syl: '*ca*-si',
    en: ['almost', 'nearly'], de: ['fast', 'beinahe'],
    note: {
      en: 'Before the word it limits: casi siempre, casi todos los días. Casi no is "hardly".',
      de: 'Vor dem Wort, das es einschränkt: casi siempre, casi todos los días. Casi no heißt „kaum“.',
    },
  },
  // ── Level 15: On the dance floor ────────────────────────────────────────────
  {
    id: 'baile', level: 15, es: 'baile', article: 'el', pos: 'noun', syl: '*bai*-le',
    en: ['dance'], de: ['Tanz'],
    forms: ['bailes'],
    note: {
      en: 'One dance, or dancing in general. A baile is also an evening where people dance.',
      de: 'Ein einzelner Tanz oder das Tanzen allgemein. Ein baile ist auch ein Tanzabend.',
    },
  },
  {
    id: 'conmigo', level: 15, es: 'conmigo', pos: 'pronoun', syl: 'con-*mi*-go',
    en: ['with me'], de: ['mit mir'],
    note: {
      en: 'One word: con and mí grew together. Con yo or con mí does not exist.',
      de: 'Ein Wort: con und mí sind zusammengewachsen. Con yo oder con mí gibt es nicht.',
    },
  },
  {
    id: 'contigo', level: 15, es: 'contigo', pos: 'pronoun', syl: 'con-*ti*-go',
    en: ['with you'], de: ['mit dir'],
    note: {
      en: 'The partner of conmigo, for one person you call tú. For everyone else it stays con and the person: con ella, con ustedes.',
      de: 'Das Gegenstück zu conmigo, für eine Person, die man mit tú anspricht. Bei allen anderen bleibt es con und die Person: con ella, con ustedes.',
    },
  },
  {
    id: 'pista', level: 15, es: 'pista', article: 'la', pos: 'noun', syl: '*pis*-ta',
    en: ['dance floor', 'floor'], de: ['Tanzfläche'],
    forms: ['pistas'],
    note: {
      en: 'In full la pista de baile. The word also means "track" and "clue".',
      de: 'Vollständig la pista de baile. Das Wort heißt auch „Piste“ und „Hinweis“.',
    },
  },
  {
    id: 'ritmo', level: 15, es: 'ritmo', article: 'el', pos: 'noun', syl: '*rit*-mo',
    en: ['rhythm', 'beat'], de: ['Rhythmus'],
    forms: ['ritmos'],
    note: {
      en: 'In class you hear escucha el ritmo and sigue el ritmo.',
      de: 'Im Kurs hört man escucha el ritmo und sigue el ritmo.',
    },
  },
  {
    id: 'basico', level: 15, es: 'básico', pos: 'adjective', syl: '*bá*-si-co',
    en: ['basic'], de: ['grundlegend', 'Grund-'],
    feminine: 'básica', forms: ['básicos', 'básicas'],
    hints: [{ en: 'el paso', de: 'el paso' }, { en: 'la clase', de: 'la clase' }],
    note: {
      en: 'El paso básico is the basic step. In class often just el básico.',
      de: 'El paso básico ist der Grundschritt. Im Kurs oft nur el básico.',
    },
  },
  {
    id: 'dar', level: 15, es: 'dar', pos: 'verb', syl: '*dar*',
    en: ['to give'], de: ['geben'],
    forms: ['doy', 'das', 'da', 'damos', 'dan'],
    past: ['di', 'diste', 'dio', 'dimos', 'dieron'],
    note: {
      en: 'Irregular: doy, das, da. You know it from dame, give me. It also builds fixed pairs: dar clases, to teach, dar una vuelta, to do a turn. The past is di, diste, dio.',
      de: 'Unregelmäßig: doy, das, da. Bekannt aus dame, gib mir. Es bildet auch feste Verbindungen: dar clases, unterrichten, dar una vuelta, eine Drehung machen. Die Vergangenheit ist di, diste, dio.',
    },
  },
  {
    id: 'vuelta', level: 15, es: 'vuelta', article: 'la', pos: 'noun', syl: '*vuel*-ta',
    en: ['turn', 'spin'], de: ['Drehung'],
    forms: ['vueltas'],
    note: {
      en: 'It belongs to volver, to come back: after a turn you are back where you started. It goes with dar: da una vuelta. Off the dance floor, dar una vuelta means to go for a stroll.',
      de: 'Es gehört zu volver, zurückkommen: Nach einer Drehung ist man wieder am Anfang. Es steht mit dar: da una vuelta. Außerhalb der Tanzfläche heißt dar una vuelta „eine Runde drehen, spazieren gehen“.',
    },
  },
  {
    id: 'cadera', level: 15, es: 'cadera', article: 'la', pos: 'noun', syl: 'ca-*de*-ra',
    en: ['hip'], de: ['Hüfte'],
    forms: ['caderas'],
    note: {
      en: 'Teachers say both la cadera and las caderas.',
      de: 'Im Kurs hört man la cadera und las caderas.',
    },
  },
  {
    id: 'rodilla', level: 15, es: 'rodilla', article: 'la', pos: 'noun', syl: 'ro-*di*-lla',
    en: ['knee'], de: ['Knie'],
    forms: ['rodillas'],
    note: {
      en: 'Feminine in Spanish: la rodilla.',
      de: 'Im Spanischen weiblich: la rodilla.',
    },
  },
  {
    id: 'guiar', level: 15, es: 'guiar', pos: 'verb', syl: '*guiar*',
    en: ['to lead', 'to guide'], de: ['führen'],
    forms: ['guío', 'guías', 'guía', 'guiamos', 'guían'],
    past: [],
    note: {
      en: 'Guío has an accent, because the i is stressed. For dancing you also hear llevar, to carry: ¿llevas tú?',
      de: 'Guío hat einen Akzent, weil das i betont ist. Beim Tanzen hört man auch llevar, tragen: ¿llevas tú?',
    },
  },
  {
    id: 'seguir', level: 15, es: 'seguir', pos: 'verb', syl: 'se-*guir*',
    en: ['to follow', 'to go on', 'to continue', 'to keep going'], de: ['folgen', 'weitermachen'],
    forms: ['sigo', 'sigues', 'sigue', 'seguimos', 'siguen'],
    past: ['seguí', 'seguiste', 'siguió', 'seguimos', 'siguieron'],
    note: {
      en: 'To follow a partner or the rhythm, and to go on. The e becomes i when it is stressed: sigo, sigues, sigue. Said to someone, sigue means "keep going".',
      de: 'Einer Person oder dem Rhythmus folgen, und weitermachen. Das e wird zu i, wenn es betont ist: sigo, sigues, sigue. Zu jemandem gesagt heißt sigue „mach weiter“.',
    },
  },
  {
    id: 'principio', level: 15, es: 'principio', article: 'el', pos: 'noun', syl: 'prin-*ci*-pio',
    en: ['beginning', 'start'], de: ['Anfang'],
    note: {
      en: 'Related to primero. In class: desde el principio, from the beginning.',
      de: 'Verwandt mit primero. Im Kurs: desde el principio, von Anfang an.',
    },
  },
  {
    id: 'nivel', level: 15, es: 'nivel', article: 'el', pos: 'noun', syl: 'ni-*vel*',
    en: ['level'], de: ['Niveau', 'Stufe'],
    forms: ['niveles'],
    note: {
      en: 'Workshops are listed by it: nivel principiante, nivel intermedio, nivel avanzado. Stressed on the last syllable.',
      de: 'Workshops werden danach sortiert: nivel principiante, nivel intermedio, nivel avanzado. Auf der letzten Silbe betont.',
    },
  },
  {
    id: 'principiante', level: 15, es: 'principiante', article: 'el', pos: 'noun', syl: 'prin-ci-*pian*-te',
    en: ['beginner'], de: ['Anfänger / Anfängerin'],
    feminine: 'principiante', forms: ['principiantes'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'From principio. The same word for men and women. Without un or una: soy principiante.',
      de: 'Von principio. Dasselbe Wort für Männer und Frauen. Ohne un oder una: soy principiante.',
    },
  },
  {
    id: 'no-me-sale', level: 15, es: 'no me sale', pos: 'phrase',
    en: ['I can\'t get it right', 'it isn\'t working for me'], de: ['es klappt bei mir nicht', 'ich kriege es nicht hin'],
    parts: [
      { es: 'no', en: 'not', de: 'nicht' },
      { es: 'me', en: 'to me', de: 'mir' },
      { es: 'sale', en: 'it comes out', de: 'es kommt heraus', form: { en: 'él/ella form of salir', de: 'él/ella-Form von salir' } },
    ],
    literal: { en: 'not to-me it-comes-out', de: 'nicht mir es-kommt-heraus' },
    note: {
      en: 'The natural way to say that a step does not work yet. With the thing: no me sale la vuelta. The happy opposite: ¡ya me sale!',
      de: 'So sagt man, dass ein Schritt noch nicht klappt. Mit der Sache: no me sale la vuelta. Das erfreuliche Gegenteil: ¡ya me sale!',
    },
  },
  {
    id: 'no-te-preocupes', level: 15, es: 'no te preocupes', pos: 'phrase',
    en: ['don\'t worry'], de: ['mach dir keine Sorgen', 'keine Sorge'],
    parts: [
      { es: 'no', en: 'not', de: 'nicht' },
      { es: 'te', en: 'yourself', de: 'dich' },
      { es: 'preocupes', en: 'worry', de: 'sorge', form: { en: 'form of preocupar used after no, to tell someone not to do something', de: 'Form von preocupar nach no, um jemandem zu sagen, dass er etwas nicht tun soll' } },
    ],
    literal: { en: 'not yourself worry', de: 'nicht dich sorge' },
    note: {
      en: 'What people answer when you apologise for a mistake. To a group: no se preocupen.',
      de: 'Das antworten viele, wenn man sich für einen Fehler entschuldigt. Zu einer Gruppe: no se preocupen.',
    },
  },
  {
    id: 'con-permiso', level: 15, es: 'con permiso', pos: 'phrase',
    en: ['excuse me, may I get past?', 'excuse me'], de: ['Entschuldigung, darf ich mal durch?', 'darf ich mal vorbei?'],
    accept: ['permiso'],
    parts: [
      { es: 'con', en: 'with', de: 'mit' },
      { es: 'permiso', en: 'permission', de: 'Erlaubnis', form: { en: 'el permiso', de: 'el permiso' } },
    ],
    literal: { en: 'with permission', de: 'mit Erlaubnis' },
    note: {
      en: 'For getting through a crowd. Perdón is for a mistake, con permiso is said before you pass. Often just permiso.',
      de: 'Um durch eine Menge zu kommen. Perdón sagt man nach einem Missgeschick, con permiso, bevor man vorbeigeht. Oft nur permiso.',
    },
  },
  {
    id: 'dile-que-no', level: 15, es: 'dile que no', pos: 'phrase',
    en: ['tell her no', 'tell him no'], de: ['sag ihr nein', 'sag ihm nein'],
    parts: [
      { es: 'dile', en: 'tell her, tell him', de: 'sag ihr, sag ihm', form: { en: 'di, the request form of decir, and le, to her or to him', de: 'di, Aufforderung von decir, und le, ihr oder ihm' } },
      { es: 'que', en: 'that', de: 'dass' },
      { es: 'no', en: 'no', de: 'nein' },
    ],
    literal: { en: 'tell-her that no', de: 'sag-ihr dass nein' },
    note: {
      en: 'A casino call, one of the first you learn: the follower passes in front of the leader to the other side. You also use it off the dance floor. Le stands for him and for her.',
      de: 'Eine Ansage im Casino, eine der ersten, die man lernt: Die folgende Person geht vor der führenden auf die andere Seite. Man sagt es auch außerhalb der Tanzfläche. Le steht für ihm und für ihr.',
    },
  },

  // ── Level 16: Reactions and questions ───────────────────────────────────────
  {
    id: 'en-serio', level: 16, es: '¿en serio?', pos: 'phrase',
    en: ['seriously?', 'really?', 'are you serious?'], de: ['im Ernst?', 'wirklich?'],
    accept: ['¿de verdad?'],
    parts: [
      { es: 'en', en: 'in', de: 'in' },
      { es: 'serio', en: 'serious', de: 'ernst', form: { en: 'serio, feminine seria', de: 'serio, weiblich seria' } },
    ],
    literal: { en: 'in serious?', de: 'in ernst?' },
    note: {
      en: 'The most common way to show surprise. Said with a rising voice it invites the other person to go on.',
      de: 'Die häufigste Art, Überraschung zu zeigen. Mit steigender Stimme lädt es zum Weitererzählen ein.',
    },
  },
  {
    id: 'de-verdad', level: 16, es: '¿de verdad?', pos: 'phrase',
    en: ['really?', 'is that true?'], de: ['wirklich?', 'echt?'],
    accept: ['¿en serio?'],
    parts: [
      { es: 'de', en: 'of', de: 'von' },
      { es: 'verdad', en: 'truth', de: 'Wahrheit', form: { en: 'la verdad', de: 'la verdad' } },
    ],
    literal: { en: 'of truth?', de: 'von Wahrheit?' },
    note: {
      en: 'Means the same as ¿en serio? You know verdad from ¿verdad? In front of a verb it asks whether something is really so: ¿de verdad bailas?',
      de: 'Heißt dasselbe wie ¿en serio? Verdad ist bekannt aus ¿verdad? Vor einem Verb fragt es, ob etwas wirklich so ist: ¿de verdad bailas?',
    },
  },
  {
    id: 'exacto', level: 16, es: 'exacto', pos: 'expression', syl: 'e-*xac*-to',
    en: ['exactly'], de: ['genau'],
    note: {
      en: 'Agrees completely. As a full sentence: exacto, así es.',
      de: 'Stimmt völlig zu. Als ganzer Satz: exacto, así es.',
    },
  },
  {
    id: 'suerte', level: 16, es: 'suerte', article: 'la', pos: 'noun', syl: '*suer*-te',
    en: ['luck'], de: ['Glück'],
    note: {
      en: '¡Qué suerte! is "how lucky!", ¡buena suerte! or just ¡suerte! is "good luck!". With tener: tienes suerte, you are lucky.',
      de: '¡Qué suerte! heißt „was für ein Glück!“, ¡buena suerte! oder nur ¡suerte! heißt „viel Glück!“. Mit tener: tienes suerte, du hast Glück.',
    },
  },
  {
    id: 'raro', level: 16, es: 'raro', pos: 'adjective', syl: '*ra*-ro',
    en: ['strange', 'odd', 'weird'], de: ['seltsam', 'komisch'],
    feminine: 'rara', forms: ['raros', 'raras'],
    hints: [{ en: 'el libro', de: 'el libro' }, { en: 'la historia', de: 'la historia' }],
    note: {
      en: 'Unlike English "rare" it mostly means strange: ¡qué raro! The first r is rolled.',
      de: 'Anders als „rar“ heißt es meist „seltsam“: ¡qué raro! Das erste r wird gerollt.',
    },
  },
  {
    id: 'me-alegro', level: 16, es: 'me alegro', pos: 'phrase',
    en: ['I am glad', 'I am happy for you'], de: ['das freut mich', 'ich freue mich'],
    hint: { en: 'an answer to good news', de: 'eine Antwort auf gute Nachrichten' },
    parts: [
      { es: 'me', en: 'myself', de: 'mich' },
      { es: 'alegro', en: 'I gladden', de: 'ich erfreue', person: 'yo', form: { en: 'yo form of alegrar', de: 'yo-Form von alegrar' } },
    ],
    literal: { en: 'myself I-gladden', de: 'mich ich-erfreue' },
    note: {
      en: 'The warm answer to good news: ¡me alegro mucho! With a reason it takes de: me alegro de estar aquí.',
      de: 'Die herzliche Antwort auf gute Nachrichten: ¡me alegro mucho! Der Grund steht mit de: me alegro de estar aquí.',
    },
  },
  {
    id: 'ojala', level: 16, es: 'ojalá', pos: 'expression', syl: 'o-ja-*lá*',
    en: ['hopefully', 'I hope so', 'I wish'], de: ['hoffentlich', 'schön wär\'s'],
    note: {
      en: 'On its own it answers a hope: ¿Vas a Cuba? ¡Ojalá! It comes from Arabic, "if God wills". In front of a verb it needs forms that come later.',
      de: 'Allein antwortet es auf eine Hoffnung: ¿Vas a Cuba? ¡Ojalá! Es kommt aus dem Arabischen, „so Gott will“. Vor einem Verb braucht es Formen, die erst später kommen.',
    },
  },
  {
    id: 'depende', level: 16, es: 'depende', pos: 'expression', syl: 'de-*pen*-de',
    en: ['it depends', 'that depends'], de: ['es kommt darauf an', 'das kommt darauf an'],
    note: {
      en: 'A complete answer. What it depends on follows with de: depende del día.',
      de: 'Eine vollständige Antwort. Wovon es abhängt, steht mit de: depende del día.',
    },
  },
  {
    id: 'felicidades', level: 16, es: 'felicidades', pos: 'expression', syl: 'fe-li-ci-*da*-des',
    en: ['congratulations'], de: ['Glückwunsch', 'herzlichen Glückwunsch'],
    accept: ['felicitaciones'],
    note: {
      en: 'For a success and for a birthday. For a success many also say felicitaciones. The reason follows with por.',
      de: 'Zu einem Erfolg und zum Geburtstag. Bei einem Erfolg sagen viele auch felicitaciones. Der Anlass steht mit por.',
    },
  },
  {
    id: 'mi-me', level: 16, es: 'mí', pos: 'pronoun', syl: '*mí*',
    en: ['me'], de: ['mich', 'mir'],
    hint: { en: 'after para, a or por', de: 'nach para, a oder por' },
    note: {
      en: 'The form of yo after a small word such as para, a or por: para mí, a mí. With con it becomes conmigo. The accent keeps it apart from mi, my.',
      de: 'Die Form von yo nach kleinen Wörtern wie para, a oder por: para mí, a mí. Mit con wird es zu conmigo. Der Akzent unterscheidet es von mi, mein.',
    },
  },
  {
    id: 'ti', level: 16, es: 'ti', pos: 'pronoun', syl: '*ti*',
    en: ['you'], de: ['dich', 'dir'],
    hint: { en: 'after para, a or por', de: 'nach para, a oder por' },
    note: {
      en: 'The form of tú after para, a or por: es para ti. With con it becomes contigo. No accent, because there is no second word ti.',
      de: 'Die Form von tú nach para, a oder por: es para ti. Mit con wird es zu contigo. Kein Akzent, weil es kein zweites Wort ti gibt.',
    },
  },
  {
    id: 'y-a-ti', level: 16, es: '¿y a ti?', pos: 'phrase',
    en: ['and you?', 'what about you?'], de: ['und dir?', 'und du?'],
    hint: { en: 'after me gusta …', de: 'nach me gusta …' },
    parts: [
      { es: 'y', en: 'and', de: 'und' },
      { es: 'a', en: 'to', de: 'zu' },
      { es: 'ti', en: 'you', de: 'dir', form: { en: 'the form of tú after a', de: 'die Form von tú nach a' } },
    ],
    literal: { en: 'and to you?', de: 'und zu dir?' },
    note: {
      en: 'Asks back after me gusta, me encanta and me duele, because these say "to me". After soy, tengo or trabajo it is ¿y tú?',
      de: 'Die Rückfrage nach me gusta, me encanta und me duele, weil dort „mir“ steht. Nach soy, tengo oder trabajo heißt es ¿y tú?',
    },
  },
  {
    id: 'a-mi-tambien', level: 16, es: 'a mí también', pos: 'phrase',
    en: ['me too', 'so do I'], de: ['mir auch', 'ich auch'],
    hint: { en: 'after me gusta …', de: 'nach me gusta …' },
    parts: [
      { es: 'a', en: 'to', de: 'zu' },
      { es: 'mí', en: 'me', de: 'mir', form: { en: 'the form of yo after a', de: 'die Form von yo nach a' } },
      { es: 'también', en: 'also', de: 'auch' },
    ],
    literal: { en: 'to me also', de: 'zu mir auch' },
    note: {
      en: 'Agrees with me gusta and me encanta. The opposite answers: a mí no, not me, and a mí tampoco, me neither. After soy or tengo it is yo también.',
      de: 'Stimmt me gusta und me encanta zu. Die Gegenantworten: a mí no, mir nicht, und a mí tampoco, mir auch nicht. Nach soy oder tengo heißt es yo también.',
    },
  },
  {
    id: 'pues', level: 16, es: 'pues', pos: 'adverb', syl: '*pues*',
    en: ['well', 'then'], de: ['na ja', 'also', 'tja'],
    hint: { en: 'at the start of a sentence', de: 'am Satzanfang' },
    note: {
      en: 'A small word that wins time to think: pues no sé. It also softens an answer.',
      de: 'Ein kleines Wort, das Zeit zum Nachdenken schafft: pues no sé. Es macht eine Antwort auch sanfter.',
    },
  },
  {
    id: 'a-ver', level: 16, es: 'a ver', pos: 'phrase',
    en: ['let\'s see', 'let me see'], de: ['mal sehen', 'lass mal sehen'],
    parts: [
      { es: 'a', en: 'to', de: 'zu' },
      { es: 'ver', en: 'see', de: 'sehen', form: { en: 'basic form', de: 'Grundform' } },
    ],
    literal: { en: 'to see', de: 'zu sehen' },
    note: {
      en: 'While you think or look for something. Said as a question, ¿a ver?, it means "show me".',
      de: 'Während man nachdenkt oder etwas sucht. Als Frage, ¿a ver?, heißt es „zeig mal“.',
    },
  },
  {
    id: 'es-que', level: 16, es: 'es que …', pos: 'phrase',
    en: ['it\'s just that …', 'the thing is that …'], de: ['es ist nur so, dass …', 'es ist nämlich so, dass …'],
    parts: [
      { es: 'es', en: 'it is', de: 'es ist', form: { en: 'él/ella form of ser', de: 'él/ella-Form von ser' } },
      { es: 'que', en: 'that', de: 'dass' },
    ],
    literal: { en: 'it-is that …', de: 'es-ist dass …' },
    note: {
      en: 'Gives a reason and sounds softer than porque. Very common after a no: no puedo, es que tengo que trabajar.',
      de: 'Nennt einen Grund und klingt sanfter als porque. Sehr häufig nach einer Absage: no puedo, es que tengo que trabajar.',
    },
  },
  {
    id: 'por-ejemplo', level: 16, es: 'por ejemplo', pos: 'phrase',
    en: ['for example', 'for instance'], de: ['zum Beispiel'],
    parts: [
      { es: 'por', en: 'for, by', de: 'für, durch' },
      { es: 'ejemplo', en: 'example', de: 'Beispiel', form: { en: 'el ejemplo', de: 'el ejemplo' } },
    ],
    literal: { en: 'for example', de: 'für Beispiel' },
    note: {
      en: 'Works exactly as in English, before or after the example.',
      de: 'Funktioniert genau wie im Deutschen, vor oder nach dem Beispiel.',
    },
  },
  {
    id: 'ademas', level: 16, es: 'además', pos: 'adverb', syl: 'a-de-*más*',
    en: ['besides', 'in addition', 'what is more', 'moreover'], de: ['außerdem'],
    note: {
      en: 'Adds a second point, and más is hidden in it: es divertida y además no es cara.',
      de: 'Fügt einen zweiten Punkt hinzu, und más steckt darin: es divertida y además no es cara.',
    },
  },
  {
    id: 'cuando-when', level: 16, es: 'cuando', pos: 'conjunction', syl: '*cuan*-do',
    en: ['when'], de: ['wenn', 'als'],
    hint: { en: 'joins two sentences', de: 'verbindet zwei Sätze' },
    note: {
      en: 'Without an accent it joins two sentences: cuando bailo, estoy contento. With an accent, cuándo asks a question. For "if" it is si.',
      de: 'Ohne Akzent verbindet es zwei Sätze: cuando bailo, estoy contento. Mit Akzent fragt cuándo nach der Zeit. Für „falls“ nimmt man si.',
    },
  },
  {
    id: 'pregunta', level: 16, es: 'pregunta', article: 'la', pos: 'noun', syl: 'pre-*gun*-ta',
    en: ['question'], de: ['Frage'],
    forms: ['preguntas'],
    note: {
      en: 'To ask a question is hacer una pregunta, literally "to make a question".',
      de: 'Eine Frage stellen heißt hacer una pregunta, wörtlich „eine Frage machen“.',
    },
  },
  {
    id: 'preguntar', level: 16, es: 'preguntar', pos: 'verb', syl: 'pre-gun-*tar*',
    en: ['to ask'], de: ['fragen'],
    forms: ['pregunto', 'preguntas', 'pregunta', 'preguntamos', 'preguntan'],
    note: {
      en: 'To ask a question. The person takes a: pregunto a la profesora. To ask for something is pedir, which comes later. To ask about something or someone takes por.',
      de: 'Eine Frage stellen. Die Person steht mit a: pregunto a la profesora. Um etwas bitten heißt pedir, das kommt später. Nach etwas oder jemandem fragen steht mit por.',
    },
  },
  {
    id: 'contar', level: 16, es: 'contar', pos: 'verb', syl: 'con-*tar*',
    en: ['to tell', 'to count'], de: ['erzählen', 'zählen'],
    hint: { en: 'a story, or numbers', de: 'eine Geschichte, oder Zahlen' },
    forms: ['cuento', 'cuentas', 'cuenta', 'contamos', 'cuentan'],
    note: {
      en: 'Both meanings in one verb, as in English "recount". The o becomes ue when it is stressed: cuento. The teacher counts too: contamos uno, dos, tres.',
      de: 'Beide Bedeutungen in einem Verb, wie erzählen und zählen. Das o wird zu ue, wenn es betont ist: cuento. Auch im Kurs wird gezählt: contamos uno, dos, tres.',
    },
  },
  {
    id: 'cuentame', level: 16, es: 'cuéntame', pos: 'expression', syl: '*cuén*-ta-me',
    en: ['tell me'], de: ['erzähl mir', 'erzähl mal'],
    parts: [
      { es: 'cuéntame', en: 'tell me', de: 'erzähl mir', form: { en: 'cuenta, the request form of contar, and me, to me', de: 'cuenta, Aufforderung von contar, und me, mir' } },
    ],
    note: {
      en: 'Keeps the other person talking. Built like dame: cuenta, tell, and me attached. Written together it needs an accent, so that the stress stays on cuen.',
      de: 'Hält das Gespräch am Laufen. Gebaut wie dame: cuenta, erzähl, und me angehängt. Zusammengeschrieben braucht es einen Akzent, damit die Betonung auf cuen bleibt.',
    },
  },
  {
    id: 'entender', level: 16, es: 'entender', pos: 'verb', syl: 'en-ten-*der*',
    en: ['to understand'], de: ['verstehen'],
    forms: ['entiendo', 'entiendes', 'entiende', 'entendemos', 'entienden'], accept: ['comprender'],
    note: {
      en: 'You know it from no entiendo. The e becomes ie when it is stressed: entiendo, entiendes. The past is regular: no entendí.',
      de: 'Bekannt aus no entiendo. Das e wird zu ie, wenn es betont ist: entiendo, entiendes. Die Vergangenheit ist regelmäßig: no entendí.',
    },
  },
  {
    id: 'explicar', level: 16, es: 'explicar', pos: 'verb', syl: 'ex-pli-*car*',
    en: ['to explain'], de: ['erklären'],
    forms: ['explico', 'explicas', 'explica', 'explicamos', 'explican'],
    note: {
      en: 'Regular. To someone: ¿me explicas el paso? The past of yo is written expliqué, to keep the sound.',
      de: 'Regelmäßig. Jemandem: ¿me explicas el paso? Die Vergangenheit von yo schreibt man expliqué, damit der Laut bleibt.',
    },
  },
  {
    id: 'recordar', level: 16, es: 'recordar', pos: 'verb', syl: 're-cor-*dar*',
    en: ['to remember'], de: ['sich erinnern', 'sich erinnern an'],
    forms: ['recuerdo', 'recuerdas', 'recuerda', 'recordamos', 'recuerdan'],
    note: {
      en: 'The thing follows directly: no recuerdo la palabra. The o becomes ue when it is stressed. You also hear me acuerdo, which means the same.',
      de: 'Die Sache folgt direkt: no recuerdo la palabra. Das o wird zu ue, wenn es betont ist. Man hört auch me acuerdo, das heißt dasselbe.',
    },
  },
  {
    id: 'palabra', level: 16, es: 'palabra', article: 'la', pos: 'noun', syl: 'pa-*la*-bra',
    en: ['word'], de: ['Wort'],
    forms: ['palabras'],
    note: {
      en: 'Feminine: una palabra nueva. Useful when you are stuck: no recuerdo la palabra.',
      de: 'Weiblich: una palabra nueva. Nützlich, wenn man nicht weiterweiß: no recuerdo la palabra.',
    },
  },
  {
    id: 'cosa', level: 16, es: 'cosa', article: 'la', pos: 'noun', syl: '*co*-sa',
    en: ['thing'], de: ['Sache', 'Ding'],
    forms: ['cosas'],
    note: {
      en: 'Stands for anything whose name you do not know: ¿cómo se llama esta cosa?',
      de: 'Steht für alles, dessen Namen man nicht kennt: ¿cómo se llama esta cosa?',
    },
  },
  {
    id: 'tipo', level: 16, es: 'tipo', article: 'el', pos: 'noun', syl: '*ti*-po',
    en: ['kind', 'type', 'sort'], de: ['Art', 'Typ'],
    forms: ['tipos'],
    note: {
      en: 'A good way to ask back: ¿qué tipo de música? In casual speech un tipo is also "a guy".',
      de: 'Eine gute Rückfrage: ¿qué tipo de música? Umgangssprachlich ist un tipo auch „ein Typ“.',
    },
  },
  {
    id: 'favorito', level: 16, es: 'favorito', pos: 'adjective', syl: 'fa-vo-*ri*-to',
    en: ['favourite', 'favorite'], de: ['Lieblings-'],
    feminine: 'favorita', forms: ['favoritos', 'favoritas'],
    hints: [{ en: 'el libro', de: 'el libro' }, { en: 'la canción', de: 'la canción' }],
    note: {
      en: 'Stands after the noun: mi canción favorita.',
      de: 'Steht nach dem Nomen: mi canción favorita.',
    },
  },
  {
    id: 'nervioso', level: 16, es: 'nervioso', pos: 'adjective', syl: 'ner-*vio*-so',
    en: ['nervous'], de: ['nervös', 'aufgeregt'],
    feminine: 'nerviosa', forms: ['nerviosos', 'nerviosas'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'With estar, because it passes: estoy nervioso.',
      de: 'Mit estar, weil es vorübergeht: estoy nervioso.',
    },
  },
  {
    id: 'listo', level: 16, es: 'listo', pos: 'adjective', syl: '*lis*-to',
    en: ['ready'], de: ['fertig', 'bereit'],
    feminine: 'lista', forms: ['listos', 'listas'],
    hints: [{ en: 'a man', de: 'ein Mann' }, { en: 'a woman', de: 'eine Frau' }],
    note: {
      en: 'With estar it means ready: ¿estás lista? With ser it means clever. Alone, ¡listo! says "done!". Teachers ask the class: ¿listos?',
      de: 'Mit estar heißt es „fertig, bereit“: ¿estás lista? Mit ser heißt es „schlau“. Allein sagt ¡listo! „fertig!“. Im Kurs hört man: ¿listos?',
    },
  },

  // ── Level 17: Opinions ──────────────────────────────────────────────────────
  {
    id: 'opinion', level: 17, es: 'opinión', article: 'la', pos: 'noun', syl: 'o-pi-*nión*',
    en: ['opinion'], de: ['Meinung'],
    forms: ['opiniones'],
    note: {
      en: 'En mi opinión opens a statement, as in English. Plural without accent: opiniones.',
      de: 'En mi opinión leitet eine Aussage ein: meiner Meinung nach. Mehrzahl ohne Akzent: opiniones.',
    },
  },
  {
    id: 'pensar', level: 17, es: 'pensar', pos: 'verb', syl: 'pen-*sar*',
    en: ['to think'], de: ['denken', 'nachdenken'],
    hint: { en: 'to use your head', de: 'den Kopf benutzen' },
    forms: ['pienso', 'piensas', 'piensa', 'pensamos', 'piensan'],
    note: {
      en: 'To use your head, and to have an opinion: ¿qué piensas de la clase? To think about someone takes en: pienso en ti. The e becomes ie when it is stressed.',
      de: 'Den Kopf benutzen, und eine Meinung haben: ¿qué piensas de la clase? An jemanden denken steht mit en: pienso en ti. Das e wird zu ie, wenn es betont ist.',
    },
  },
  {
    id: 'parecer', level: 17, es: 'parecer', pos: 'verb', syl: 'pa-re-*cer*',
    en: ['to seem'], de: ['scheinen', 'wirken'],
    forms: ['parezco', 'pareces', 'parece', 'parecemos', 'parecen'],
    note: {
      en: 'Mostly used like gustar: me parece bien, it seems good to me, I think it is good. For several things it is parecen. The yo form is parezco.',
      de: 'Meist wie gustar gebraucht: me parece bien, es scheint mir gut, ich finde es gut. Bei mehreren Dingen heißt es parecen. Die yo-Form ist parezco.',
    },
  },
  {
    id: 'que-te-parece', level: 17, es: '¿qué te parece …?', pos: 'phrase',
    en: ['what do you think of …?', 'how do you like …?'], de: ['wie findest du …?', 'was hältst du von …?'],
    parts: [
      { es: 'qué', en: 'what', de: 'was' },
      { es: 'te', en: 'to you', de: 'dir' },
      { es: 'parece', en: 'it seems', de: 'es scheint', form: { en: 'él/ella form of parecer', de: 'él/ella-Form von parecer' } },
    ],
    literal: { en: 'what to-you seems …?', de: 'was dir scheint …?' },
    note: {
      en: 'Asks for an opinion. After the event it is ¿qué te pareció? The answer starts with me: me parece interesante.',
      de: 'Fragt nach einer Meinung. Hinterher heißt es ¿qué te pareció? Die Antwort beginnt mit me: me parece interesante.',
    },
  },
  {
    id: 'que-than', level: 17, es: 'que', pos: 'conjunction', syl: '*que*',
    en: ['than'], de: ['als'],
    hint: { en: 'in a comparison', de: 'in einem Vergleich' },
    note: {
      en: 'In a comparison: más alto que yo, taller than me. The same word as que, that.',
      de: 'In einem Vergleich: más alto que yo, größer als ich. Dasselbe Wort wie que, dass.',
    },
  },
  {
    id: 'tan', level: 17, es: 'tan', pos: 'adverb', syl: '*tan*',
    en: ['so', 'as'], de: ['so'],
    hint: { en: 'before an adjective', de: 'vor einem Adjektiv' },
    note: {
      en: 'Stands before an adjective or adverb: no es tan fácil. With como it compares two equal things: tan alto como tú. Before a noun or alone it is tanto.',
      de: 'Steht vor einem Adjektiv oder Adverb: no es tan fácil. Mit como vergleicht es zwei gleiche Dinge: tan alto como tú. Vor einem Nomen oder allein heißt es tanto.',
    },
  },
  {
    id: 'como-like', level: 17, es: 'como', pos: 'conjunction', syl: '*co*-mo',
    en: ['like', 'as'], de: ['wie'],
    hint: { en: 'in a comparison', de: 'in einem Vergleich' },
    note: {
      en: 'Compares: baila como un profesor. Without an accent, unlike cómo in a question. The same spelling is also "I eat".',
      de: 'Vergleicht: baila como un profesor. Ohne Akzent, anders als cómo in einer Frage. Genauso geschrieben wird auch „ich esse“.',
    },
  },
  {
    id: 'peor', level: 17, es: 'peor', pos: 'adjective', syl: 'pe-*or*',
    en: ['worse'], de: ['schlechter', 'schlimmer'],
    forms: ['peores'],
    note: {
      en: 'The "more" form of malo and mal, without más. The partner of mejor. With the article it is "the worst": el peor día.',
      de: 'Die Steigerung von malo und mal, ohne más. Das Gegenstück zu mejor. Mit Artikel heißt es „der schlechteste“: el peor día.',
    },
  },
  {
    id: 'malo', level: 17, es: 'malo', pos: 'adjective', syl: '*ma*-lo',
    en: ['bad'], de: ['schlecht'],
    hint: { en: 'describes a thing or person', de: 'beschreibt eine Sache oder Person' },
    feminine: 'mala', forms: ['malos', 'malas', 'mal'],
    hints: [{ en: 'el café', de: 'el café' }, { en: 'la idea', de: 'la idea' }],
    note: {
      en: 'Describes a noun, while mal describes how something is done. Before a masculine noun it shortens to mal: un mal día.',
      de: 'Beschreibt ein Nomen, während mal beschreibt, wie etwas getan wird. Vor einem männlichen Nomen wird es zu mal: un mal día.',
    },
  },
  {
    id: 'igual', level: 17, es: 'igual', pos: 'adjective', syl: 'i-*gual*',
    en: ['equal', 'the same'], de: ['gleich'],
    forms: ['iguales'],
    note: {
      en: 'Two things that are alike: son iguales. Igual que is "the same as". In answers igual can also mean "likewise".',
      de: 'Zwei Dinge, die sich gleichen: son iguales. Igual que heißt „genauso wie“. In Antworten kann igual auch „gleichfalls“ heißen.',
    },
  },
  {
    id: 'me-da-igual', level: 17, es: 'me da igual', pos: 'phrase',
    en: ['I don\'t mind', 'it\'s all the same to me'], de: ['mir ist es egal', 'mir egal'],
    parts: [
      { es: 'me', en: 'to me', de: 'mir' },
      { es: 'da', en: 'it gives', de: 'es gibt', form: { en: 'él/ella form of dar', de: 'él/ella-Form von dar' } },
      { es: 'igual', en: 'the same', de: 'gleich' },
    ],
    literal: { en: 'to-me it-gives the same', de: 'mir es-gibt gleich' },
    note: {
      en: 'For leaving the choice to others. Said friendly, it is polite. Said flatly, it can sound like "I don\'t care".',
      de: 'Um anderen die Wahl zu lassen. Freundlich gesagt ist es höflich, trocken gesagt klingt es gleichgültig.',
    },
  },
  {
    id: 'mismo', level: 17, es: 'mismo', pos: 'adjective', syl: '*mis*-mo',
    en: ['same'], de: ['selbe', 'gleiche'],
    feminine: 'misma', forms: ['mismos', 'mismas'],
    hints: [{ en: 'el día', de: 'el día' }, { en: 'la canción', de: 'la canción' }],
    note: {
      en: 'Stands before the noun, with the article: el mismo día, la misma canción. Lo mismo is "the same thing".',
      de: 'Steht vor dem Nomen, mit Artikel: el mismo día, la misma canción. Lo mismo heißt „dasselbe“.',
    },
  },
  {
    id: 'preferir', level: 17, es: 'preferir', pos: 'verb', syl: 'pre-fe-*rir*',
    en: ['to prefer'], de: ['lieber mögen', 'bevorzugen'],
    forms: ['prefiero', 'prefieres', 'prefiere', 'preferimos', 'prefieren'],
    past: ['preferí', 'preferiste', 'prefirió', 'preferimos', 'prefirieron'],
    note: {
      en: 'Followed by a thing or by a verb in its basic form: prefiero bailar. The e becomes ie when it is stressed, and in the past él says prefirió.',
      de: 'Danach folgt eine Sache oder ein Verb in der Grundform: prefiero bailar. Das e wird zu ie, wenn es betont ist, und in der Vergangenheit heißt es bei él prefirió.',
    },
  },
  {
    id: 'importante', level: 17, es: 'importante', pos: 'adjective', syl: 'im-por-*tan*-te',
    en: ['important'], de: ['wichtig'],
    forms: ['importantes'],
    note: {
      en: 'One form for masculine and feminine. Lo más importante is "the most important thing".',
      de: 'Eine Form für männlich und weiblich. Lo más importante heißt „das Wichtigste“.',
    },
  },
  {
    id: 'eso', level: 17, es: 'eso', pos: 'pronoun', syl: '*e*-so',
    en: ['that'], de: ['das'],
    hint: { en: 'that thing, what you said', de: 'das da, was du gesagt hast' },
    note: {
      en: 'Points back to something that was said or shown, without naming it: eso no es verdad. Esto is "this". With a noun it changes: ese libro, esa canción.',
      de: 'Weist auf etwas Gesagtes oder Gezeigtes, ohne es zu nennen: eso no es verdad. Esto heißt „dies hier“. Vor einem Nomen verändert es sich: ese libro, esa canción.',
    },
  },
  {
    id: 'por-eso', level: 17, es: 'por eso', pos: 'phrase',
    en: ['that\'s why', 'that is why', 'therefore'], de: ['deshalb', 'darum'],
    parts: [
      { es: 'por', en: 'because of', de: 'wegen' },
      { es: 'eso', en: 'that', de: 'das' },
    ],
    literal: { en: 'because-of that', de: 'wegen das' },
    note: {
      en: 'Gives the result, while porque gives the reason: estoy enfermo, por eso no voy.',
      de: 'Nennt die Folge, während porque den Grund nennt: estoy enfermo, por eso no voy.',
    },
  },
  {
    id: 'aunque', level: 17, es: 'aunque', pos: 'conjunction', syl: '*aun*-que',
    en: ['although', 'even though', 'though'], de: ['obwohl'],
    note: {
      en: 'Joins two sentences that do not quite fit: me gustó, aunque fue difícil. It can also come first.',
      de: 'Verbindet zwei Sätze, die nicht ganz zusammenpassen: me gustó, aunque fue difícil. Es kann auch am Anfang stehen.',
    },
  },
  {
    id: 'tienes-razon', level: 17, es: 'tienes razón', pos: 'phrase',
    en: ['you are right'], de: ['du hast recht'],
    parts: [
      { es: 'tienes', en: 'you have', de: 'du hast', person: 'tú', form: { en: 'tú form of tener', de: 'tú-Form von tener' } },
      { es: 'razón', en: 'reason, right', de: 'Recht, Vernunft', form: { en: 'la razón', de: 'la razón' } },
    ],
    literal: { en: 'you-have reason', de: 'du-hast Vernunft' },
    note: {
      en: 'Being right is something you have in Spanish, like being hungry. I am right: tengo razón.',
      de: 'Recht hat man im Spanischen, genau wie im Deutschen. Ich habe recht: tengo razón.',
    },
  },
  {
    id: 'sobre-todo', level: 17, es: 'sobre todo', pos: 'phrase',
    en: ['especially', 'above all', 'mainly'], de: ['vor allem'],
    parts: [
      { es: 'sobre', en: 'above, on', de: 'über, auf' },
      { es: 'todo', en: 'everything', de: 'alles' },
    ],
    literal: { en: 'above everything', de: 'über alles' },
    note: {
      en: 'Picks out the most important thing: me gusta la comida, sobre todo el arroz.',
      de: 'Hebt das Wichtigste hervor: me gusta la comida, sobre todo el arroz.',
    },
  },
  {
    id: 'bastante', level: 17, es: 'bastante', pos: 'adverb', syl: 'bas-*tan*-te',
    en: ['quite', 'fairly', 'pretty', 'enough'], de: ['ziemlich', 'genug'],
    forms: ['bastantes'],
    note: {
      en: 'Between un poco and muy: bastante difícil. Before a noun it means "enough" or "quite a lot": bastante tiempo.',
      de: 'Zwischen un poco und muy: bastante difícil. Vor einem Nomen heißt es „genug“ oder „ziemlich viel“: bastante tiempo.',
    },
  },
  {
    id: 'fuerte', level: 17, es: 'fuerte', pos: 'adjective', syl: '*fuer*-te',
    en: ['strong', 'loud'], de: ['stark', 'laut'],
    forms: ['fuertes'],
    note: {
      en: 'A strong person, a strong coffee, and loud music: la música está muy fuerte.',
      de: 'Eine starke Person, ein starker Kaffee, und laute Musik: la música está muy fuerte.',
    },
  },
  {
    id: 'largo', level: 17, es: 'largo', pos: 'adjective', syl: '*lar*-go',
    en: ['long'], de: ['lang'],
    feminine: 'larga', forms: ['largos', 'largas'],
    hints: [{ en: 'el libro', de: 'el libro' }, { en: 'la película', de: 'la película' }],
    note: {
      en: 'Careful, it is not "large", which is grande. The opposite is corto.',
      de: 'Nicht mit grande, groß, verwechseln. Das Gegenteil ist corto.',
    },
  },
  {
    id: 'corto', level: 17, es: 'corto', pos: 'adjective', syl: '*cor*-to',
    en: ['short'], de: ['kurz'],
    feminine: 'corta', forms: ['cortos', 'cortas'],
    hints: [{ en: 'el libro', de: 'el libro' }, { en: 'la película', de: 'la película' }],
    note: {
      en: 'For things and for time: una canción corta. A person who is not tall is bajo, not corto.',
      de: 'Für Dinge und für die Zeit: una canción corta. Eine Person, die nicht groß ist, ist bajo, nicht corto.',
    },
  },
  {
    id: 'grupo', level: 17, es: 'grupo', article: 'el', pos: 'noun', syl: '*gru*-po',
    en: ['group', 'band'], de: ['Gruppe', 'Band'],
    forms: ['grupos'],
    note: {
      en: 'A group of people, and also a band. Masculine: el grupo.',
      de: 'Eine Gruppe von Menschen, und auch eine Band. Männlich: el grupo.',
    },
  },
  {
    id: 'horrible', level: 17, es: 'horrible', pos: 'adjective', syl: 'ho-*rri*-ble',
    en: ['horrible', 'awful'], de: ['schrecklich', 'furchtbar'],
    forms: ['horribles'],
    note: {
      en: 'The opposite end from genial. One form for masculine and feminine. The h is silent.',
      de: 'Das andere Ende von genial. Eine Form für männlich und weiblich. Das h ist stumm.',
    },
  },
  {
    id: 'vale-la-pena', level: 17, es: 'vale la pena', pos: 'phrase',
    en: ['it\'s worth it', 'it is worth it'], de: ['es lohnt sich'],
    parts: [
      { es: 'vale', en: 'it is worth', de: 'es ist wert', form: { en: 'él/ella form of valer', de: 'él/ella-Form von valer' } },
      { es: 'la', en: 'the', de: 'die' },
      { es: 'pena', en: 'trouble, sorrow', de: 'Mühe, Kummer', form: { en: 'la pena, as in ¡qué pena!', de: 'la pena, wie in ¡qué pena!' } },
    ],
    literal: { en: 'it-is-worth the trouble', de: 'es-ist-wert die Mühe' },
    note: {
      en: 'For a workshop, a trip, a film. With a verb: vale la pena ir. The opposite: no vale la pena.',
      de: 'Für einen Workshop, eine Reise, einen Film. Mit einem Verb: vale la pena ir. Das Gegenteil: no vale la pena.',
    },
  },
  {
    id: 'recomendar', level: 17, es: 'recomendar', pos: 'verb', syl: 're-co-men-*dar*',
    en: ['to recommend'], de: ['empfehlen'],
    forms: ['recomiendo', 'recomiendas', 'recomienda', 'recomendamos', 'recomiendan'],
    note: {
      en: 'With me and te for the person: ¿qué me recomiendas? The e becomes ie when it is stressed: recomiendo.',
      de: 'Mit me und te für die Person: ¿qué me recomiendas? Das e wird zu ie, wenn es betont ist: recomiendo.',
    },
  },
  {
    id: 'me-interesa', level: 17, es: 'me interesa …', pos: 'phrase',
    en: ['I am interested in …', '… interests me'], de: ['mich interessiert …', 'ich interessiere mich für …'],
    forms: ['me interesan', 'te interesa', 'te interesan'],
    parts: [
      { es: 'me', en: 'me', de: 'mich' },
      { es: 'interesa', en: 'interests', de: 'interessiert', form: { en: 'él/ella form of interesar', de: 'él/ella-Form von interesar' } },
    ],
    literal: { en: 'me interests …', de: 'mich interessiert …' },
    note: {
      en: 'Works like me gusta: the thing does the interesting. For several things: me interesan.',
      de: 'Funktioniert wie me gusta: Die Sache interessiert mich. Bei mehreren Dingen: me interesan.',
    },
  },
  {
    id: 'parte', level: 17, es: 'parte', article: 'la', pos: 'noun', syl: '*par*-te',
    en: ['part'], de: ['Teil'],
    forms: ['partes'],
    note: {
      en: 'Feminine: la mejor parte, the best part.',
      de: 'Weiblich: la mejor parte, der beste Teil.',
    },
  },
  {
    id: 'al-final', level: 17, es: 'al final', pos: 'phrase',
    en: ['in the end', 'at the end'], de: ['am Ende', 'zum Schluss'],
    parts: [
      { es: 'al', en: 'to the, at the', de: 'zum, am', form: { en: 'a and el in one word', de: 'a und el in einem Wort' } },
      { es: 'final', en: 'end', de: 'Ende', form: { en: 'el final', de: 'el final' } },
    ],
    literal: { en: 'at-the end', de: 'am Ende' },
    note: {
      en: 'For how a story ends. At the end of something takes de: al final de la clase.',
      de: 'Für den Ausgang einer Geschichte. Am Ende von etwas steht mit de: al final de la clase.',
    },
  },
];
