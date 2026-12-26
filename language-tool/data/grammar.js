/* PLACEHOLDER GRAMMAR.

   id        unique, used in URLs. Do not change it later.
   level     level that unlocks the topic
   title     { en, de }
   summary   { en, de }: one line for the list
   words     optional ids from words.js, linked in both directions
   blocks    the write-up, a list of:
               { p: { en, de } }                        paragraph
               { table: { head: [...], rows: [[...]] } } each cell is a Spanish
                 string, or { en, de } for a cell in the explanation language
               { examples: [{ es, en, de }] } */
export const grammar = [
  {
    id: 'articles', level: 1, words: ['el', 'un'],
    title: { en: 'Gender and articles', de: 'Geschlecht und Artikel' },
    summary: { en: 'el, la, un, una', de: 'el, la, un, una' },
    blocks: [
      { p: {
        en: 'Every Spanish noun is either masculine or feminine. There is no neuter gender for nouns. The article changes with the gender and with the number.',
        de: 'Jedes spanische Nomen ist entweder männlich oder weiblich. Ein sächliches Geschlecht gibt es bei Nomen nicht. Der Artikel richtet sich nach Geschlecht und Zahl.',
      } },
      { table: {
        head: [{ en: '', de: '' }, { en: 'masculine', de: 'männlich' }, { en: 'feminine', de: 'weiblich' }],
        rows: [
          [{ en: 'the, singular', de: 'der/die/das, Singular' }, 'el libro', 'la casa'],
          [{ en: 'the, plural', de: 'die, Plural' }, 'los libros', 'las casas'],
          [{ en: 'a', de: 'ein/eine' }, 'un libro', 'una casa'],
        ],
      } },
      { p: {
        en: 'Nouns ending in -o are usually masculine and nouns ending in -a usually feminine. There are exceptions, so learn each noun together with its article.',
        de: 'Nomen auf -o sind meist männlich, Nomen auf -a meist weiblich. Es gibt Ausnahmen, also lerne jedes Nomen gleich mit seinem Artikel.',
      } },
    ],
  },
  {
    id: 'ser', level: 1, words: ['ser', 'yo', 'tu'],
    title: { en: 'The verb ser', de: 'Das Verb ser' },
    summary: { en: 'to be: who or what something is', de: 'sein: wer oder was etwas ist' },
    blocks: [
      { p: {
        en: 'Ser says who or what someone is. It is irregular, so its forms have to be learned by heart.',
        de: 'Ser sagt, wer oder was jemand ist. Es ist unregelmäßig, die Formen muss man also auswendig lernen.',
      } },
      { table: {
        head: [{ en: 'person', de: 'Person' }, { en: 'form', de: 'Form' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['yo', 'soy', { en: 'I am', de: 'ich bin' }],
          ['tú', 'eres', { en: 'you are', de: 'du bist' }],
          ['él, ella', 'es', { en: 'he, she is', de: 'er, sie ist' }],
          ['nosotros', 'somos', { en: 'we are', de: 'wir sind' }],
          ['vosotros', 'sois', { en: 'you are (plural)', de: 'ihr seid' }],
          ['ellos, ellas', 'son', { en: 'they are', de: 'sie sind' }],
        ],
      } },
      { p: {
        en: 'The pronoun is usually dropped, because the form already shows the person.',
        de: 'Das Pronomen lässt man meist weg, weil die Form schon die Person zeigt.',
      } },
      { examples: [
        { es: 'Soy Ana.', en: 'I am Ana.', de: 'Ich bin Ana.' },
        { es: 'Es un libro.', en: 'It is a book.', de: 'Es ist ein Buch.' },
      ] },
    ],
  },
  {
    id: 'negation', level: 1, words: ['no'],
    title: { en: 'Saying no and not', de: 'Verneinung mit no' },
    summary: { en: 'no goes before the verb', de: 'no steht vor dem Verb' },
    blocks: [
      { p: {
        en: 'To make a sentence negative, put no directly before the verb. No helping verb like "do" is needed.',
        de: 'Um einen Satz zu verneinen, setzt man no direkt vor das Verb. Ein eigenes Wort für „kein“ braucht man hier nicht.',
      } },
      { examples: [
        { es: 'Es una casa.', en: 'It is a house.', de: 'Es ist ein Haus.' },
        { es: 'No es una casa.', en: 'It is not a house.', de: 'Es ist kein Haus.' },
      ] },
    ],
  },
  {
    id: 'adjectives', level: 2, words: ['grande', 'pequeno'],
    title: { en: 'Adjectives', de: 'Adjektive' },
    summary: { en: 'position and endings', de: 'Stellung und Endungen' },
    blocks: [
      { p: {
        en: 'Adjectives usually follow the noun and match its gender and number. Those ending in -o change to -a for feminine nouns. Those ending in -e stay the same.',
        de: 'Adjektive stehen meist hinter dem Nomen und passen sich in Geschlecht und Zahl an. Die auf -o wechseln bei weiblichen Nomen zu -a. Die auf -e bleiben gleich.',
      } },
      { table: {
        head: [{ en: '', de: '' }, { en: 'singular', de: 'Singular' }, { en: 'plural', de: 'Plural' }],
        rows: [
          [{ en: 'masculine', de: 'männlich' }, 'perro pequeño', 'perros pequeños'],
          [{ en: 'feminine', de: 'weiblich' }, 'casa pequeña', 'casas pequeñas'],
        ],
      } },
      { p: {
        en: 'After ser the adjective matches too, unlike in German.',
        de: 'Anders als im Deutschen passt sich das Adjektiv auch nach ser an.',
      } },
      { examples: [
        { es: 'Mi casa es pequeña.', en: 'My house is small.', de: 'Mein Haus ist klein.' },
      ] },
    ],
  },
  {
    id: 'ser-estar', level: 2, words: ['ser', 'estar'],
    title: { en: 'ser or estar', de: 'ser oder estar' },
    summary: { en: 'the two verbs for "to be"', de: 'die zwei Verben für „sein“' },
    blocks: [
      { p: {
        en: 'Spanish splits "to be" in two. Ser says what something is. Estar says where it is or what state it is in.',
        de: 'Das Spanische teilt „sein“ auf zwei Verben auf. Ser sagt, was etwas ist. Estar sagt, wo es ist oder in welchem Zustand.',
      } },
      { table: {
        head: [{ en: 'person', de: 'Person' }, 'ser', 'estar'],
        rows: [
          ['yo', 'soy', 'estoy'],
          ['tú', 'eres', 'estás'],
          ['él, ella', 'es', 'está'],
          ['nosotros', 'somos', 'estamos'],
          ['vosotros', 'sois', 'estáis'],
          ['ellos, ellas', 'son', 'están'],
        ],
      } },
      { examples: [
        { es: 'El perro es grande.', en: 'The dog is big.', de: 'Der Hund ist groß.' },
        { es: 'El perro está en casa.', en: 'The dog is at home.', de: 'Der Hund ist zu Hause.' },
      ] },
    ],
  },
  {
    id: 'er-verbs', level: 3, words: ['comer', 'beber'],
    title: { en: 'Regular verbs ending in -er', de: 'Regelmäßige Verben auf -er' },
    summary: { en: 'comer, beber in the present', de: 'comer, beber im Präsens' },
    blocks: [
      { p: {
        en: 'Take off -er and add the ending for the person.',
        de: 'Man streicht -er und hängt die Endung für die Person an.',
      } },
      { table: {
        head: [{ en: 'person', de: 'Person' }, 'comer', 'beber'],
        rows: [
          ['yo', 'como', 'bebo'],
          ['tú', 'comes', 'bebes'],
          ['él, ella', 'come', 'bebe'],
          ['nosotros', 'comemos', 'bebemos'],
          ['vosotros', 'coméis', 'bebéis'],
          ['ellos, ellas', 'comen', 'beben'],
        ],
      } },
      { examples: [
        { es: 'Bebo agua.', en: 'I drink water.', de: 'Ich trinke Wasser.' },
      ] },
    ],
  },
  {
    id: 'stem-change', level: 3, words: ['querer', 'tener'],
    title: { en: 'Verbs that change e to ie', de: 'Verben mit Wechsel von e zu ie' },
    summary: { en: 'querer in the present', de: 'querer im Präsens' },
    blocks: [
      { p: {
        en: 'In some verbs the e of the stem becomes ie when it is stressed. The forms for nosotros and vosotros keep the e. Tener follows the same pattern, except for yo tengo.',
        de: 'Bei manchen Verben wird das e im Stamm zu ie, wenn es betont ist. Die Formen für nosotros und vosotros behalten das e. Tener folgt demselben Muster, außer bei yo tengo.',
      } },
      { table: {
        head: [{ en: 'person', de: 'Person' }, 'querer', 'tener'],
        rows: [
          ['yo', 'quiero', 'tengo'],
          ['tú', 'quieres', 'tienes'],
          ['él, ella', 'quiere', 'tiene'],
          ['nosotros', 'queremos', 'tenemos'],
          ['vosotros', 'queréis', 'tenéis'],
          ['ellos, ellas', 'quieren', 'tienen'],
        ],
      } },
      { examples: [
        { es: 'Quiero un café, por favor.', en: 'I want a coffee, please.', de: 'Ich möchte einen Kaffee, bitte.' },
      ] },
    ],
  },
];
