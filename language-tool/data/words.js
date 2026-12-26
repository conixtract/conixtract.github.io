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
   syl      syllables split by '-', the stressed one between '*', without ¿ ? ¡ !.
            Not for phrases.
   ipa      Latin American pronunciation: c before e or i and z sound like s, ll like y.
            Not for phrases.
   en, de   translations; the first one is the main one, all are accepted as answers
   hint     optional { en, de }: tells apart items that share a translation
   forms    other forms of the word that may appear in sentences
   accept   other Spanish answers that are just as right, e.g. the feminine form
   parts    how the item is built: [{ es, en, de, form? }], one entry per word of a
            phrase, in order. form: { en, de } says which form of which word it is.
            Required for phrases. Useful for single words that are a form of another.
   literal  { en, de }: the item word for word, in Spanish word order. A hyphen joins
            what one Spanish word says: 'not I-understand'. Required for phrases.
   note     { en, de }: short explanation */
/* Old id → new id, for words whose id had to change. Entries stay here for good. */
export const renamedIds = {};

export const words = [
  // ── Level 1: Hello ───────────────────────────────────────────────────────
  {
    id: 'hola', level: 1, es: 'hola', pos: 'expression', syl: '*ho*-la', ipa: '/ˈola/',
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
    id: 'bien', level: 1, es: 'bien', pos: 'adverb', syl: '*bien*', ipa: '/ˈbjen/',
    en: ['fine', 'well', 'good'], de: ['gut'],
    note: {
      en: 'The usual answer to ¿qué tal?. It describes how something is going or how it is done.',
      de: 'Die übliche Antwort auf ¿qué tal?. Beschreibt, wie etwas läuft oder gemacht wird.',
    },
  },
  {
    id: 'muy', level: 1, es: 'muy', pos: 'adverb', syl: '*muy*', ipa: '/ˈmui/',
    en: ['very'], de: ['sehr'],
    note: {
      en: 'Makes the next word stronger: muy bien, very well.',
      de: 'Verstärkt das folgende Wort: muy bien, sehr gut.',
    },
  },
  {
    id: 'gracias', level: 1, es: 'gracias', pos: 'expression', syl: '*gra*-cias', ipa: '/ˈɡɾasjas/',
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
    id: 'me-llamo', level: 1, es: 'me llamo …', pos: 'phrase',
    en: ['my name is …', 'I am called …'], de: ['ich heiße …'],
    parts: [
      { es: 'me', en: 'myself', de: 'mich', form: { en: 'goes with yo', de: 'gehört zu yo' } },
      { es: 'llamo', en: 'I call', de: 'ich nenne', form: { en: 'yo form of llamar, to call', de: 'yo-Form von llamar, nennen oder rufen' } },
    ],
    literal: { en: 'myself I-call …', de: 'mich ich-nenne …' },
    note: {
      en: 'How you give your name. The ll sounds like the y in "yes".',
      de: 'So nennt man seinen Namen. Das ll klingt wie ein j.',
    },
  },
  {
    id: 'como-te-llamas', level: 1, es: '¿cómo te llamas?', pos: 'phrase',
    en: ['what\'s your name?', 'what are you called?'], de: ['wie heißt du?'],
    parts: [
      { es: 'cómo', en: 'how', de: 'wie' },
      { es: 'te', en: 'yourself', de: 'dich', form: { en: 'goes with tú', de: 'gehört zu tú' } },
      { es: 'llamas', en: 'you call', de: 'du nennst', form: { en: 'tú form of llamar, to call', de: 'tú-Form von llamar, nennen oder rufen' } },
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
    id: 'encantado', level: 1, es: 'encantado', pos: 'expression', syl: 'en-can-*ta*-do', ipa: '/enkanˈtado/',
    en: ['delighted to meet you', 'delighted', 'pleased to meet you'], de: ['sehr erfreut', 'angenehm'],
    forms: ['encantada'], accept: ['encantada'],
    parts: [
      { es: 'encantado', en: 'enchanted, delighted', de: 'bezaubert, begeistert', form: { en: 'from encantar, to delight', de: 'von encantar, begeistern' } },
    ],
    note: {
      en: 'Said when you are introduced, a little more formal than mucho gusto. A man says encantado, a woman says encantada. The same verb is in me encanta.',
      de: 'Sagt man beim Kennenlernen, etwas förmlicher als mucho gusto. Ein Mann sagt encantado, eine Frau encantada. Dasselbe Verb steckt in me encanta.',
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
    id: 'y', level: 1, es: 'y', pos: 'conjunction', syl: '*y*', ipa: '/i/',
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
    id: 'perdon', level: 1, es: 'perdón', pos: 'expression', syl: 'per-*dón*', ipa: '/peɾˈdon/',
    en: ['excuse me', 'sorry', 'pardon'], de: ['Entschuldigung'],
    note: {
      en: 'For getting someone\'s attention, for passing through, and after a small mistake such as stepping on a foot.',
      de: 'Um jemanden anzusprechen, um vorbeizukommen und nach einem kleinen Missgeschick, etwa wenn man jemandem auf den Fuß tritt.',
    },
  },
  {
    id: 'adios', level: 1, es: 'adiós', pos: 'expression', syl: 'a-*diós*', ipa: '/aˈdjos/',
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
    id: 'chao', level: 1, es: 'chao', pos: 'expression', syl: '*cha*-o', ipa: '/ˈtʃao/',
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
    id: 'claro', level: 1, es: 'claro', pos: 'expression', syl: '*cla*-ro', ipa: '/ˈklaɾo/',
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
    id: 'amigo', level: 1, es: 'amigo', article: 'el', pos: 'noun', syl: 'a-*mi*-go', ipa: '/aˈmiɡo/',
    en: ['friend'], de: ['Freund'],
    forms: ['amiga', 'amigos', 'amigas'],
    note: {
      en: 'A male friend. A female friend is la amiga.',
      de: 'Ein Freund. Eine Freundin ist la amiga.',
    },
  },
  {
    id: 'bailamos', level: 1, es: '¿bailamos?', pos: 'expression', syl: 'bai-*la*-mos', ipa: '/baiˈlamos/',
    en: ['shall we dance?', 'do we dance?'], de: ['wollen wir tanzen?'],
    parts: [
      { es: 'bailamos', en: 'we dance', de: 'wir tanzen', form: { en: 'nosotros form of bailar, to dance', de: 'nosotros-Form von bailar, tanzen' } },
    ],
    note: {
      en: 'The shortest way to ask someone for a dance.',
      de: 'Die kürzeste Art, jemanden zum Tanzen aufzufordern.',
    },
  },

  // ── Level 2: Where are you from? ─────────────────────────────────────────
  {
    id: 'ser', level: 2, es: 'ser', pos: 'verb', syl: '*ser*', ipa: '/ˈseɾ/',
    en: ['to be'], de: ['sein'],
    hint: { en: 'identity, origin', de: 'Identität, Herkunft' },
    forms: ['soy', 'eres', 'es', 'somos', 'son'],
    note: {
      en: 'Used for what someone or something is: names, origin, professions, lasting characteristics. Spanish has a second verb for "to be", estar.',
      de: 'Für das, was jemand oder etwas ist: Namen, Herkunft, Berufe, dauerhafte Eigenschaften. Das Spanische hat ein zweites Verb für „sein“: estar.',
    },
  },
  {
    id: 'de', level: 2, es: 'de', pos: 'preposition', syl: '*de*', ipa: '/de/',
    en: ['from', 'of'], de: ['von', 'aus'],
    note: {
      en: 'Shows origin (soy de Alemania) and belonging (un amigo de Ana).',
      de: 'Zeigt Herkunft (soy de Alemania) und Zugehörigkeit (un amigo de Ana).',
    },
  },
  {
    id: 'soy-de', level: 2, es: 'soy de …', pos: 'phrase',
    en: ['I am from …', 'I come from …'], de: ['ich bin aus …', 'ich komme aus …'],
    parts: [
      { es: 'soy', en: 'I am', de: 'ich bin', form: { en: 'yo form of ser', de: 'yo-Form von ser' } },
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
      { es: 'eres', en: 'you are', de: 'du bist', form: { en: 'tú form of ser', de: 'tú-Form von ser' } },
    ],
    literal: { en: 'from where you-are?', de: 'von wo du-bist?' },
    note: {
      en: 'The small word de comes first and never goes to the end, unlike "from" in English.',
      de: 'Das kleine Wort de steht am Anfang, wie „von“ in „von wo“.',
    },
  },
  {
    id: 'alemania', level: 2, es: 'Alemania', pos: 'name', syl: 'A-le-*ma*-nia', ipa: '/aleˈmanja/',
    en: ['Germany'], de: ['Deutschland'],
    note: {
      en: 'Countries are written with a capital letter, as in English.',
      de: 'Länder schreibt man groß, wie im Deutschen.',
    },
  },
  {
    id: 'espana', level: 2, es: 'España', pos: 'name', syl: 'Es-*pa*-ña', ipa: '/esˈpaɲa/',
    en: ['Spain'], de: ['Spanien'],
    note: {
      en: 'The ñ is a letter of its own and sounds like the ny in "canyon".',
      de: 'Das ñ ist ein eigener Buchstabe und klingt wie das gn in „Champagner“.',
    },
  },
  {
    id: 'aleman', level: 2, es: 'alemán', pos: 'adjective', syl: 'a-le-*mán*', ipa: '/aleˈman/',
    en: ['German'], de: ['deutsch', 'Deutscher'],
    forms: ['alemana', 'alemanes', 'alemanas'], accept: ['alemana'],
    note: {
      en: 'The nationality and the language. Written with a small letter. A woman is alemana.',
      de: 'Die Nationalität und die Sprache. Man schreibt es klein. Eine Frau ist alemana.',
    },
  },
  {
    id: 'espanol', level: 2, es: 'español', pos: 'adjective', syl: 'es-pa-*ñol*', ipa: '/espaˈɲol/',
    en: ['Spanish'], de: ['spanisch', 'Spanier'],
    forms: ['española', 'españoles', 'españolas'], accept: ['española'],
    note: {
      en: 'The nationality and the language. A woman is española.',
      de: 'Die Nationalität und die Sprache. Eine Frau ist española.',
    },
  },
  {
    id: 'ingles', level: 2, es: 'inglés', pos: 'adjective', syl: 'in-*glés*', ipa: '/inˈɡles/',
    en: ['English'], de: ['englisch', 'Engländer'],
    forms: ['inglesa', 'ingleses', 'inglesas'], accept: ['inglesa'],
    note: {
      en: 'The nationality and the language. The feminine form inglesa has no accent.',
      de: 'Die Nationalität und die Sprache. Die weibliche Form inglesa hat keinen Akzent.',
    },
  },
  {
    id: 'hablar', level: 2, es: 'hablar', pos: 'verb', syl: 'ha-*blar*', ipa: '/aˈblaɾ/',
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
      { es: 'hablas', en: 'you speak', de: 'du sprichst', form: { en: 'tú form of hablar', de: 'tú-Form von hablar' } },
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
      { es: 'estoy', en: 'I am', de: 'ich bin', form: { en: 'yo form of estar', de: 'yo-Form von estar' } },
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
      { es: 'entiendo', en: 'I understand', de: 'ich verstehe', form: { en: 'yo form of entender; the e becomes ie', de: 'yo-Form von entender; das e wird zu ie' } },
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
      { es: 'puedes', en: 'you can', de: 'du kannst', form: { en: 'tú form of poder; the o becomes ue', de: 'tú-Form von poder; das o wird zu ue' } },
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
      { es: 'siento', en: 'I feel', de: 'ich fühle', form: { en: 'yo form of sentir, to feel or regret; the e becomes ie', de: 'yo-Form von sentir, fühlen oder bedauern; das e wird zu ie' } },
    ],
    literal: { en: 'it I-feel', de: 'es ich-fühle' },
    note: {
      en: 'Expresses regret. Stronger than perdón.',
      de: 'Drückt Bedauern aus. Stärker als perdón.',
    },
  },
  {
    id: 'donde', level: 2, es: 'dónde', pos: 'question', syl: '*dón*-de', ipa: '/ˈdonde/',
    en: ['where?'], de: ['wo?'],
    note: {
      en: 'Question words carry an accent mark in writing.',
      de: 'Fragewörter tragen in der Schrift einen Akzent.',
    },
  },
  {
    id: 'quien', level: 2, es: 'quién', pos: 'question', syl: '*quién*', ipa: '/ˈkjen/',
    en: ['who?'], de: ['wer?'],
    note: {
      en: 'Asks for a person: ¿Quién es? The u after q is silent.',
      de: 'Fragt nach einer Person: ¿Quién es? Das u nach q ist stumm.',
    },
  },
  {
    id: 'vivo-en', level: 2, es: 'vivo en …', pos: 'phrase',
    en: ['I live in …'], de: ['ich wohne in …', 'ich lebe in …'],
    parts: [
      { es: 'vivo', en: 'I live', de: 'ich wohne', form: { en: 'yo form of vivir, to live', de: 'yo-Form von vivir, wohnen oder leben' } },
      { es: 'en', en: 'in', de: 'in' },
    ],
    literal: { en: 'I-live in …', de: 'ich-wohne in …' },
    note: {
      en: 'Says where you live. The v sounds like a b.',
      de: 'Sagt, wo man wohnt. Das v klingt wie ein b.',
    },
  },
  {
    id: 'en', level: 2, es: 'en', pos: 'preposition', syl: '*en*', ipa: '/en/',
    en: ['in', 'on', 'at'], de: ['in', 'auf', 'an'],
    note: {
      en: 'Says where something is. It covers "in", "on" and often "at". For languages too: en alemán.',
      de: 'Gibt an, wo etwas ist. Es steht für „in“, „auf“ und oft „an“. Auch bei Sprachen: en alemán.',
    },
  },
  {
    id: 'aqui', level: 2, es: 'aquí', pos: 'adverb', syl: 'a-*quí*', ipa: '/aˈki/',
    en: ['here'], de: ['hier'],
    note: {
      en: 'The place where the speaker is.',
      de: 'Der Ort, an dem man gerade ist.',
    },
  },
  {
    id: 'el-pronoun', level: 2, es: 'él', pos: 'pronoun', syl: '*él*', ipa: '/ˈel/',
    en: ['he'], de: ['er'],
    note: {
      en: 'The accent separates it from el, "the".',
      de: 'Der Akzent unterscheidet es von el, dem Artikel.',
    },
  },
  {
    id: 'ella', level: 2, es: 'ella', pos: 'pronoun', syl: '*e*-lla', ipa: '/ˈeʝa/',
    en: ['she'], de: ['sie'],
    note: {
      en: 'The ll sounds like the y in "yes".',
      de: 'Das ll klingt wie ein j.',
    },
  },
  {
    id: 'pero', level: 2, es: 'pero', pos: 'conjunction', syl: '*pe*-ro', ipa: '/ˈpeɾo/',
    en: ['but'], de: ['aber'],
    note: {
      en: 'Connects two statements that contrast. The single r is one quick tap of the tongue.',
      de: 'Verbindet zwei Aussagen, die im Gegensatz stehen. Das einfache r ist ein kurzer Zungenschlag.',
    },
  },
  {
    id: 'tambien', level: 2, es: 'también', pos: 'adverb', syl: 'tam-*bién*', ipa: '/tamˈbjen/',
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
      { es: 'estás', en: 'you are', de: 'du bist', form: { en: 'tú form of estar', de: 'tú-Form von estar' } },
    ],
    literal: { en: 'how you-are?', de: 'wie du-bist?' },
    note: {
      en: 'Asks how someone is feeling. A little more personal than ¿qué tal?.',
      de: 'Fragt, wie es jemandem geht. Etwas persönlicher als ¿qué tal?.',
    },
  },
  {
    id: 'estar', level: 3, es: 'estar', pos: 'verb', syl: 'es-*tar*', ipa: '/esˈtaɾ/',
    en: ['to be'], de: ['sein'],
    hint: { en: 'condition, location', de: 'Zustand, Ort' },
    forms: ['estoy', 'estás', 'está', 'estamos', 'están'],
    note: {
      en: 'Used for how someone feels at the moment and for where something is. For what something is, use ser.',
      de: 'Dafür, wie es jemandem gerade geht und wo etwas ist. Für das, was etwas ist, nimmt man ser.',
    },
  },
  {
    id: 'cansado', level: 3, es: 'cansado', pos: 'adjective', syl: 'can-*sa*-do', ipa: '/kanˈsado/',
    en: ['tired'], de: ['müde'],
    forms: ['cansada', 'cansados', 'cansadas'], accept: ['cansada'],
    note: {
      en: 'Goes with estar: estoy cansado. A woman says cansada.',
      de: 'Steht mit estar: estoy cansado. Eine Frau sagt cansada.',
    },
  },
  {
    id: 'contento', level: 3, es: 'contento', pos: 'adjective', syl: 'con-*ten*-to', ipa: '/konˈtento/',
    en: ['happy', 'glad', 'pleased'], de: ['zufrieden', 'froh'],
    forms: ['contenta', 'contentos', 'contentas'], accept: ['contenta'],
    note: {
      en: 'Happy at the moment. Goes with estar. A woman says contenta.',
      de: 'Im Moment froh. Steht mit estar. Eine Frau sagt contenta.',
    },
  },
  {
    id: 'mal', level: 3, es: 'mal', pos: 'adverb', syl: '*mal*', ipa: '/ˈmal/',
    en: ['badly', 'bad', 'not well'], de: ['schlecht'],
    note: {
      en: 'The opposite of bien: estoy mal.',
      de: 'Das Gegenteil von bien: estoy mal.',
    },
  },
  {
    id: 'regular', level: 3, es: 'regular', pos: 'adjective', syl: 're-gu-*lar*', ipa: '/reɡuˈlaɾ/',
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
    id: 'hoy', level: 3, es: 'hoy', pos: 'adverb', syl: '*hoy*', ipa: '/ˈoi/',
    en: ['today'], de: ['heute'],
    note: {
      en: 'This day. The h is silent, so it sounds like "oy".',
      de: 'Der heutige Tag. Das h ist stumm, das Wort klingt also wie „oi“.',
    },
  },
  {
    id: 'el', level: 3, es: 'el', pos: 'article', syl: '*el*', ipa: '/el/',
    en: ['the'], de: ['der', 'die', 'das'],
    forms: ['la', 'los', 'las'], accept: ['la', 'los', 'las'],
    note: {
      en: 'The definite article. It is el for masculine and la for feminine nouns, los and las in the plural.',
      de: 'Der bestimmte Artikel: el bei männlichen, la bei weiblichen Nomen, los und las im Plural.',
    },
  },
  {
    id: 'un', level: 3, es: 'un', pos: 'article', syl: '*un*', ipa: '/un/',
    en: ['a', 'an'], de: ['ein', 'eine'],
    forms: ['una'], accept: ['una'],
    note: {
      en: 'The indefinite article. It is un for masculine and una for feminine nouns.',
      de: 'Der unbestimmte Artikel: un bei männlichen, una bei weiblichen Nomen.',
    },
  },
  {
    id: 'musica', level: 3, es: 'música', article: 'la', pos: 'noun', syl: '*mú*-si-ca', ipa: '/ˈmusika/',
    en: ['music'], de: ['Musik'],
    note: {
      en: 'Stressed on the first syllable, which is why it has an accent mark.',
      de: 'Auf der ersten Silbe betont, deshalb der Akzent.',
    },
  },
  {
    id: 'cancion', level: 3, es: 'canción', article: 'la', pos: 'noun', syl: 'can-*ción*', ipa: '/kanˈsjon/',
    en: ['song'], de: ['Lied', 'Song'],
    forms: ['canciones'],
    note: {
      en: 'Nouns ending in -ción are feminine. English words in -tion often match: nación, información.',
      de: 'Nomen auf -ción sind weiblich. Deutsche Wörter auf -tion passen oft dazu: nación, información.',
    },
  },
  {
    id: 'fiesta', level: 3, es: 'fiesta', article: 'la', pos: 'noun', syl: '*fies*-ta', ipa: '/ˈfjesta/',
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
    id: 'mucho', level: 3, es: 'mucho', pos: 'adverb', syl: '*mu*-cho', ipa: '/ˈmutʃo/',
    en: ['a lot', 'much', 'very much'], de: ['viel', 'sehr'],
    forms: ['mucha', 'muchos', 'muchas'],
    note: {
      en: 'Goes with verbs: me gusta mucho. With adjectives use muy.',
      de: 'Steht bei Verben: me gusta mucho. Bei Adjektiven nimmt man muy.',
    },
  },
  {
    id: 'este', level: 3, es: 'este', pos: 'adjective', syl: '*es*-te', ipa: '/ˈeste/',
    en: ['this'], de: ['dieser', 'diese', 'dieses'],
    forms: ['esta', 'estos', 'estas'], accept: ['esta'],
    note: {
      en: 'Points at something near you. It is este for masculine and esta for feminine nouns: esta canción.',
      de: 'Zeigt auf etwas in der Nähe: este bei männlichen, esta bei weiblichen Nomen: esta canción.',
    },
  },
  {
    id: 'bailar', level: 3, es: 'bailar', pos: 'verb', syl: 'bai-*lar*', ipa: '/baiˈlaɾ/',
    en: ['to dance'], de: ['tanzen'],
    forms: ['bailo', 'bailas', 'baila', 'bailamos', 'bailan'],
    note: {
      en: 'Bailo means "I dance", bailas "you dance".',
      de: 'Bailo heißt „ich tanze“, bailas „du tanzt“.',
    },
  },
  {
    id: 'salsa', level: 3, es: 'salsa', article: 'la', pos: 'noun', syl: '*sal*-sa', ipa: '/ˈsalsa/',
    en: ['salsa'], de: ['Salsa'],
    note: {
      en: 'The music and the dance. The word also means "sauce".',
      de: 'Die Musik und der Tanz. Das Wort bedeutet auch „Soße“.',
    },
  },
  {
    id: 'bueno', level: 3, es: 'bueno', pos: 'adjective', syl: '*bue*-no', ipa: '/ˈbweno/',
    en: ['good'], de: ['gut'],
    hint: { en: 'describes a thing or person', de: 'beschreibt eine Sache oder Person' },
    forms: ['buena', 'buenos', 'buenas', 'buen'], accept: ['buena'],
    note: {
      en: 'Describes a noun: la música es buena. Before a masculine noun it shortens to buen: un buen día.',
      de: 'Beschreibt ein Nomen: la música es buena. Vor einem männlichen Nomen wird es zu buen: un buen día.',
    },
  },
  {
    id: 'bonito', level: 3, es: 'bonito', pos: 'adjective', syl: 'bo-*ni*-to', ipa: '/boˈnito/',
    en: ['pretty', 'nice', 'beautiful', 'lovely'], de: ['schön', 'hübsch'],
    forms: ['bonita', 'bonitos', 'bonitas'], accept: ['bonita'],
    note: {
      en: 'For things, places, songs. The ending follows the noun: una canción bonita.',
      de: 'Für Dinge, Orte, Lieder. Die Endung richtet sich nach dem Nomen: una canción bonita.',
    },
  },
  {
    id: 'genial', level: 3, es: 'genial', pos: 'adjective', syl: 'ge-*nial*', ipa: '/xeˈnjal/',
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
    id: 'que', level: 3, es: 'qué', pos: 'question', syl: '*qué*', ipa: '/ˈke/',
    en: ['what?'], de: ['was?'],
    note: {
      en: 'Asks for a thing: ¿Qué es? The u after q is silent.',
      de: 'Fragt nach einer Sache: ¿Qué es? Das u nach q ist stumm.',
    },
  },
  {
    id: 'verdad', level: 3, es: '¿verdad?', pos: 'expression', syl: 'ver-*dad*', ipa: '/beɾˈdad/',
    en: ['right?', 'isn\'t it?'], de: ['nicht wahr?', 'oder?'],
    note: {
      en: 'Added to the end of a statement to ask for agreement. Verdad means "truth".',
      de: 'Hängt man an eine Aussage, um Zustimmung zu erfragen. Verdad heißt „Wahrheit“.',
    },
  },
  {
    id: 'noche', level: 3, es: 'noche', article: 'la', pos: 'noun', syl: '*no*-che', ipa: '/ˈnotʃe/',
    en: ['night', 'evening'], de: ['Nacht', 'Abend'],
    forms: ['noches'],
    note: {
      en: 'The time after dark. Esta noche means "tonight".',
      de: 'Die Zeit nach Einbruch der Dunkelheit. Esta noche heißt „heute Abend“.',
    },
  },
  {
    id: 'dia', level: 3, es: 'día', article: 'el', pos: 'noun', syl: '*dí*-a', ipa: '/ˈdia/',
    en: ['day'], de: ['Tag'],
    forms: ['días'],
    note: {
      en: 'Masculine although it ends in -a: el día.',
      de: 'Männlich, obwohl es auf -a endet: el día.',
    },
  },
  {
    id: 'o', level: 3, es: 'o', pos: 'conjunction', syl: '*o*', ipa: '/o/',
    en: ['or'], de: ['oder'],
    note: {
      en: 'Offers a choice: ¿salsa o bachata?',
      de: 'Stellt zur Wahl: ¿salsa o bachata?',
    },
  },
];
