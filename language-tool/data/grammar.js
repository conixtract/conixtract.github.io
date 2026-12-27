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

  // ── Level 4 ──────────────────────────────────────────────────────────────
  {
    id: 'numbers', level: 4, words: ['uno', 'dos', 'tres', 'diez', 'numero'],
    title: { en: 'Numbers 1 to 12', de: 'Zahlen 1 bis 12' },
    summary: { en: 'counting, and why uno changes', de: 'zählen, und warum sich uno verändert' },
    blocks: [
      { table: {
        head: ['1–4', '5–8', '9–12'],
        rows: [
          ['uno', 'cinco', 'nueve'],
          ['dos', 'seis', 'diez'],
          ['tres', 'siete', 'once'],
          ['cuatro', 'ocho', 'doce'],
        ],
      } },
      { p: {
        en: 'Only uno changes. Before a masculine noun it becomes un, before a feminine one una. That is the same word as "a": un amigo is "a friend" and "one friend". All other numbers stay as they are.',
        de: 'Nur uno verändert sich. Vor einem männlichen Nomen wird es zu un, vor einem weiblichen zu una. Das ist dasselbe Wort wie „ein“: un amigo heißt „ein Freund“ und „genau ein Freund“. Alle anderen Zahlen bleiben gleich.',
      } },
      { p: {
        en: 'In a dance class the music is counted in eights, often in two halves: uno, dos, tres … cinco, seis, siete. The four and the eight are a pause and are often left out.',
        de: 'Im Tanzkurs wird die Musik in Achtern gezählt, oft in zwei Hälften: uno, dos, tres … cinco, seis, siete. Die Vier und die Acht sind Pausen und werden oft weggelassen.',
      } },
      { examples: [
        { es: 'Uno, dos, tres.', en: 'One, two, three.', de: 'Eins, zwei, drei.' },
        { es: 'Un amigo y una amiga.', en: 'One friend (a man) and one friend (a woman).', de: 'Ein Freund und eine Freundin.' },
        { es: 'Dos canciones.', en: 'Two songs.', de: 'Zwei Lieder.' },
      ] },
    ],
  },
  {
    id: 'time', level: 4, words: ['que-hora-es', 'son-las', 'a-que-hora', 'a-las', 'y-media', 'hora'],
    title: { en: 'Telling the time', de: 'Die Uhrzeit' },
    summary: { en: 'son las ocho, a las ocho, y media', de: 'son las ocho, a las ocho, y media' },
    blocks: [
      { p: {
        en: 'The time is said with ser and the feminine article, because the word behind it is la hora, the hour. One o\'clock is a single hour, so it takes es la. Everything from two on is plural and takes son las.',
        de: 'Die Uhrzeit bildet man mit ser und dem weiblichen Artikel, weil das Wort dahinter la hora ist, die Stunde. Ein Uhr ist eine einzelne Stunde, also es la. Alles ab zwei steht in der Mehrzahl, also son las.',
      } },
      { table: {
        head: [{ en: 'Spanish', de: 'Spanisch' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['Es la una.', { en: 'It is one o\'clock.', de: 'Es ist ein Uhr.' }],
          ['Son las ocho.', { en: 'It is eight o\'clock.', de: 'Es ist acht Uhr.' }],
          ['Son las ocho y media.', { en: 'It is half past eight.', de: 'Es ist halb neun.' }],
          ['a las ocho', { en: 'at eight', de: 'um acht' }],
          ['a la una', { en: 'at one', de: 'um eins' }],
          ['a las diez de la noche', { en: 'at ten at night', de: 'um zehn Uhr abends' }],
        ],
      } },
      { p: {
        en: 'Careful with half hours if you think in German: y media adds half an hour to the hour you say. Las ocho y media is 8:30, which German calls "halb neun".',
        de: 'Vorsicht bei halben Stunden: y media fügt der genannten Stunde eine halbe hinzu. Las ocho y media ist 8:30, also „halb neun“.',
      } },
      { p: {
        en: 'To say when something happens, a comes first: a las ocho. The question works the same way: ¿a qué hora?',
        de: 'Um zu sagen, wann etwas stattfindet, steht a davor: a las ocho. Die Frage funktioniert genauso: ¿a qué hora?',
      } },
      { examples: [
        { es: '¿Qué hora es?', en: 'What time is it?', de: 'Wie spät ist es?' },
        { es: 'Son las siete y media.', en: 'It is half past seven.', de: 'Es ist halb acht.' },
        { es: '¿A qué hora empieza la clase?', en: 'What time does the class start?', de: 'Um wie viel Uhr beginnt der Kurs?' },
        { es: 'La clase empieza a las ocho.', en: 'The class starts at eight.', de: 'Der Kurs beginnt um acht.' },
      ] },
    ],
  },
  {
    id: 'days', level: 4, words: ['lunes', 'sabado', 'domingo', 'semana', 'manana'],
    title: { en: 'Days of the week', de: 'Wochentage' },
    summary: { en: 'el lunes, los lunes, and no word for "on"', de: 'el lunes, los lunes, und kein Wort für „am“' },
    blocks: [
      { table: {
        head: [{ en: 'day', de: 'Tag' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['lunes', { en: 'Monday', de: 'Montag' }],
          ['martes', { en: 'Tuesday', de: 'Dienstag' }],
          ['miércoles', { en: 'Wednesday', de: 'Mittwoch' }],
          ['jueves', { en: 'Thursday', de: 'Donnerstag' }],
          ['viernes', { en: 'Friday', de: 'Freitag' }],
          ['sábado', { en: 'Saturday', de: 'Samstag' }],
          ['domingo', { en: 'Sunday', de: 'Sonntag' }],
        ],
      } },
      { p: {
        en: 'Days are written with a small letter and are all masculine. There is no word for "on": the article does that job. El lunes is "on Monday", los lunes is "on Mondays", every week.',
        de: 'Tage schreibt man klein, und alle sind männlich. Ein Wort für „am“ gibt es nicht: Das übernimmt der Artikel. El lunes heißt „am Montag“, los lunes „montags“, jede Woche.',
      } },
      { p: {
        en: 'The five days that end in s do not change in the plural: el lunes, los lunes. Sábado and domingo add an s: los sábados. After hoy es and mañana es the day comes without an article.',
        de: 'Die fünf Tage auf s bleiben in der Mehrzahl gleich: el lunes, los lunes. Sábado und domingo bekommen ein s: los sábados. Nach hoy es und mañana es steht der Tag ohne Artikel.',
      } },
      { examples: [
        { es: 'Hoy es viernes.', en: 'Today is Friday.', de: 'Heute ist Freitag.' },
        { es: 'La fiesta es el sábado.', en: 'The party is on Saturday.', de: 'Die Party ist am Samstag.' },
        { es: 'Los domingos no bailo.', en: 'On Sundays I don\'t dance.', de: 'Sonntags tanze ich nicht.' },
      ] },
    ],
  },
  {
    id: 'r-sounds', level: 4, words: ['tres', 'cuatro', 'hora', 'martes', 'regular'],
    title: { en: 'The two r sounds', de: 'Die zwei r-Laute' },
    summary: { en: 'a quick tap, and a roll', de: 'ein kurzer Schlag, und ein gerolltes r' },
    blocks: [
      { p: {
        en: 'Spanish has two r sounds, and neither is the English or the German one. Both are made with the tip of the tongue behind the upper teeth.',
        de: 'Das Spanische hat zwei r-Laute, und keiner ist das deutsche r im Rachen. Beide entstehen mit der Zungenspitze hinter den oberen Zähnen.',
      } },
      { table: {
        head: [{ en: 'sound', de: 'Laut' }, { en: 'where', de: 'wo' }, { en: 'examples', de: 'Beispiele' }],
        rows: [
          [{ en: 'one quick tap', de: 'ein kurzer Schlag' }, { en: 'a single r inside or at the end of a word', de: 'einfaches r im Wort oder am Wortende' }, 'hora, tres, martes, hablar'],
          [{ en: 'a roll of several taps', de: 'gerollt, mehrere Schläge' }, { en: 'rr, and a single r at the start of a word', de: 'rr, und einfaches r am Wortanfang' }, 'regular, repetir'],
        ],
      } },
      { p: {
        en: 'The tap is the sound in the middle of American English "water" or "ladder". If you can say those quickly, you can say hora. The roll takes practice and is not urgent: people understand you with a tap. Just never use the r from the throat.',
        de: 'Der kurze Schlag ist der Laut in der Mitte von amerikanisch „water“ oder „ladder“. Das gerollte r braucht Übung und eilt nicht: Man versteht dich auch mit dem kurzen Schlag. Nur das r im Rachen solltest du vermeiden.',
      } },
      { examples: [
        { es: 'Tres, cuatro.', en: 'Three, four.', de: 'Drei, vier.' },
        { es: '¿Qué hora es?', en: 'What time is it?', de: 'Wie spät ist es?' },
        { es: '¿Puedes repetir?', en: 'Can you repeat that?', de: 'Kannst du das wiederholen?' },
      ] },
    ],
  },

  // ── Level 5 ──────────────────────────────────────────────────────────────
  {
    id: 'possessives', level: 5, words: ['mi', 'tu-your', 'su'],
    title: { en: 'My, your, his, her', de: 'Mein, dein, sein, ihr' },
    summary: { en: 'mi, tu, su, and mis, tus, sus', de: 'mi, tu, su, und mis, tus, sus' },
    blocks: [
      { p: {
        en: 'These words stand before the noun, without an article. They do not change for masculine and feminine. They only get an s when the noun is plural.',
        de: 'Diese Wörter stehen vor dem Nomen, ohne Artikel. Sie ändern sich nicht nach männlich und weiblich. Sie bekommen nur ein s, wenn das Nomen in der Mehrzahl steht.',
      } },
      { table: {
        head: [{ en: 'one', de: 'eines' }, { en: 'several', de: 'mehrere' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['mi hermano', 'mis hermanos', { en: 'my', de: 'mein' }],
          ['tu hermano', 'tus hermanos', { en: 'your', de: 'dein' }],
          ['su hermano', 'sus hermanos', { en: 'his, her, their', de: 'sein, ihr' }],
        ],
      } },
      { p: {
        en: 'Su covers his, her and their at once. The s of sus says that the thing owned is plural, not the owner: sus amigos can be "his friends", "her friends" or "their friends".',
        de: 'Su deckt sein und ihr zugleich ab. Das s von sus sagt, dass das Besessene in der Mehrzahl steht, nicht der Besitzer: sus amigos kann „seine Freunde“ oder „ihre Freunde“ heißen.',
      } },
      { p: {
        en: 'Tu without an accent is "your". Tú with an accent is "you". They sound the same.',
        de: 'Tu ohne Akzent heißt „dein“. Tú mit Akzent heißt „du“. Beide klingen gleich.',
      } },
      { examples: [
        { es: 'Esta es mi hermana.', en: 'This is my sister.', de: 'Das ist meine Schwester.' },
        { es: '¿Cómo se llama tu hermano?', en: 'What is your brother\'s name?', de: 'Wie heißt dein Bruder?' },
        { es: 'Sus padres son de Cuba.', en: 'His parents are from Cuba. / Her parents are from Cuba.', de: 'Seine Eltern sind aus Kuba. / Ihre Eltern sind aus Kuba.' },
      ] },
    ],
  },
  {
    id: 'adjectives', level: 5, words: ['simpatico', 'alto', 'joven', 'nuevo', 'divertido'],
    title: { en: 'Describing people', de: 'Personen beschreiben' },
    summary: { en: 'alto, alta, altos, altas', de: 'alto, alta, altos, altas' },
    blocks: [
      { p: {
        en: 'A describing word follows the person or thing it describes, in gender and in number. Words on -o have four forms.',
        de: 'Ein beschreibendes Wort richtet sich nach der Person oder Sache, in Geschlecht und Zahl. Wörter auf -o haben vier Formen.',
      } },
      { table: {
        head: ['', { en: 'one', de: 'eine Person' }, { en: 'several', de: 'mehrere' }],
        rows: [
          [{ en: 'masculine', de: 'männlich' }, 'alto', 'altos'],
          [{ en: 'feminine', de: 'weiblich' }, 'alta', 'altas'],
        ],
      } },
      { p: {
        en: 'Words that end in e or in a consonant have one form for both genders: joven, genial, libre. In the plural they add s after a vowel and es after a consonant: jóvenes.',
        de: 'Wörter auf e oder auf Konsonant haben eine Form für beide Geschlechter: joven, genial, libre. In der Mehrzahl bekommen sie s nach Vokal und es nach Konsonant: jóvenes.',
      } },
      { p: {
        en: 'The describing word usually comes after the noun: un amigo nuevo. A mixed group takes the masculine plural: mis hermanos son altos.',
        de: 'Das beschreibende Wort steht meist hinter dem Nomen: un amigo nuevo. Eine gemischte Gruppe bekommt die männliche Mehrzahl: mis hermanos son altos.',
      } },
      { examples: [
        { es: 'Mi padre es muy alto.', en: 'My father is very tall.', de: 'Mein Vater ist sehr groß.' },
        { es: 'Mi hermana es muy simpática.', en: 'My sister is very nice.', de: 'Meine Schwester ist sehr nett.' },
        { es: 'Mis amigos son divertidos.', en: 'My friends are fun.', de: 'Meine Freunde sind lustig.' },
        { es: 'Ana tiene un amigo nuevo.', en: 'Ana has a new friend.', de: 'Ana hat einen neuen Freund.' },
      ] },
    ],
  },
  {
    id: 'tener', level: 5, words: ['tener'],
    title: { en: 'The verb tener', de: 'Das Verb tener' },
    summary: { en: 'to have: tengo, tienes, tiene', de: 'haben: tengo, tienes, tiene' },
    blocks: [
      { p: {
        en: 'Tener means to have or to own. It is irregular in two ways: the yo form gets a g, and the e of the stem becomes ie wherever it is stressed.',
        de: 'Tener heißt haben oder besitzen. Es ist auf zwei Arten unregelmäßig: Die yo-Form bekommt ein g, und das e im Stamm wird zu ie, wo es betont ist.',
      } },
      { table: {
        head: [{ en: 'person', de: 'Person' }, { en: 'form', de: 'Form' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['yo', 'tengo', { en: 'I have', de: 'ich habe' }],
          ['tú', 'tienes', { en: 'you have', de: 'du hast' }],
          ['él, ella', 'tiene', { en: 'he, she has', de: 'er, sie hat' }],
          ['nosotros', 'tenemos', { en: 'we have', de: 'wir haben' }],
          ['ellos, ellas', 'tienen', { en: 'they have', de: 'sie haben' }],
          ['ustedes', 'tienen', { en: 'you have (several people)', de: 'ihr habt' }],
        ],
      } },
      { p: {
        en: 'In a no sentence there is nothing like German "kein": no tengo hermanos is "I have no brothers or sisters". Later you will meet tener in phrases where English uses "to be", such as being hungry.',
        de: 'Im verneinten Satz gibt es kein Wort wie „kein“: no tengo hermanos heißt „ich habe keine Geschwister“. Später begegnet dir tener in Wendungen wie „Hunger haben“.',
      } },
      { examples: [
        { es: 'Tengo dos hermanos.', en: 'I have two brothers.', de: 'Ich habe zwei Brüder.' },
        { es: '¿Tienes hermanos?', en: 'Do you have brothers and sisters?', de: 'Hast du Geschwister?' },
        { es: 'No tengo novia.', en: 'I don\'t have a girlfriend.', de: 'Ich habe keine Freundin.' },
      ] },
    ],
  },

  // ── Level 6 ──────────────────────────────────────────────────────────────
  {
    id: 'ar-verbs', level: 6, words: ['trabajar', 'hablar', 'bailar', 'estudiar'],
    title: { en: 'Verbs on -ar', de: 'Verben auf -ar' },
    summary: { en: 'the present of the largest verb group', de: 'die Gegenwart der größten Verbgruppe' },
    blocks: [
      { p: {
        en: 'The basic form of every Spanish verb ends in -ar, -er or -ir. Most end in -ar, and nearly all of those are regular. Take off -ar and add the ending for the person.',
        de: 'Die Grundform jedes spanischen Verbs endet auf -ar, -er oder -ir. Die meisten enden auf -ar, und fast alle davon sind regelmäßig. Man nimmt -ar weg und hängt die Endung für die Person an.',
      } },
      { table: {
        head: [{ en: 'person', de: 'Person' }, { en: 'ending', de: 'Endung' }, 'trabajar', { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['yo', '-o', 'trabajo', { en: 'I work', de: 'ich arbeite' }],
          ['tú', '-as', 'trabajas', { en: 'you work', de: 'du arbeitest' }],
          ['él, ella', '-a', 'trabaja', { en: 'he, she works', de: 'er, sie arbeitet' }],
          ['nosotros', '-amos', 'trabajamos', { en: 'we work', de: 'wir arbeiten' }],
          ['ellos, ellas', '-an', 'trabajan', { en: 'they work', de: 'sie arbeiten' }],
          ['ustedes', '-an', 'trabajan', { en: 'you work (several people)', de: 'ihr arbeitet' }],
        ],
      } },
      { p: {
        en: 'You have used these endings since level 2: hablo, hablas, bailo, bailas, bailamos. The same pattern now works for every regular -ar verb you meet.',
        de: 'Diese Endungen benutzt du seit Level 2: hablo, hablas, bailo, bailas, bailamos. Dasselbe Muster gilt für jedes regelmäßige Verb auf -ar.',
      } },
      { p: {
        en: 'One Spanish present covers two English forms: trabajo is "I work" and "I am working".',
        de: 'Die spanische Gegenwart deckt zwei englische Formen ab: trabajo ist „I work“ und „I am working“.',
      } },
      { examples: [
        { es: 'Trabajo en una oficina.', en: 'I work in an office.', de: 'Ich arbeite in einem Büro.' },
        { es: '¿Trabajas o estudias?', en: 'Do you work or study?', de: 'Arbeitest du oder studierst du?' },
        { es: 'Mis amigos hablan español.', en: 'My friends speak Spanish.', de: 'Meine Freunde sprechen Spanisch.' },
        { es: 'Los domingos descansamos en casa.', en: 'On Sundays we rest at home.', de: 'Sonntags ruhen wir uns zu Hause aus.' },
      ] },
    ],
  },
  {
    id: 'how-long', level: 6, words: ['desde-hace', 'cuanto-tiempo', 'ano', 'mes'],
    title: { en: 'How long: desde hace', de: 'Wie lange: desde hace' },
    summary: { en: 'something that started in the past and still goes on', de: 'etwas, das früher begann und noch andauert' },
    blocks: [
      { p: {
        en: 'For something that started in the past and is still going on, Spanish uses the present with desde hace and the length of time. English needs a different tense here: "I have been dancing for two years". German works like Spanish: "ich tanze seit zwei Jahren".',
        de: 'Für etwas, das in der Vergangenheit begann und noch andauert, nimmt das Spanische die Gegenwart mit desde hace und der Dauer. Das entspricht dem deutschen „ich tanze seit zwei Jahren“. Das Englische braucht hier eine andere Zeit.',
      } },
      { table: {
        head: [{ en: 'Spanish', de: 'Spanisch' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['desde hace un mes', { en: 'for a month', de: 'seit einem Monat' }],
          ['desde hace dos años', { en: 'for two years', de: 'seit zwei Jahren' }],
          ['¿desde hace cuánto tiempo?', { en: 'for how long?', de: 'seit wann?' }],
        ],
      } },
      { p: {
        en: 'This is one of the first questions people ask at a social, so it is worth having your own answer ready.',
        de: 'Das ist eine der ersten Fragen auf einer Tanzparty, es lohnt sich also, die eigene Antwort parat zu haben.',
      } },
      { examples: [
        { es: '¿Desde hace cuánto tiempo bailas?', en: 'How long have you been dancing?', de: 'Seit wann tanzt du?' },
        { es: 'Bailo salsa desde hace dos años.', en: 'I have been dancing salsa for two years.', de: 'Ich tanze seit zwei Jahren Salsa.' },
        { es: 'Estudio español desde hace un mes.', en: 'I have been studying Spanish for a month.', de: 'Ich lerne seit einem Monat Spanisch.' },
      ] },
    ],
  },
  {
    id: 'why-because', level: 6, words: ['por-que', 'porque', 'para'],
    title: { en: 'Why, because, in order to', de: 'Warum, weil, um zu' },
    summary: { en: '¿por qué?, porque, para', de: '¿por qué?, porque, para' },
    blocks: [
      { table: {
        head: [{ en: 'Spanish', de: 'Spanisch' }, { en: 'meaning', de: 'Bedeutung' }, { en: 'note', de: 'Hinweis' }],
        rows: [
          ['¿por qué?', { en: 'why?', de: 'warum?' }, { en: 'two words, accent, stress on qué', de: 'zwei Wörter, Akzent, Betonung auf qué' }],
          ['porque', { en: 'because', de: 'weil' }, { en: 'one word, no accent, stress on por', de: 'ein Wort, kein Akzent, Betonung auf por' }],
          ['para', { en: 'in order to', de: 'um zu' }, { en: 'followed by the basic form of a verb', de: 'danach die Grundform eines Verbs' }],
        ],
      } },
      { p: {
        en: 'After porque comes a full sentence in the normal word order. German moves the verb to the end after "weil"; Spanish does not.',
        de: 'Nach porque folgt ein ganzer Satz in normaler Wortstellung. Anders als nach „weil“ wandert das Verb nicht ans Ende.',
      } },
      { p: {
        en: 'Para names a goal. With a verb it needs no extra word for "to": para hablar is "in order to speak".',
        de: 'Para nennt ein Ziel. Mit einem Verb braucht es kein weiteres Wort für „zu“: para hablar heißt „um zu sprechen“.',
      } },
      { examples: [
        { es: '¿Por qué estudias español?', en: 'Why are you studying Spanish?', de: 'Warum lernst du Spanisch?' },
        { es: 'Porque mis amigos hablan español.', en: 'Because my friends speak Spanish.', de: 'Weil meine Freunde Spanisch sprechen.' },
        { es: 'Estudio español para hablar con mis amigos.', en: 'I am studying Spanish to talk to my friends.', de: 'Ich lerne Spanisch, um mit meinen Freunden zu sprechen.' },
      ] },
    ],
  },

  // ── Level 7 ──────────────────────────────────────────────────────────────
  {
    id: 'er-ir-verbs', level: 7, words: ['comer', 'vivir', 'aprender', 'escribir', 'hacer', 'ver'],
    title: { en: 'Verbs on -er and -ir', de: 'Verben auf -er und -ir' },
    summary: { en: 'the other two verb groups', de: 'die beiden anderen Verbgruppen' },
    blocks: [
      { p: {
        en: 'The two smaller groups share almost all their endings. Where -ar verbs have an a, these have an e. They differ from each other only in the nosotros form.',
        de: 'Die beiden kleineren Gruppen teilen fast alle Endungen. Wo Verben auf -ar ein a haben, steht hier ein e. Untereinander unterscheiden sie sich nur in der nosotros-Form.',
      } },
      { table: {
        head: [{ en: 'person', de: 'Person' }, 'comer', 'vivir', { en: 'compare: trabajar', de: 'zum Vergleich: trabajar' }],
        rows: [
          ['yo', 'como', 'vivo', 'trabajo'],
          ['tú', 'comes', 'vives', 'trabajas'],
          ['él, ella', 'come', 'vive', 'trabaja'],
          ['nosotros', 'comemos', 'vivimos', 'trabajamos'],
          ['ellos, ellas, ustedes', 'comen', 'viven', 'trabajan'],
        ],
      } },
      { p: {
        en: 'Two very common verbs are irregular only in the yo form: hacer gives hago, and ver gives veo. Their other forms follow the table: haces, hace; ves, ve.',
        de: 'Zwei sehr häufige Verben sind nur in der yo-Form unregelmäßig: hacer ergibt hago, ver ergibt veo. Die übrigen Formen folgen der Tabelle: haces, hace; ves, ve.',
      } },
      { examples: [
        { es: 'Como en casa.', en: 'I eat at home.', de: 'Ich esse zu Hause.' },
        { es: '¿Dónde vives?', en: 'Where do you live?', de: 'Wo wohnst du?' },
        { es: 'Vivimos en Alemania.', en: 'We live in Germany.', de: 'Wir wohnen in Deutschland.' },
        { es: '¿Qué haces hoy?', en: 'What are you doing today?', de: 'Was machst du heute?' },
      ] },
    ],
  },
  {
    id: 'stem-changes', level: 7, words: ['dormir', 'empezar', 'tener'],
    title: { en: 'Verbs that change their vowel', de: 'Verben, die ihren Vokal ändern' },
    summary: { en: 'empieza, tienes, duermo', de: 'empieza, tienes, duermo' },
    blocks: [
      { p: {
        en: 'In some verbs the vowel of the stem changes when the stress falls on it: e becomes ie, and o becomes ue. The endings stay regular. In the nosotros form the stress is on the ending, so the vowel stays as it is.',
        de: 'Bei manchen Verben ändert sich der Vokal im Stamm, wenn die Betonung auf ihn fällt: e wird zu ie, o wird zu ue. Die Endungen bleiben regelmäßig. In der nosotros-Form liegt die Betonung auf der Endung, der Vokal bleibt also.',
      } },
      { table: {
        head: [{ en: 'person', de: 'Person' }, 'empezar (e → ie)', 'dormir (o → ue)'],
        rows: [
          ['yo', 'empiezo', 'duermo'],
          ['tú', 'empiezas', 'duermes'],
          ['él, ella', 'empieza', 'duerme'],
          ['nosotros', 'empezamos', 'dormimos'],
          ['ellos, ellas, ustedes', 'empiezan', 'duermen'],
        ],
      } },
      { p: {
        en: 'Tener follows the same idea: tienes, tiene, tienen, but tenemos. Which verbs change has to be learned with each verb. The dictionary shows the forms.',
        de: 'Tener folgt derselben Idee: tienes, tiene, tienen, aber tenemos. Welche Verben sich ändern, lernt man mit dem jeweiligen Verb. Das Wörterbuch zeigt die Formen.',
      } },
      { examples: [
        { es: 'La clase empieza a las ocho.', en: 'The class starts at eight.', de: 'Der Kurs beginnt um acht.' },
        { es: 'Duermo ocho horas.', en: 'I sleep eight hours.', de: 'Ich schlafe acht Stunden.' },
        { es: '¿Tienes clase hoy?', en: 'Do you have class today?', de: 'Hast du heute Kurs?' },
      ] },
    ],
  },
  {
    id: 'how-often', level: 7, words: ['vez', 'a-la-semana', 'todos-los-dias', 'por-la-manana', 'siempre', 'a-veces', 'nunca', 'normalmente'],
    title: { en: 'When and how often', de: 'Wann und wie oft' },
    summary: { en: 'por la mañana, dos veces a la semana, siempre', de: 'por la mañana, dos veces a la semana, siempre' },
    blocks: [
      { table: {
        head: [{ en: 'Spanish', de: 'Spanisch' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['por la mañana', { en: 'in the morning', de: 'morgens' }],
          ['por la tarde', { en: 'in the afternoon', de: 'nachmittags' }],
          ['por la noche', { en: 'in the evening, at night', de: 'abends, nachts' }],
          ['siempre', { en: 'always', de: 'immer' }],
          ['normalmente', { en: 'usually', de: 'normalerweise' }],
          ['a veces', { en: 'sometimes', de: 'manchmal' }],
          ['nunca', { en: 'never', de: 'nie' }],
          ['todos los días', { en: 'every day', de: 'jeden Tag' }],
          ['una vez a la semana', { en: 'once a week', de: 'einmal pro Woche' }],
          ['dos veces a la semana', { en: 'twice a week', de: 'zweimal pro Woche' }],
        ],
      } },
      { p: {
        en: 'Por la mañana stands for the part of the day in general. With a time on the clock it is de la mañana: a las ocho de la mañana, at eight in the morning.',
        de: 'Por la mañana steht für den Tagesabschnitt allgemein. Mit einer Uhrzeit heißt es de la mañana: a las ocho de la mañana, um acht Uhr morgens.',
      } },
      { p: {
        en: 'These words can open the sentence or close it. Siempre and nunca usually stand right before the verb.',
        de: 'Diese Angaben können am Satzanfang oder am Satzende stehen. Siempre und nunca stehen meist direkt vor dem Verb.',
      } },
      { examples: [
        { es: 'Por la mañana trabajo.', en: 'In the morning I work.', de: 'Morgens arbeite ich.' },
        { es: 'Bailo dos veces a la semana.', en: 'I dance twice a week.', de: 'Ich tanze zweimal pro Woche.' },
        { es: 'Normalmente ceno a las ocho.', en: 'I usually have dinner at eight.', de: 'Normalerweise esse ich um acht zu Abend.' },
        { es: 'Los lunes siempre tengo sueño.', en: 'On Mondays I am always sleepy.', de: 'Montags bin ich immer müde.' },
      ] },
    ],
  },
];
