/* GRAMMAR AND SOUNDS, as a lookup.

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
  // ── Level 1 ──────────────────────────────────────────────────────────────
  {
    id: 'vowels', level: 1, words: ['hola', 'si', 'muy'],
    title: { en: 'The five vowels', de: 'Die fünf Vokale' },
    summary: { en: 'a, e, i, o, u always sound the same', de: 'a, e, i, o, u klingen immer gleich' },
    blocks: [
      { p: {
        en: 'Spanish has five vowel sounds, and each letter always stands for the same one. They are short and clear, and never slide into another sound as English vowels do. A German speaker can use the short German vowels.',
        de: 'Das Spanische hat fünf Vokale, und jeder Buchstabe steht immer für denselben Laut. Sie sind kurz und klar. Die deutschen Vokale passen gut, nur werden sie nie lang gezogen.',
      } },
      { table: {
        head: [{ en: 'letter', de: 'Buchstabe' }, { en: 'sounds like', de: 'klingt wie' }, { en: 'example', de: 'Beispiel' }],
        rows: [
          ['a', { en: 'a in "father", but short', de: 'a in „Mann“' }, 'gracias'],
          ['e', { en: 'e in "bed"', de: 'e in „Bett“' }, 'bien'],
          ['i', { en: 'ee in "see", but short', de: 'i in „Idee“' }, 'sí'],
          ['o', { en: 'o in "not" (British)', de: 'o in „Sonne“' }, 'hola'],
          ['u', { en: 'oo in "food", but short', de: 'u in „du“, aber kurz' }, 'tú'],
        ],
      } },
      { p: {
        en: 'Every vowel is spoken, also at the end of a word: tarde has two syllables.',
        de: 'Jeder Vokal wird gesprochen, auch am Wortende: tarde hat zwei Silben.',
      } },
    ],
  },
  {
    id: 'letters', level: 1, words: ['hola', 'me-llamo', 'hasta-manana', 'gracias', 'encantado', 'por-favor'],
    title: { en: 'Letters that surprise', de: 'Buchstaben, die überraschen' },
    summary: { en: 'h, ll, ñ, c, z, v, j, r', de: 'h, ll, ñ, c, z, v, j, r' },
    blocks: [
      { p: {
        en: 'Spanish is written almost exactly as it is spoken. A few letters differ from English and German.',
        de: 'Spanisch wird fast genau so geschrieben, wie man es spricht. Ein paar Buchstaben weichen vom Deutschen ab.',
      } },
      { table: {
        head: [{ en: 'letter', de: 'Buchstabe' }, { en: 'sound', de: 'Laut' }, { en: 'example', de: 'Beispiel' }],
        rows: [
          ['h', { en: 'always silent', de: 'immer stumm' }, 'hola, hasta'],
          ['ll', { en: 'y in "yes"', de: 'j in „ja“' }, 'me llamo'],
          ['ñ', { en: 'ny in "canyon"', de: 'gn in „Champagner“' }, 'mañana'],
          ['c + e, i', { en: 's', de: 'scharfes s wie in „das“' }, 'gracias'],
          ['z', { en: 's', de: 'scharfes s wie in „das“' }, 'vez'],
          ['c + a, o, u', { en: 'k', de: 'k' }, 'encantado, cómo'],
          ['qu', { en: 'k, the u is silent', de: 'k, das u ist stumm' }, 'qué'],
          ['v', { en: 'same as b', de: 'wie b' }, 'favor'],
          ['j, g + e, i', { en: 'ch in Scottish "loch"', de: 'ch in „Bach“' }, 'genial'],
          ['r', { en: 'one tap of the tongue', de: 'ein kurzer Zungenschlag' }, 'claro'],
          ['rr', { en: 'rolled', de: 'gerollt' }, 'perro'],
        ],
      } },
      { p: {
        en: 'This is the pronunciation of Latin America. In most of Spain, c before e or i and z sound like the th in "think". Both are understood everywhere.',
        de: 'Das ist die Aussprache Lateinamerikas. In den meisten Teilen Spaniens klingen c vor e oder i und z wie das englische th in „think“. Beides wird überall verstanden.',
      } },
    ],
  },
  {
    id: 'stress', level: 1, words: ['adios', 'perdon', 'si', 'tu'],
    title: { en: 'Stress and accent marks', de: 'Betonung und Akzente' },
    summary: { en: 'which syllable is stressed', de: 'welche Silbe betont wird' },
    blocks: [
      { p: {
        en: 'Two rules tell you which syllable is stressed. The accent mark shows the exceptions, so you can always read a word correctly.',
        de: 'Zwei Regeln sagen, welche Silbe betont wird. Der Akzent zeigt die Ausnahmen, man kann ein Wort also immer richtig lesen.',
      } },
      { table: {
        head: [{ en: 'the word', de: 'das Wort' }, { en: 'stress on', de: 'Betonung auf' }, { en: 'examples', de: 'Beispiele' }],
        rows: [
          [{ en: 'ends in a vowel, n or s', de: 'endet auf Vokal, n oder s' }, { en: 'the second-to-last syllable', de: 'der vorletzten Silbe' }, 'hola, gracias, amigo'],
          [{ en: 'ends in another consonant', de: 'endet auf anderen Konsonanten' }, { en: 'the last syllable', de: 'der letzten Silbe' }, 'favor, bailar'],
          [{ en: 'has an accent mark', de: 'hat einen Akzent' }, { en: 'the marked syllable', de: 'der markierten Silbe' }, 'adiós, perdón'],
        ],
      } },
      { p: {
        en: 'The accent mark also tells apart short words that sound the same: sí (yes) and si (if), tú (you) and tu (your). Question words always carry one: qué, cómo.',
        de: 'Der Akzent unterscheidet auch kurze Wörter, die gleich klingen: sí (ja) und si (wenn), tú (du) und tu (dein). Fragewörter tragen immer einen: qué, cómo.',
      } },
    ],
  },
  {
    id: 'question-marks', level: 1, words: ['que-tal', 'y-tu', 'bailamos'],
    title: { en: 'Questions and exclamations', de: 'Fragen und Ausrufe' },
    summary: { en: '¿ … ? and ¡ … !', de: '¿ … ? und ¡ … !' },
    blocks: [
      { p: {
        en: 'In writing, a question starts with ¿ and ends with ?. An exclamation starts with ¡ and ends with !. The opening mark stands where the question begins, which can be in the middle of a sentence.',
        de: 'In der Schrift beginnt eine Frage mit ¿ und endet mit ?. Ein Ausruf beginnt mit ¡ und endet mit !. Das öffnende Zeichen steht dort, wo die Frage beginnt, auch mitten im Satz.',
      } },
      { examples: [
        { es: '¿Qué tal?', en: 'How\'s it going?', de: 'Wie geht\'s?' },
        { es: 'Bien, ¿y tú?', en: 'Fine, and you?', de: 'Gut, und du?' },
      ] },
      { p: {
        en: 'When you practise here, you can leave these marks out.',
        de: 'Beim Üben hier kannst du diese Zeichen weglassen.',
      } },
    ],
  },

  // ── Level 2 ──────────────────────────────────────────────────────────────
  {
    id: 'ser', level: 2, words: ['ser', 'soy-de', 'de-donde-eres'],
    title: { en: 'The verb ser', de: 'Das Verb ser' },
    summary: { en: 'to be: who you are and where you are from', de: 'sein: wer man ist und woher man kommt' },
    blocks: [
      { p: {
        en: 'Ser says who or what someone is and where someone is from. It is irregular, so its forms have to be learned by heart. The first three are enough for now.',
        de: 'Ser sagt, wer oder was jemand ist und woher jemand kommt. Es ist unregelmäßig, die Formen muss man also auswendig lernen. Die ersten drei reichen vorerst.',
      } },
      { table: {
        head: [{ en: 'person', de: 'Person' }, { en: 'form', de: 'Form' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['yo', 'soy', { en: 'I am', de: 'ich bin' }],
          ['tú', 'eres', { en: 'you are', de: 'du bist' }],
          ['él, ella', 'es', { en: 'he, she is', de: 'er, sie ist' }],
          ['nosotros', 'somos', { en: 'we are', de: 'wir sind' }],
          ['ellos, ellas', 'son', { en: 'they are', de: 'sie sind' }],
          ['ustedes', 'son', { en: 'you are (several people)', de: 'ihr seid' }],
        ],
      } },
      { p: {
        en: 'The pronoun is usually dropped, because the form already shows the person. Yo soy sounds like "I, for my part, am". When you talk to several people, Latin America uses ustedes with the same form as ellos. Spain has a form of its own for that, vosotros sois, which you only need to recognise.',
        de: 'Das Pronomen lässt man meist weg, weil die Form schon die Person zeigt. Yo soy klingt wie „ich für meinen Teil bin“. Spricht man mehrere Personen an, nimmt Lateinamerika ustedes mit derselben Form wie ellos. Spanien hat dafür eine eigene Form, vosotros sois, die man nur erkennen muss.',
      } },
      { examples: [
        { es: 'Soy de Alemania.', en: 'I am from Germany.', de: 'Ich bin aus Deutschland.' },
        { es: '¿De dónde eres?', en: 'Where are you from?', de: 'Woher kommst du?' },
        { es: 'Carlos es de Colombia.', en: 'Carlos is from Colombia.', de: 'Carlos ist aus Kolumbien.' },
      ] },
    ],
  },
  {
    id: 'negation', level: 2, words: ['no', 'no-entiendo'],
    title: { en: 'Saying no and not', de: 'Verneinung mit no' },
    summary: { en: 'no goes before the verb', de: 'no steht vor dem Verb' },
    blocks: [
      { p: {
        en: 'To make a sentence negative, put no directly before the verb. No helping verb like "do" is needed.',
        de: 'Um einen Satz zu verneinen, setzt man no direkt vor das Verb. Anders als im Deutschen steht die Verneinung also vorn.',
      } },
      { examples: [
        { es: 'Soy de aquí.', en: 'I am from here.', de: 'Ich bin von hier.' },
        { es: 'No soy de aquí.', en: 'I am not from here.', de: 'Ich bin nicht von hier.' },
        { es: 'No, no entiendo.', en: 'No, I don\'t understand.', de: 'Nein, ich verstehe nicht.' },
      ] },
    ],
  },
  {
    id: 'questions', level: 2, words: ['donde', 'quien', 'hablas-espanol', 'de-donde-eres'],
    title: { en: 'Asking questions', de: 'Fragen stellen' },
    summary: { en: 'by voice, and with question words', de: 'mit der Stimme und mit Fragewörtern' },
    blocks: [
      { p: {
        en: 'A yes-or-no question uses the same words as the statement. Only the voice goes up at the end. There is no "do".',
        de: 'Eine Ja-Nein-Frage hat dieselben Wörter wie die Aussage. Nur die Stimme geht am Ende nach oben.',
      } },
      { examples: [
        { es: 'Hablas español.', en: 'You speak Spanish.', de: 'Du sprichst Spanisch.' },
        { es: '¿Hablas español?', en: 'Do you speak Spanish?', de: 'Sprichst du Spanisch?' },
      ] },
      { p: {
        en: 'Other questions start with a question word. A small word like de comes before it and never goes to the end.',
        de: 'Andere Fragen beginnen mit einem Fragewort. Ein kleines Wort wie de steht davor.',
      } },
      { table: {
        head: [{ en: 'question word', de: 'Fragewort' }, { en: 'meaning', de: 'Bedeutung' }, { en: 'example', de: 'Beispiel' }],
        rows: [
          ['dónde', { en: 'where', de: 'wo' }, '¿De dónde eres?'],
          ['quién', { en: 'who', de: 'wer' }, '¿Quién es?'],
          ['cómo', { en: 'how', de: 'wie' }, '¿Cómo te llamas?'],
          ['qué', { en: 'what', de: 'was' }, '¿Qué significa?'],
        ],
      } },
    ],
  },
  {
    id: 'nationalities', level: 2, words: ['aleman', 'espanol', 'ingles'],
    title: { en: 'Nationalities and languages', de: 'Nationalitäten und Sprachen' },
    summary: { en: 'alemán, alemana', de: 'alemán, alemana' },
    blocks: [
      { p: {
        en: 'The same word names the nationality and the language. It is written with a small letter. For a woman, add -a. The accent mark is then no longer needed.',
        de: 'Dasselbe Wort bezeichnet die Nationalität und die Sprache. Man schreibt es klein. Bei einer Frau hängt man -a an. Der Akzent ist dann nicht mehr nötig.',
      } },
      { table: {
        head: [{ en: 'man', de: 'Mann' }, { en: 'woman', de: 'Frau' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['alemán', 'alemana', { en: 'German', de: 'deutsch' }],
          ['español', 'española', { en: 'Spanish', de: 'spanisch' }],
          ['inglés', 'inglesa', { en: 'English', de: 'englisch' }],
        ],
      } },
      { examples: [
        { es: 'Soy alemán.', en: 'I am German.', de: 'Ich bin Deutscher.' },
        { es: 'Hablo alemán y español.', en: 'I speak German and Spanish.', de: 'Ich spreche Deutsch und Spanisch.' },
      ] },
    ],
  },

  // ── Level 3 ──────────────────────────────────────────────────────────────
  {
    id: 'articles', level: 3, words: ['el', 'un', 'dia'],
    title: { en: 'Gender and articles', de: 'Geschlecht und Artikel' },
    summary: { en: 'el, la, un, una', de: 'el, la, un, una' },
    blocks: [
      { p: {
        en: 'Every Spanish noun is either masculine or feminine. There is no neuter gender for nouns. The article shows the gender.',
        de: 'Jedes spanische Nomen ist entweder männlich oder weiblich. Ein sächliches Geschlecht gibt es bei Nomen nicht. Der Artikel zeigt das Geschlecht.',
      } },
      { table: {
        head: [{ en: '', de: '' }, { en: 'masculine', de: 'männlich' }, { en: 'feminine', de: 'weiblich' }],
        rows: [
          [{ en: 'the', de: 'der/die/das' }, 'el amigo', 'la fiesta'],
          [{ en: 'a', de: 'ein/eine' }, 'un amigo', 'una fiesta'],
          [{ en: 'the, plural', de: 'die, Plural' }, 'los amigos', 'las fiestas'],
        ],
      } },
      { p: {
        en: 'Nouns ending in -o are usually masculine and nouns ending in -a usually feminine. Nouns in -ción are feminine. There are exceptions such as el día, so learn each noun together with its article. The gender often differs from German.',
        de: 'Nomen auf -o sind meist männlich, Nomen auf -a meist weiblich. Nomen auf -ción sind weiblich. Es gibt Ausnahmen wie el día, also lerne jedes Nomen gleich mit seinem Artikel. Das Geschlecht weicht oft vom Deutschen ab.',
      } },
    ],
  },
  {
    id: 'gustar', level: 3, words: ['me-gusta', 'te-gusta', 'me-encanta'],
    title: { en: 'Saying what you like', de: 'Sagen, was man mag' },
    summary: { en: 'me gusta, te gusta, me encanta', de: 'me gusta, te gusta, me encanta' },
    blocks: [
      { p: {
        en: 'Spanish turns the sentence around: not "I like the music" but "the music pleases me". That is why the phrase starts with me. German does the same with "mir gefällt".',
        de: 'Das Spanische dreht den Satz um: nicht „ich mag die Musik“, sondern „die Musik gefällt mir“. Deshalb beginnt die Wendung mit me. Das entspricht dem deutschen „mir gefällt“.',
      } },
      { table: {
        head: [{ en: 'phrase', de: 'Wendung' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['me gusta', { en: 'I like', de: 'ich mag, mir gefällt' }],
          ['te gusta', { en: 'you like', de: 'du magst, dir gefällt' }],
          ['no me gusta', { en: 'I don\'t like', de: 'ich mag nicht' }],
          ['me encanta', { en: 'I love', de: 'ich liebe, ich finde toll' }],
        ],
      } },
      { p: {
        en: 'After it comes a noun with its article, or a verb in its basic form.',
        de: 'Danach folgt ein Nomen mit Artikel oder ein Verb in der Grundform.',
      } },
      { examples: [
        { es: 'Me gusta la música.', en: 'I like the music.', de: 'Ich mag die Musik.' },
        { es: '¿Te gusta bailar?', en: 'Do you like dancing?', de: 'Tanzt du gern?' },
        { es: 'Me encanta esta canción.', en: 'I love this song.', de: 'Ich liebe dieses Lied.' },
      ] },
    ],
  },
  {
    id: 'estar', level: 3, words: ['estar', 'ser', 'como-estas', 'cansado'],
    title: { en: 'estar: how you are', de: 'estar: wie es einem geht' },
    summary: { en: 'the second verb for "to be"', de: 'das zweite Verb für „sein“' },
    blocks: [
      { p: {
        en: 'Spanish splits "to be" in two. Ser says what someone is. Estar says how someone is right now and where someone is.',
        de: 'Das Spanische teilt „sein“ auf zwei Verben auf. Ser sagt, was jemand ist. Estar sagt, wie es jemandem gerade geht und wo jemand ist.',
      } },
      { table: {
        head: [{ en: 'person', de: 'Person' }, 'ser', 'estar'],
        rows: [
          ['yo', 'soy', 'estoy'],
          ['tú', 'eres', 'estás'],
          ['él, ella', 'es', 'está'],
        ],
      } },
      { examples: [
        { es: 'Soy alemán.', en: 'I am German.', de: 'Ich bin Deutscher.' },
        { es: 'Estoy cansado.', en: 'I am tired.', de: 'Ich bin müde.' },
        { es: 'Ana está aquí.', en: 'Ana is here.', de: 'Ana ist hier.' },
      ] },
      { p: {
        en: 'A describing word after estar or ser matches the person: a man says estoy cansado, a woman estoy cansada.',
        de: 'Ein beschreibendes Wort nach estar oder ser richtet sich nach der Person: Ein Mann sagt estoy cansado, eine Frau estoy cansada.',
      } },
    ],
  },
];
