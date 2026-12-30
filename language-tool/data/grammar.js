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
               { examples: [{ es, en, de }] }
   pos       optional word class, such as 'verb': every word of that class links to the
             topic, without being listed on the topic's page
   inPhrases optional, true: a phrase that contains one of the topic's words links to
             the topic as well */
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
    id: 'no-pronoun', level: 1, words: ['yo', 'tu', 'me-llamo', 'como-te-llamas', 'bailamos'], pos: 'verb',
    title: { en: 'Leaving out yo and tú', de: 'Yo und tú weglassen' },
    summary: { en: 'why many sentences have no word for "I" or "you"', de: 'warum viele Sätze kein Wort für „ich“ oder „du“ haben' },
    blocks: [
      { p: {
        en: 'In Spanish the ending of the verb says who is meant. Me llamo can only be "I", te llamas can only be "you". Adding yo or tú would say the same thing twice, so it is normally left out.',
        de: 'Im Spanischen sagt die Endung des Verbs, wer gemeint ist. Me llamo kann nur „ich“ sein, te llamas nur „du“. Yo oder tú hinzuzufügen würde dasselbe zweimal sagen, deshalb lässt man es normalerweise weg.',
      } },
      { table: {
        head: [{ en: 'ending', de: 'Endung' }, { en: 'who', de: 'wer' }, { en: 'example', de: 'Beispiel' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['-o', 'yo', 'hablo', { en: 'I speak', de: 'ich spreche' }],
          ['-as', 'tú', 'hablas', { en: 'you speak', de: 'du sprichst' }],
          ['-a', 'él, ella', 'habla', { en: 'he, she speaks', de: 'er, sie spricht' }],
          ['-amos', 'nosotros', 'hablamos', { en: 'we speak', de: 'wir sprechen' }],
          ['-an', 'ellos, ustedes', 'hablan', { en: 'they speak, you all speak', de: 'sie sprechen, ihr sprecht' }],
        ],
      } },
      { p: {
        en: 'English and German need the pronoun, because their verb forms are mostly alike: I speak, you speak, we speak. Without "I" or "you" nobody could tell who is meant.',
        de: 'Das Englische und das Deutsche brauchen das Pronomen, weil ihre Verbformen oft gleich sind: wir sprechen, sie sprechen. Ohne „wir“ oder „sie“ wüsste niemand, wer gemeint ist.',
      } },
      { p: {
        en: 'The pronoun is added in two cases. First, for emphasis or contrast: yo hablo alemán, pero ella habla español. Second, when the form fits more than one person: habla can be he or she, so él or ella is added if it is not clear.',
        de: 'Das Pronomen kommt in zwei Fällen dazu. Erstens zur Betonung oder zum Gegensatz: yo hablo alemán, pero ella habla español. Zweitens, wenn die Form zu mehreren Personen passt: habla kann er oder sie sein, also setzt man él oder ella dazu, wenn es nicht klar ist.',
      } },
      { p: {
        en: 'A common beginner habit is to say yo in every sentence, as in English. It is not wrong, but it sounds like "I, for my part" each time.',
        de: 'Anfänger sagen oft in jedem Satz yo, wie im Deutschen. Das ist nicht falsch, klingt aber jedes Mal wie „ich für meinen Teil“.',
      } },
      { p: {
        en: 'There is also no word for the "it" of "it is easy" or "it is fine": es fácil, está bien.',
        de: 'Auch für das „es“ in „es ist einfach“ oder „es ist gut“ gibt es kein Wort: es fácil, está bien.',
      } },
      { examples: [
        { es: 'Me llamo Ana.', en: 'My name is Ana.', de: 'Ich heiße Ana.' },
        { es: '¿Cómo te llamas?', en: 'What\'s your name?', de: 'Wie heißt du?' },
        { es: '¿Bailamos?', en: 'Shall we dance?', de: 'Wollen wir tanzen?' },
        { es: 'Yo me llamo Pablo. ¿Y tú?', en: 'My name is Pablo. And you?', de: 'Ich heiße Pablo. Und du?' },
      ] },
    ],
  },
  {
    id: 'question-words', level: 1, words: ['que', 'como', 'donde', 'quien', 'cuando', 'por-que', 'cual', 'cuanto', 'adonde'], pos: 'question', inPhrases: true,
    title: { en: 'Question words', de: 'Fragewörter' },
    summary: { en: 'what, how, where, who, when, why, which, how much', de: 'was, wie, wo, wer, wann, warum, welcher, wie viel' },
    blocks: [
      { p: {
        en: 'Most questions you learn early are built from one of eight question words plus words you already know. Once you know the question word, you can take the question apart and build new ones yourself.',
        de: 'Die meisten Fragen, die du früh lernst, bestehen aus einem von acht Fragewörtern und Wörtern, die du schon kennst. Wenn du das Fragewort kennst, kannst du die Frage zerlegen und selbst neue bilden.',
      } },
      { table: {
        head: [{ en: 'word', de: 'Wort' }, { en: 'asks for', de: 'fragt nach' }, { en: 'example', de: 'Beispiel' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['qué', { en: 'a thing: what', de: 'einer Sache: was' }, '¿Qué significa?', { en: 'What does it mean?', de: 'Was bedeutet das?' }],
          ['cómo', { en: 'the way: how', de: 'der Art: wie' }, '¿Cómo te llamas?', { en: 'How do you call yourself?', de: 'Wie heißt du?' }],
          ['dónde', { en: 'a place: where', de: 'einem Ort: wo' }, '¿Dónde es la fiesta?', { en: 'Where is the party?', de: 'Wo ist die Party?' }],
          ['quién', { en: 'a person: who', de: 'einer Person: wer' }, '¿Quién es ella?', { en: 'Who is she?', de: 'Wer ist sie?' }],
          ['cuándo', { en: 'a time: when', de: 'einer Zeit: wann' }, '¿Cuándo es la fiesta?', { en: 'When is the party?', de: 'Wann ist die Party?' }],
          ['por qué', { en: 'a reason: why', de: 'einem Grund: warum' }, '¿Por qué no bailas?', { en: 'Why don\'t you dance?', de: 'Warum tanzt du nicht?' }],
          ['cuál', { en: 'a choice: which one', de: 'einer Auswahl: welcher' }, '¿Cuál es tu número?', { en: 'What is your number?', de: 'Wie ist deine Nummer?' }],
          ['cuánto', { en: 'an amount: how much', de: 'einer Menge: wie viel' }, '¿Cuánto cuesta?', { en: 'How much does it cost?', de: 'Wie viel kostet es?' }],
        ],
      } },
      { p: {
        en: 'You meet these words level by level: qué and cómo first, then dónde and quién, por qué, cuándo, cuál and cuánto. The table is here from the start so that you can look them up.',
        de: 'Diese Wörter begegnen dir Level für Level: zuerst qué und cómo, dann dónde und quién, por qué, cuándo, cuál und cuánto. Die Tabelle steht von Anfang an hier, damit du nachschlagen kannst.',
      } },
      { p: {
        en: 'Every question word carries an accent. The same word without an accent is not a question: que is "that", como is "like", cuando is "when" inside a statement, and porque, written as one word, is "because".',
        de: 'Jedes Fragewort trägt einen Akzent. Dasselbe Wort ohne Akzent ist keine Frage: que heißt „dass“, como „wie“ im Vergleich, cuando „wenn“ oder „als“, und porque, in einem Wort, heißt „weil“.',
      } },
      { p: {
        en: 'A small word such as de, a, en or con goes in front of the question word, never at the end of the sentence. English says "where are you from?", Spanish says "from where are you?". A and dónde are usually written as one word: ¿adónde vas?, where are you going?',
        de: 'Ein kleines Wort wie de, a, en oder con steht vor dem Fragewort, wie im Deutschen: „mit wem“, „um wie viel Uhr“. A und dónde schreibt man meist in einem Wort: ¿adónde vas?, wohin gehst du?',
      } },
      { table: {
        head: [{ en: 'Spanish', de: 'Spanisch' }, { en: 'word for word', de: 'Wort für Wort' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['¿De dónde eres?', { en: 'from where you-are?', de: 'von wo du-bist?' }, { en: 'Where are you from?', de: 'Woher kommst du?' }],
          ['¿A qué hora?', { en: 'at what hour?', de: 'um welche Stunde?' }, { en: 'At what time?', de: 'Um wie viel Uhr?' }],
          ['¿Con quién bailas?', { en: 'with whom you-dance?', de: 'mit wem du-tanzt?' }, { en: 'Who are you dancing with?', de: 'Mit wem tanzt du?' }],
          ['¿En qué trabajas?', { en: 'in what you-work?', de: 'in was du-arbeitest?' }, { en: 'What do you do for work?', de: 'Was machst du beruflich?' }],
        ],
      } },
      { p: {
        en: 'Three of them change their form. Quién becomes quiénes for several people. Cuál becomes cuáles. Cuánto follows the noun after it: cuánto tiempo, cuánta agua, cuántos años, cuántas horas.',
        de: 'Drei von ihnen verändern ihre Form. Quién wird bei mehreren Personen zu quiénes. Cuál wird zu cuáles. Cuánto richtet sich nach dem Nomen dahinter: cuánto tiempo, cuánta agua, cuántos años, cuántas horas.',
      } },
      { p: {
        en: 'Qué has two more uses. Before a noun it means "which": ¿qué día?, which day? In an exclamation it means "how": ¡qué bien!, how nice!',
        de: 'Qué hat zwei weitere Verwendungen. Vor einem Nomen heißt es „welcher“: ¿qué día?, welcher Tag? In einem Ausruf heißt es „wie“: ¡qué bien!, wie schön!',
      } },
      { examples: [
        { es: 'Hola, ¿qué tal?', en: 'Hello, how\'s it going?', de: 'Hallo, wie geht\'s?' },
        { es: 'Perdón, ¿cómo te llamas?', en: 'Sorry, what\'s your name?', de: 'Entschuldigung, wie heißt du?' },
        { es: 'Perdón, ¿cómo?', en: 'Sorry, pardon?', de: 'Entschuldigung, wie bitte?' },
      ] },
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

  // ── Level 8 ──────────────────────────────────────────────────────────────
  {
    id: 'hay-estar', level: 8, words: ['hay', 'donde-esta', 'estar'],
    title: { en: 'Hay and está', de: 'Hay und está' },
    summary: { en: 'what exists, and where a known thing is', de: 'was es gibt, und wo eine bekannte Sache ist' },
    blocks: [
      { p: {
        en: 'Hay says that something exists: "there is" and "there are". It is the same word for one thing and for many. After it comes un, una, a number or mucho, never el or la.',
        de: 'Hay sagt, dass es etwas gibt. Es ist dasselbe Wort für eine Sache und für viele. Danach steht un, una, eine Zahl oder mucho, nie el oder la.',
      } },
      { p: {
        en: 'Está says where a thing is that both speakers already know about. It comes with el, la or a name.',
        de: 'Está sagt, wo eine Sache ist, die beide Sprecher schon kennen. Es steht mit el, la oder einem Namen.',
      } },
      { table: {
        head: ['hay', 'está'],
        rows: [
          ['Hay un bar en la esquina.', 'El bar está en la esquina.'],
          ['¿Hay un baño aquí?', '¿Dónde está el baño?'],
          ['Hay dos restaurantes.', 'Los restaurantes están cerca.'],
        ],
      } },
      { p: {
        en: 'One exception to remember: where an event takes place is said with ser, not estar. La fiesta es en un bar: the party is (takes place) in a bar.',
        de: 'Eine Ausnahme zum Merken: Wo ein Ereignis stattfindet, sagt man mit ser, nicht mit estar. La fiesta es en un bar: Die Party ist (findet statt) in einer Bar.',
      } },
      { examples: [
        { es: '¿Hay un bar por aquí?', en: 'Is there a bar around here?', de: 'Gibt es hier in der Nähe eine Bar?' },
        { es: 'Sí, hay un bar en la esquina.', en: 'Yes, there is a bar on the corner.', de: 'Ja, an der Ecke gibt es eine Bar.' },
        { es: '¿Dónde está el baño?', en: 'Where is the bathroom?', de: 'Wo ist die Toilette?' },
        { es: 'Hoy no hay clase.', en: 'There is no class today.', de: 'Heute gibt es keinen Kurs.' },
      ] },
    ],
  },
  {
    id: 'al-del', level: 8, words: ['a', 'de', 'al-lado'],
    title: { en: 'Al and del', de: 'Al und del' },
    summary: { en: 'a + el and de + el merge', de: 'a + el und de + el verschmelzen' },
    blocks: [
      { p: {
        en: 'When a or de meets the article el, the two words merge into one. This always happens, in speech and in writing. With la, los and las nothing merges.',
        de: 'Wenn a oder de auf den Artikel el trifft, verschmelzen die beiden Wörter zu einem. Das geschieht immer, beim Sprechen und beim Schreiben. Mit la, los und las verschmilzt nichts. Das Deutsche kennt das von „zum“ und „vom“.',
      } },
      { table: {
        head: [{ en: 'words', de: 'Wörter' }, { en: 'become', de: 'werden zu' }, { en: 'example', de: 'Beispiel' }],
        rows: [
          ['a + el', 'al', 'Llego al centro.'],
          ['de + el', 'del', 'al lado del bar'],
          ['a + la', 'a la', 'Llego a la estación.'],
          ['de + la', 'de la', 'cerca de la plaza'],
        ],
      } },
      { p: {
        en: 'Él with an accent, "he", never merges: es de él, it is his.',
        de: 'Él mit Akzent, „er“, verschmilzt nie: es de él, es gehört ihm.',
      } },
      { examples: [
        { es: '¿Cómo llego al centro?', en: 'How do I get to the centre?', de: 'Wie komme ich ins Zentrum?' },
        { es: 'La clase es allí, al lado del bar.', en: 'The class is there, next to the bar.', de: 'Der Kurs ist dort, neben der Bar.' },
        { es: 'Mi casa está cerca de la plaza.', en: 'My house is near the square.', de: 'Mein Haus ist in der Nähe vom Platz.' },
      ] },
    ],
  },
  {
    id: 'directions', level: 8, words: ['a-la-derecha', 'a-la-izquierda', 'derecho', 'cerca', 'lejos', 'al-lado', 'entre', 'alli', 'por-aqui'],
    title: { en: 'Where things are', de: 'Wo etwas ist' },
    summary: { en: 'left, right, straight ahead, near, far, next to', de: 'links, rechts, geradeaus, nah, weit, neben' },
    blocks: [
      { table: {
        head: [{ en: 'Spanish', de: 'Spanisch' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['a la derecha', { en: 'on the right, to the right', de: 'rechts, nach rechts' }],
          ['a la izquierda', { en: 'on the left, to the left', de: 'links, nach links' }],
          ['(todo) derecho', { en: 'straight ahead', de: 'geradeaus' }],
          ['aquí', { en: 'here', de: 'hier' }],
          ['allí', { en: 'there', de: 'dort' }],
          ['cerca (de)', { en: 'near', de: 'in der Nähe (von)' }],
          ['lejos (de)', { en: 'far (from)', de: 'weit (von)' }],
          ['al lado (de)', { en: 'next to', de: 'neben' }],
          ['entre … y …', { en: 'between … and …', de: 'zwischen … und …' }],
          ['en la esquina', { en: 'on the corner', de: 'an der Ecke' }],
          ['a cinco minutos', { en: 'five minutes away', de: 'fünf Minuten entfernt' }],
        ],
      } },
      { p: {
        en: 'Derecha and derecho differ by one letter. A la derecha is "to the right". Derecho, with o and without a la, is "straight ahead". Listen for the last vowel.',
        de: 'Derecha und derecho unterscheiden sich in einem Buchstaben. A la derecha heißt „nach rechts“. Derecho, mit o und ohne a la, heißt „geradeaus“. Achte auf den letzten Vokal.',
      } },
      { p: {
        en: 'Cerca, lejos and al lado stand alone, or take de before the place they refer to: está cerca, está cerca de la plaza.',
        de: 'Cerca, lejos und al lado stehen allein, oder mit de vor dem Ort, auf den sie sich beziehen: está cerca, está cerca de la plaza.',
      } },
      { examples: [
        { es: 'El baño está a la derecha.', en: 'The bathroom is on the right.', de: 'Die Toilette ist rechts.' },
        { es: 'Todo derecho y después a la izquierda.', en: 'Straight ahead and then to the left.', de: 'Geradeaus und dann nach links.' },
        { es: 'La tienda está entre el bar y el restaurante.', en: 'The shop is between the bar and the restaurant.', de: 'Der Laden ist zwischen der Bar und dem Restaurant.' },
        { es: 'Está lejos de aquí.', en: 'It is far from here.', de: 'Es ist weit von hier.' },
      ] },
    ],
  },

  // ── Level 9 ──────────────────────────────────────────────────────────────
  {
    id: 'instructions', level: 9, words: ['mirar', 'esperar', 'escuchar', 'mover', 'ven-aqui', 'dame'],
    title: { en: 'Instructions', de: 'Aufforderungen' },
    summary: { en: 'mira, espera, escucha: telling one person what to do', de: 'mira, espera, escucha: einer Person sagen, was sie tun soll' },
    blocks: [
      { p: {
        en: 'To tell one person you call tú to do something, use the same form as for él and ella, without a pronoun. Baila means "he dances", and said to someone it means "dance!".',
        de: 'Um eine Person, die man mit tú anspricht, zu etwas aufzufordern, nimmt man dieselbe Form wie für él und ella, ohne Pronomen. Baila heißt „er tanzt“, und zu jemandem gesagt heißt es „tanz!“.',
      } },
      { table: {
        head: [{ en: 'verb', de: 'Verb' }, { en: 'to one person', de: 'an eine Person' }, { en: 'to a group', de: 'an eine Gruppe' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['mirar', 'mira', 'miren', { en: 'look', de: 'schau, schaut' }],
          ['escuchar', 'escucha', 'escuchen', { en: 'listen', de: 'hör zu, hört zu' }],
          ['esperar', 'espera', 'esperen', { en: 'wait', de: 'warte, wartet' }],
          ['mover', 'mueve', 'muevan', { en: 'move', de: 'beweg, bewegt' }],
          ['empezar', 'empieza', 'empiecen', { en: 'start', de: 'fang an, fangt an' }],
        ],
      } },
      { p: {
        en: 'A teacher speaks to the whole class, so in class you will mostly hear the group forms. You only need to recognise them for now: the vowel of the ending flips, from a to e and from e to a.',
        de: 'Eine Lehrerin spricht zur ganzen Gruppe, im Kurs hörst du also meist die Gruppenformen. Vorerst musst du sie nur erkennen: Der Vokal der Endung kippt, von a zu e und von e zu a.',
      } },
      { p: {
        en: 'A few common instructions are irregular and are learned as they are: ven, "come", and da, "give". Me is attached to the end: dame, "give me".',
        de: 'Einige häufige Aufforderungen sind unregelmäßig und werden als Ganzes gelernt: ven, „komm“, und da, „gib“. Me wird hinten angehängt: dame, „gib mir“.',
      } },
      { examples: [
        { es: 'Mira mis pies.', en: 'Look at my feet.', de: 'Schau auf meine Füße.' },
        { es: 'Escucha la música.', en: 'Listen to the music.', de: 'Hör auf die Musik.' },
        { es: 'Espera, por favor.', en: 'Wait, please.', de: 'Warte, bitte.' },
        { es: 'Dame la mano.', en: 'Give me your hand.', de: 'Gib mir die Hand.' },
      ] },
    ],
  },
  {
    id: 'plural', level: 9, words: ['mano', 'pie', 'lugar', 'vez'],
    title: { en: 'More than one', de: 'Die Mehrzahl' },
    summary: { en: 'manos, lugares, veces', de: 'manos, lugares, veces' },
    blocks: [
      { table: {
        head: [{ en: 'the word ends in', de: 'das Wort endet auf' }, { en: 'add', de: 'Endung' }, { en: 'one', de: 'eines' }, { en: 'several', de: 'mehrere' }],
        rows: [
          [{ en: 'a vowel', de: 'Vokal' }, '-s', 'la mano', 'las manos'],
          [{ en: 'a consonant', de: 'Konsonant' }, '-es', 'el lugar', 'los lugares'],
          ['-z', '-ces', 'la vez', 'las veces'],
          ['-ción', '-ciones', 'la canción', 'las canciones'],
        ],
      } },
      { p: {
        en: 'The article and every describing word go into the plural as well: el pie derecho becomes los pies derechos.',
        de: 'Der Artikel und jedes beschreibende Wort gehen mit in die Mehrzahl: el pie derecho wird zu los pies derechos.',
      } },
      { p: {
        en: 'With parts of the body Spanish uses el and la where English uses "my" and "your": dame la mano, give me your hand. Whose hand it is follows from the sentence.',
        de: 'Bei Körperteilen nimmt das Spanische el und la, wo das Englische „my“ und „your“ sagt: dame la mano, gib mir die Hand. Das Deutsche macht es genauso.',
      } },
      { examples: [
        { es: 'Mueve los brazos.', en: 'Move your arms.', de: 'Beweg die Arme.' },
        { es: 'Dos pasos a la derecha.', en: 'Two steps to the right.', de: 'Zwei Schritte nach rechts.' },
        { es: 'Tengo los pies cansados.', en: 'My feet are tired.', de: 'Meine Füße sind müde.' },
      ] },
    ],
  },
  {
    id: 'doler', level: 9, words: ['me-duele', 'me-gusta'],
    title: { en: 'Saying what hurts', de: 'Sagen, was wehtut' },
    summary: { en: 'me duele, me duelen', de: 'me duele, me duelen' },
    blocks: [
      { p: {
        en: 'Me duele works exactly like me gusta: the body part is the one doing something, and me says who feels it. German builds it the same way: "mir tut der Rücken weh".',
        de: 'Me duele funktioniert genau wie me gusta: Der Körperteil tut etwas, und me sagt, wer es spürt. Das Deutsche baut es genauso: „mir tut der Rücken weh“.',
      } },
      { table: {
        head: [{ en: 'what hurts', de: 'was wehtut' }, { en: 'form', de: 'Form' }, { en: 'example', de: 'Beispiel' }],
        rows: [
          [{ en: 'one thing', de: 'eine Sache' }, 'me duele', 'Me duele la espalda.'],
          [{ en: 'several things', de: 'mehrere Sachen' }, 'me duelen', 'Me duelen los pies.'],
        ],
      } },
      { p: {
        en: 'The body part takes el or la, not mi. The same holds for me gusta with several things: me gustan estas canciones.',
        de: 'Der Körperteil bekommt el oder la, nicht mi. Dasselbe gilt für me gusta bei mehreren Dingen: me gustan estas canciones.',
      } },
      { examples: [
        { es: 'Me duele la cabeza.', en: 'My head hurts.', de: 'Mir tut der Kopf weh.' },
        { es: 'Me duelen los pies.', en: 'My feet hurt.', de: 'Mir tun die Füße weh.' },
        { es: 'Hoy me duelen las piernas.', en: 'My legs hurt today.', de: 'Heute tun mir die Beine weh.' },
      ] },
    ],
  },
  {
    id: 'more-less', level: 9, words: ['mas', 'menos', 'lento', 'rapido', 'mas-despacio'],
    title: { en: 'More and less', de: 'Mehr und weniger' },
    summary: { en: 'más lento, menos rápido', de: 'más lento, menos rápido' },
    blocks: [
      { p: {
        en: 'Spanish has no ending like English "-er". Más goes before the describing word instead: más lento, slower; más fácil, easier. Menos does the opposite.',
        de: 'Das Spanische hat keine Endung wie das deutsche „-er“. Stattdessen steht más vor dem beschreibenden Wort: más lento, langsamer; más fácil, einfacher. Menos bewirkt das Gegenteil.',
      } },
      { table: {
        head: [{ en: 'Spanish', de: 'Spanisch' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['más lento', { en: 'slower', de: 'langsamer' }],
          ['más rápido', { en: 'faster', de: 'schneller' }],
          ['más arriba', { en: 'higher, further up', de: 'höher, weiter oben' }],
          ['menos rápido', { en: 'less fast', de: 'weniger schnell' }],
          ['más música', { en: 'more music', de: 'mehr Musik' }],
        ],
      } },
      { p: {
        en: 'Two common words do not use más: "better" is mejor and "worse" is peor. They come in a later level.',
        de: 'Zwei häufige Wörter kommen ohne más aus: „besser“ heißt mejor und „schlechter“ peor. Sie folgen in einem späteren Level.',
      } },
      { examples: [
        { es: 'Más lento, por favor.', en: 'Slower, please.', de: 'Langsamer, bitte.' },
        { es: 'Ahora más rápido.', en: 'Now faster.', de: 'Jetzt schneller.' },
        { es: 'El brazo más arriba.', en: 'Your arm higher.', de: 'Den Arm höher.' },
      ] },
    ],
  },

  // ── Level 10 ─────────────────────────────────────────────────────────────
  {
    id: 'querer', level: 10, words: ['querer', 'para-mi'],
    title: { en: 'The verb querer', de: 'Das Verb querer' },
    summary: { en: 'to want: quiero, quieres, quiere', de: 'wollen: quiero, quieres, quiere' },
    blocks: [
      { p: {
        en: 'Querer is how you say what you want and how you offer something. Its e becomes ie wherever it is stressed, like empezar and tener.',
        de: 'Mit querer sagt man, was man möchte, und bietet etwas an. Das e wird zu ie, wo es betont ist, wie bei empezar und tener.',
      } },
      { table: {
        head: [{ en: 'person', de: 'Person' }, { en: 'form', de: 'Form' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['yo', 'quiero', { en: 'I want', de: 'ich will, ich möchte' }],
          ['tú', 'quieres', { en: 'you want', de: 'du willst' }],
          ['él, ella', 'quiere', { en: 'he, she wants', de: 'er, sie will' }],
          ['nosotros', 'queremos', { en: 'we want', de: 'wir wollen' }],
          ['ellos, ellas, ustedes', 'quieren', { en: 'they want, you (group) want', de: 'sie wollen, ihr wollt' }],
        ],
      } },
      { p: {
        en: 'After it comes a thing, or a verb in its basic form: quiero un café, quiero bailar. Quiero is direct but not rude when ordering, as long as por favor follows. Para mí, "for me", is an equally common way to order.',
        de: 'Danach folgt eine Sache oder ein Verb in der Grundform: quiero un café, quiero bailar. Quiero ist beim Bestellen direkt, aber nicht unhöflich, solange por favor folgt. Para mí, „für mich“, ist ebenso üblich.',
      } },
      { examples: [
        { es: '¿Quieres tomar algo?', en: 'Do you want something to drink?', de: 'Möchtest du etwas trinken?' },
        { es: 'Quiero un café, por favor.', en: 'I would like a coffee, please.', de: 'Ich möchte einen Kaffee, bitte.' },
        { es: 'Para mí, un jugo.', en: 'For me, a juice.', de: 'Für mich einen Saft.' },
        { es: '¿Quieres bailar?', en: 'Do you want to dance?', de: 'Möchtest du tanzen?' },
      ] },
    ],
  },
  {
    id: 'ustedes', level: 10, words: ['ustedes', 'tu'],
    title: { en: 'Talking to a group: ustedes', de: 'Eine Gruppe ansprechen: ustedes' },
    summary: { en: 'you, when it is more than one person', de: 'ihr, wenn es mehr als eine Person ist' },
    blocks: [
      { p: {
        en: 'English has one "you". Spanish asks how many people you are talking to. In Latin America, two or more people are ustedes, whether they are friends or strangers. The verb takes the same form as for ellos.',
        de: 'Das Spanische unterscheidet wie das Deutsche, wie viele Personen man anspricht. In Lateinamerika sind zwei oder mehr Personen ustedes, egal ob Freunde oder Fremde. Das Verb bekommt dieselbe Form wie bei ellos.',
      } },
      { table: {
        head: [{ en: 'talking to', de: 'man spricht zu' }, { en: 'pronoun', de: 'Pronomen' }, { en: 'example', de: 'Beispiel' }],
        rows: [
          [{ en: 'one friend', de: 'einem Freund' }, 'tú', '¿Qué quieres?'],
          [{ en: 'a group', de: 'einer Gruppe' }, 'ustedes', '¿Qué quieren?'],
          [{ en: 'one person, formal', de: 'einer Person, förmlich' }, 'usted', '¿Qué quiere?'],
        ],
      } },
      { p: {
        en: 'Usted is the polite form for one person, for example an older stranger. It takes the él and ella form. Among dancers and friends, tú is normal. You need to recognise usted, because waiters and shop staff may use it with you.',
        de: 'Usted ist die Höflichkeitsform für eine Person, etwa eine ältere fremde Person, wie das deutsche „Sie“. Es bekommt die Form von él und ella. Unter Tänzern und Freunden ist tú normal. Erkennen solltest du usted, weil Kellner und Verkäufer es dir gegenüber benutzen können.',
      } },
      { p: {
        en: 'Spain has one more form for a group of friends, vosotros, with its own endings: ¿qué queréis? You only need to recognise it.',
        de: 'Spanien hat eine weitere Form für eine Gruppe von Freunden, vosotros, mit eigenen Endungen: ¿qué queréis? Du musst sie nur erkennen.',
      } },
      { examples: [
        { es: '¿Qué quieren tomar?', en: 'What would you all like to drink?', de: 'Was möchtet ihr trinken?' },
        { es: '¿Ustedes son de aquí?', en: 'Are you all from here?', de: 'Seid ihr von hier?' },
        { es: '¿Ustedes bailan salsa?', en: 'Do you all dance salsa?', de: 'Tanzt ihr Salsa?' },
      ] },
    ],
  },
  {
    id: 'numbers-100', level: 10, words: ['quince', 'veinte', 'cincuenta', 'cien', 'cuanto', 'costar'],
    title: { en: 'Numbers to 100 and prices', de: 'Zahlen bis 100 und Preise' },
    summary: { en: 'how the numbers are built, and asking what something costs', de: 'wie die Zahlen gebaut sind, und nach dem Preis fragen' },
    blocks: [
      { table: {
        head: ['13–19', { en: 'tens', de: 'Zehner' }, { en: 'in between', de: 'dazwischen' }],
        rows: [
          ['trece (13)', 'veinte (20)', 'veintiuno (21)'],
          ['catorce (14)', 'treinta (30)', 'veintidós (22)'],
          ['quince (15)', 'cuarenta (40)', 'treinta y uno (31)'],
          ['dieciséis (16)', 'cincuenta (50)', 'treinta y cinco (35)'],
          ['diecisiete (17)', 'sesenta (60)', 'cuarenta y dos (42)'],
          ['dieciocho (18)', 'setenta (70)', 'cincuenta y ocho (58)'],
          ['diecinueve (19)', 'ochenta (80)', 'noventa y nueve (99)'],
          ['', 'noventa (90)', 'cien (100)'],
        ],
      } },
      { p: {
        en: 'The pattern: 16 to 19 are "ten and six" written as one word, dieciséis. 21 to 29 are one word too, veintiuno. From 31 on it is three words with y: treinta y uno. The tens come first, as in English and unlike German.',
        de: 'Das Muster: 16 bis 19 sind „zehn und sechs“ in einem Wort, dieciséis. 21 bis 29 sind ebenfalls ein Wort, veintiuno. Ab 31 sind es drei Wörter mit y: treinta y uno. Die Zehner stehen zuerst, anders als im Deutschen.',
      } },
      { p: {
        en: 'Only four of these numbers are vocabulary in this level. The table is for looking up the rest when you need them.',
        de: 'Nur vier dieser Zahlen sind in diesem Level Vokabeln. Die Tabelle ist zum Nachschlagen der übrigen.',
      } },
      { p: {
        en: 'For a price, ask ¿cuánto cuesta? for one thing and ¿cuánto cuestan? for several. The answer uses cuesta or cuestan, or just son with the amount.',
        de: 'Nach dem Preis fragt man mit ¿cuánto cuesta? bei einer Sache und ¿cuánto cuestan? bei mehreren. Die Antwort nimmt cuesta oder cuestan, oder einfach son mit dem Betrag.',
      } },
      { examples: [
        { es: '¿Cuánto cuesta la cerveza?', en: 'How much is the beer?', de: 'Wie viel kostet das Bier?' },
        { es: 'Cuesta cinco euros.', en: 'It costs five euros.', de: 'Es kostet fünf Euro.' },
        { es: 'Son veinte euros.', en: 'That is twenty euros.', de: 'Das macht zwanzig Euro.' },
        { es: 'La clase cuesta quince euros.', en: 'The class costs fifteen euros.', de: 'Der Kurs kostet fünfzehn Euro.' },
      ] },
    ],
  },
  {
    id: 'algo-nada', level: 10, words: ['algo', 'nada', 'nunca', 'no'],
    title: { en: 'Something and nothing', de: 'Etwas und nichts' },
    summary: { en: 'algo, nada, and the double no', de: 'algo, nada, und das doppelte no' },
    blocks: [
      { p: {
        en: 'Algo is "something". Nada is "nothing". When nada comes after the verb, no has to stand before the verb as well. Two negatives are correct in Spanish and do not cancel each other.',
        de: 'Algo heißt „etwas“. Nada heißt „nichts“. Wenn nada nach dem Verb steht, muss zusätzlich no vor dem Verb stehen. Zwei Verneinungen sind im Spanischen richtig und heben sich nicht auf.',
      } },
      { table: {
        head: [{ en: 'Spanish', de: 'Spanisch' }, { en: 'word for word', de: 'Wort für Wort' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['Quiero algo.', { en: 'I-want something', de: 'ich-will etwas' }, { en: 'I want something.', de: 'Ich möchte etwas.' }],
          ['No quiero nada.', { en: 'not I-want nothing', de: 'nicht ich-will nichts' }, { en: 'I don\'t want anything.', de: 'Ich möchte nichts.' }],
          ['No canto nunca.', { en: 'not I-sing never', de: 'nicht ich-singe nie' }, { en: 'I never sing.', de: 'Ich singe nie.' }],
        ],
      } },
      { p: {
        en: 'As a short answer, nada stands alone: nada, gracias.',
        de: 'Als kurze Antwort steht nada allein: nada, gracias.',
      } },
      { examples: [
        { es: '¿Quieres tomar algo?', en: 'Do you want something to drink?', de: 'Möchtest du etwas trinken?' },
        { es: 'No quiero nada, gracias.', en: 'I don\'t want anything, thank you.', de: 'Ich möchte nichts, danke.' },
        { es: 'Nada, gracias.', en: 'Nothing, thank you.', de: 'Nichts, danke.' },
      ] },
    ],
  },

  // ── Level 11 ─────────────────────────────────────────────────────────────
  {
    id: 'ir', level: 11, words: ['ir', 'adonde', 'a', 'tren', 'carro'],
    title: { en: 'The verb ir', de: 'Das Verb ir' },
    summary: { en: 'to go: voy, vas, va, vamos, van', de: 'gehen: voy, vas, va, vamos, van' },
    blocks: [
      { p: {
        en: 'Ir is one of the most used verbs and irregular in every form. None of its forms looks like ir.',
        de: 'Ir ist eines der meistgebrauchten Verben und in jeder Form unregelmäßig. Keine Form sieht aus wie ir.',
      } },
      { table: {
        head: [{ en: 'person', de: 'Person' }, { en: 'form', de: 'Form' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['yo', 'voy', { en: 'I go', de: 'ich gehe' }],
          ['tú', 'vas', { en: 'you go', de: 'du gehst' }],
          ['él, ella', 'va', { en: 'he, she goes', de: 'er, sie geht' }],
          ['nosotros', 'vamos', { en: 'we go', de: 'wir gehen' }],
          ['ellos, ellas, ustedes', 'van', { en: 'they go, you all go', de: 'sie gehen, ihr geht' }],
        ],
      } },
      { p: {
        en: 'The place you go to follows after a. With el it merges into al: voy al cine, voy a la fiesta. "Home" is a casa, without an article.',
        de: 'Das Ziel folgt nach a. Mit el verschmilzt es zu al: voy al cine, voy a la fiesta. „Nach Hause“ heißt a casa, ohne Artikel.',
      } },
      { p: {
        en: 'How you travel takes en: en tren, en carro, en autobús. Only walking is different: a pie.',
        de: 'Das Verkehrsmittel steht mit en: en tren, en carro, en autobús. Nur zu Fuß ist anders: a pie.',
      } },
      { p: {
        en: 'Vamos has a second use: said to others it means "let\'s go", and before a place "let\'s go to": ¡vamos!, vamos al bar.',
        de: 'Vamos hat eine zweite Verwendung: Zu anderen gesagt heißt es „los geht\'s“, und vor einem Ort „gehen wir zu“: ¡vamos!, vamos al bar.',
      } },
      { examples: [
        { es: '¿Adónde vas?', en: 'Where are you going?', de: 'Wohin gehst du?' },
        { es: 'Voy a la fiesta.', en: 'I am going to the party.', de: 'Ich gehe zur Party.' },
        { es: 'Vamos al cine.', en: 'We are going to the cinema.', de: 'Wir gehen ins Kino.' },
        { es: 'Voy en tren.', en: 'I am going by train.', de: 'Ich fahre mit dem Zug.' },
      ] },
    ],
  },
  {
    id: 'me-te', level: 11, words: ['me', 'te', 'llamar', 'nos-vemos', 'me-llamo', 'me-gusta'],
    title: { en: 'Me and te', de: 'Me und te' },
    summary: { en: 'the person something is done to: te llamo', de: 'die Person, der etwas geschieht: te llamo' },
    blocks: [
      { p: {
        en: 'Me and te name the person something is done to or for. Unlike in English, they stand before the verb.',
        de: 'Me und te nennen die Person, der oder für die etwas getan wird. Anders als im Deutschen stehen sie vor dem Verb.',
      } },
      { table: {
        head: [{ en: 'Spanish', de: 'Spanisch' }, { en: 'word for word', de: 'Wort für Wort' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['Te llamo.', { en: 'you I-call', de: 'dich ich-rufe-an' }, { en: 'I will call you.', de: 'Ich rufe dich an.' }],
          ['¿Me llamas?', { en: 'me you-call?', de: 'mich du-rufst-an?' }, { en: 'Will you call me?', de: 'Rufst du mich an?' }],
          ['Te escribo.', { en: 'to-you I-write', de: 'dir ich-schreibe' }, { en: 'I will write to you.', de: 'Ich schreibe dir.' }],
          ['Nos vemos.', { en: 'each-other we-see', de: 'uns wir-sehen' }, { en: 'See you.', de: 'Wir sehen uns.' }],
        ],
      } },
      { p: {
        en: 'This explains phrases you have used since level 1. Me llamo is "myself I-call". Me gusta is "to-me it-pleases". Me duele is "to-me it-hurts". The verb ending still shows who acts, and me or te shows who is affected.',
        de: 'Das erklärt Wendungen, die du seit Level 1 benutzt. Me llamo ist „mich ich-nenne“. Me gusta ist „mir es-gefällt“. Me duele ist „mir es-tut-weh“. Die Verbendung zeigt weiterhin, wer handelt, und me oder te zeigt, wen es betrifft.',
      } },
      { p: {
        en: 'English tells "me" from "to me". Spanish uses the same word for both: me llamas, you call me; me escribes, you write to me. The present here often means the near future: te llamo mañana, I will call you tomorrow.',
        de: 'Das Deutsche unterscheidet „mich“ und „mir“. Das Spanische nimmt für beides dasselbe Wort: me llamas, du rufst mich an; me escribes, du schreibst mir. Die Gegenwart meint hier oft die nahe Zukunft, wie im Deutschen: te llamo mañana, ich rufe dich morgen an.',
      } },
      { examples: [
        { es: 'Te llamo mañana.', en: 'I will call you tomorrow.', de: 'Ich rufe dich morgen an.' },
        { es: '¿Me llamas luego?', en: 'Will you call me later?', de: 'Rufst du mich später an?' },
        { es: 'Te escribo luego.', en: 'I will write to you later.', de: 'Ich schreibe dir später.' },
        { es: 'Nos vemos a las ocho.', en: 'See you at eight.', de: 'Wir sehen uns um acht.' },
      ] },
    ],
  },
  {
    id: 'arranging-time', level: 11, words: ['hasta', 'desde', 'antes', 'despues', 'luego', 'ya', 'todavia', 'proximo', 'pronto'],
    title: { en: 'Arranging a time', de: 'Eine Zeit ausmachen' },
    summary: { en: 'next Saturday, from eight to ten, already, not yet', de: 'nächsten Samstag, von acht bis zehn, schon, noch nicht' },
    blocks: [
      { table: {
        head: [{ en: 'Spanish', de: 'Spanisch' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['el sábado', { en: 'on Saturday', de: 'am Samstag' }],
          ['el próximo sábado', { en: 'next Saturday', de: 'nächsten Samstag' }],
          ['la próxima semana', { en: 'next week', de: 'nächste Woche' }],
          ['esta noche', { en: 'tonight', de: 'heute Abend' }],
          ['desde las ocho hasta las diez', { en: 'from eight to ten', de: 'von acht bis zehn' }],
          ['antes de la fiesta', { en: 'before the party', de: 'vor der Party' }],
          ['después de la clase', { en: 'after the class', de: 'nach dem Kurs' }],
          ['luego', { en: 'later, then', de: 'später, dann' }],
          ['pronto', { en: 'soon', de: 'bald' }],
        ],
      } },
      { p: {
        en: 'Antes and después stand alone, or take de before a noun or a verb in its basic form: antes de salir, before going out.',
        de: 'Antes und después stehen allein, oder mit de vor einem Nomen oder einem Verb in der Grundform: antes de salir, vor dem Ausgehen.',
      } },
      { p: {
        en: 'Ya and todavía are a pair. Ya says that something is the case by now: ya tengo la entrada, I already have the ticket. Todavía says that the earlier state goes on: todavía no, not yet; todavía estoy aquí, I am still here.',
        de: 'Ya und todavía sind ein Paar. Ya sagt, dass etwas inzwischen der Fall ist: ya tengo la entrada, ich habe die Karte schon. Todavía sagt, dass der frühere Zustand andauert: todavía no, noch nicht; todavía estoy aquí, ich bin noch hier.',
      } },
      { examples: [
        { es: 'El próximo sábado hay un taller de salsa.', en: 'Next Saturday there is a salsa workshop.', de: 'Nächsten Samstag gibt es einen Salsa-Workshop.' },
        { es: 'El taller es desde las diez hasta las doce.', en: 'The workshop is from ten to twelve.', de: 'Der Workshop ist von zehn bis zwölf.' },
        { es: '¿Ya tienes la entrada?', en: 'Do you have the ticket yet?', de: 'Hast du die Karte schon?' },
        { es: 'Todavía no.', en: 'Not yet.', de: 'Noch nicht.' },
      ] },
    ],
  },

  // ── Level 12 ─────────────────────────────────────────────────────────────
  {
    id: 'two-verbs', level: 12, words: ['poder', 'querer', 'saber', 'necesitar', 'tener-que', 'me-gustaria', 'tengo-ganas-de'],
    title: { en: 'Two verbs in a row', de: 'Zwei Verben hintereinander' },
    summary: { en: 'quiero bailar, puedo venir, tengo que trabajar', de: 'quiero bailar, puedo venir, tengo que trabajar' },
    blocks: [
      { p: {
        en: 'To say that you want to, can or have to do something, only the first verb changes with the person. The second stays in its basic form. English and German work the same way.',
        de: 'Um zu sagen, dass man etwas tun will, kann oder muss, richtet sich nur das erste Verb nach der Person. Das zweite bleibt in der Grundform, wie im Deutschen. Es wandert aber nicht ans Satzende.',
      } },
      { table: {
        head: [{ en: 'first verb', de: 'erstes Verb' }, { en: 'meaning', de: 'Bedeutung' }, { en: 'example', de: 'Beispiel' }],
        rows: [
          ['quiero', { en: 'I want to', de: 'ich will' }, 'Quiero bailar.'],
          ['puedo', { en: 'I can', de: 'ich kann' }, 'Puedo venir.'],
          ['sé', { en: 'I know how to', de: 'ich kann (habe es gelernt)' }, 'Sé bailar salsa.'],
          ['necesito', { en: 'I need to', de: 'ich muss, ich brauche' }, 'Necesito descansar.'],
          ['tengo que', { en: 'I have to', de: 'ich muss' }, 'Tengo que trabajar.'],
          ['me gustaría', { en: 'I would like to', de: 'ich würde gern' }, 'Me gustaría ir.'],
          ['tengo ganas de', { en: 'I feel like', de: 'ich habe Lust zu' }, 'Tengo ganas de salir.'],
        ],
      } },
      { p: {
        en: 'English "can" covers two Spanish verbs. Poder is being able to at this moment: no puedo bailar hoy, I can\'t dance today. Saber is having learned how: no sé bailar, I don\'t know how to dance.',
        de: 'Das deutsche „können“ deckt zwei spanische Verben ab. Poder heißt, im Moment dazu in der Lage sein: no puedo bailar hoy, ich kann heute nicht tanzen. Saber heißt, es gelernt haben: no sé bailar, ich kann nicht tanzen.',
      } },
      { p: {
        en: 'No goes before the first verb. Me and te also go before the first verb: ¿me puedes ayudar?',
        de: 'No steht vor dem ersten Verb. Auch me und te stehen vor dem ersten Verb: ¿me puedes ayudar?',
      } },
      { examples: [
        { es: '¿Quieres venir a la fiesta?', en: 'Do you want to come to the party?', de: 'Möchtest du zur Party kommen?' },
        { es: 'No puedo, lo siento.', en: 'I can\'t, sorry.', de: 'Ich kann nicht, tut mir leid.' },
        { es: 'Tengo que trabajar.', en: 'I have to work.', de: 'Ich muss arbeiten.' },
        { es: '¿Sabes bailar bachata?', en: 'Do you know how to dance bachata?', de: 'Kannst du Bachata tanzen?' },
      ] },
    ],
  },
  {
    id: 'going-to', level: 12, words: ['ir-a', 'ir'],
    title: { en: 'Going to: ir a', de: 'Vorhaben: ir a' },
    summary: { en: 'what you are going to do: voy a descansar', de: 'was man vorhat: voy a descansar' },
    blocks: [
      { p: {
        en: 'For plans and for what is about to happen, Spanish uses a form of ir, then a, then the verb in its basic form. It is built exactly like English "going to".',
        de: 'Für Vorhaben und für das, was gleich geschieht, nimmt das Spanische eine Form von ir, dann a, dann das Verb in der Grundform. Es ist gebaut wie das englische „going to“.',
      } },
      { table: {
        head: [{ en: 'form of ir', de: 'Form von ir' }, 'a', { en: 'basic form', de: 'Grundform' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['voy', 'a', 'descansar', { en: 'I am going to rest', de: 'ich werde mich ausruhen' }],
          ['vas', 'a', 'venir', { en: 'you are going to come', de: 'du wirst kommen' }],
          ['va', 'a', 'ser', { en: 'it is going to be', de: 'es wird sein' }],
          ['vamos', 'a', 'bailar', { en: 'we are going to dance', de: 'wir werden tanzen' }],
          ['van', 'a', 'llegar', { en: 'they are going to arrive', de: 'sie werden ankommen' }],
        ],
      } },
      { p: {
        en: 'This is the future you will hear and use most. Spanish also has a future tense with endings of its own, but in conversation ir a does the job.',
        de: 'Das ist die Zukunftsform, die du am meisten hörst und brauchst. Das Spanische hat auch ein Futur mit eigenen Endungen, aber im Gespräch übernimmt ir a diese Aufgabe.',
      } },
      { p: {
        en: 'After a comes a verb here, not a place. Voy a la fiesta is "I am going to the party". Voy a bailar is "I am going to dance". Vamos a with a verb can also mean "let\'s": vamos a tomar algo, let\'s have a drink.',
        de: 'Nach a folgt hier ein Verb, kein Ort. Voy a la fiesta heißt „ich gehe zur Party“. Voy a bailar heißt „ich werde tanzen“. Vamos a mit einem Verb kann auch „lass uns“ heißen: vamos a tomar algo, lass uns etwas trinken.',
      } },
      { examples: [
        { es: 'Voy a descansar.', en: 'I am going to rest.', de: 'Ich werde mich ausruhen.' },
        { es: '¿Qué vas a hacer mañana?', en: 'What are you going to do tomorrow?', de: 'Was machst du morgen?' },
        { es: 'Vamos a tomar algo.', en: 'We are going to have a drink.', de: 'Wir gehen etwas trinken.' },
        { es: 'Mañana voy a comprar las entradas.', en: 'Tomorrow I am going to buy the tickets.', de: 'Morgen werde ich die Karten kaufen.' },
      ] },
    ],
  },
  {
    id: 'poder-venir', level: 12, words: ['poder', 'venir', 'volver', 'saber'],
    title: { en: 'Poder, venir and saber', de: 'Poder, venir und saber' },
    summary: { en: 'puedo, vengo, sé', de: 'puedo, vengo, sé' },
    blocks: [
      { table: {
        head: [{ en: 'person', de: 'Person' }, 'poder', 'venir', 'saber'],
        rows: [
          ['yo', 'puedo', 'vengo', 'sé'],
          ['tú', 'puedes', 'vienes', 'sabes'],
          ['él, ella', 'puede', 'viene', 'sabe'],
          ['nosotros', 'podemos', 'venimos', 'sabemos'],
          ['ellos, ellas, ustedes', 'pueden', 'vienen', 'saben'],
        ],
      } },
      { p: {
        en: 'Poder changes o to ue where the stress falls on it, like dormir and volver: puedo, but podemos.',
        de: 'Poder ändert o zu ue, wo die Betonung darauf fällt, wie dormir und volver: puedo, aber podemos.',
      } },
      { p: {
        en: 'Venir behaves like tener: a g in the yo form, vengo, and e to ie in vienes, viene, vienen.',
        de: 'Venir verhält sich wie tener: ein g in der yo-Form, vengo, und e zu ie in vienes, viene, vienen.',
      } },
      { p: {
        en: 'Saber is regular except for the yo form, sé. Its accent tells it apart from se in se llama.',
        de: 'Saber ist regelmäßig bis auf die yo-Form, sé. Der Akzent unterscheidet sie von se in se llama.',
      } },
      { p: {
        en: 'Ir and venir depend on where the speaker is. Ir moves away from the speaker, venir towards the speaker. English says "I am coming" on the way to someone. Spanish says voy, or ya voy.',
        de: 'Ir und venir hängen davon ab, wo der Sprecher ist. Ir führt vom Sprecher weg, venir zum Sprecher hin. Das Deutsche sagt „ich komme“ auf dem Weg zu jemandem. Das Spanische sagt voy, oder ya voy.',
      } },
      { examples: [
        { es: '¿Puedes venir el sábado?', en: 'Can you come on Saturday?', de: 'Kannst du am Samstag kommen?' },
        { es: 'Vengo con mi hermana.', en: 'I am coming with my sister.', de: 'Ich komme mit meiner Schwester.' },
        { es: '¿Vienes con nosotros?', en: 'Are you coming with us?', de: 'Kommst du mit uns?' },
        { es: 'No sé bailar, pero quiero aprender.', en: 'I don\'t know how to dance, but I want to learn.', de: 'Ich kann nicht tanzen, aber ich möchte es lernen.' },
      ] },
    ],
  },
  {
    id: 'yes-no-maybe', level: 12, words: ['claro-que-si', 'de-acuerdo', 'que-pena', 'quizas', 'mejor', 'tampoco', 'lo-siento', 'te-gustaria'],
    title: { en: 'Inviting, accepting, declining', de: 'Einladen, zusagen, absagen' },
    summary: { en: 'what to say when you invite someone or get invited', de: 'was man sagt, wenn man einlädt oder eingeladen wird' },
    blocks: [
      { table: {
        head: [{ en: 'to do this', de: 'Absicht' }, { en: 'say', de: 'sagen' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          [{ en: 'invite', de: 'einladen' }, '¿Quieres venir?', { en: 'Do you want to come?', de: 'Möchtest du kommen?' }],
          [{ en: 'invite, softer', de: 'einladen, sanfter' }, '¿Te gustaría venir?', { en: 'Would you like to come?', de: 'Würdest du gern kommen?' }],
          [{ en: 'accept', de: 'zusagen' }, 'Claro que sí.', { en: 'Of course.', de: 'Aber sicher.' }],
          [{ en: 'accept', de: 'zusagen' }, 'De acuerdo.', { en: 'All right.', de: 'Einverstanden.' }],
          [{ en: 'accept', de: 'zusagen' }, 'Me gustaría.', { en: 'I would like to.', de: 'Ich würde gern.' }],
          [{ en: 'decline', de: 'absagen' }, 'No puedo, lo siento.', { en: 'I can\'t, sorry.', de: 'Ich kann nicht, tut mir leid.' }],
          [{ en: 'give the reason', de: 'begründen' }, 'Tengo que trabajar.', { en: 'I have to work.', de: 'Ich muss arbeiten.' }],
          [{ en: 'leave it open', de: 'offen lassen' }, 'Quizás otro día.', { en: 'Maybe another day.', de: 'Vielleicht ein andermal.' }],
          [{ en: 'suggest something else', de: 'etwas anderes vorschlagen' }, 'Mejor mañana.', { en: 'Better tomorrow.', de: 'Lieber morgen.' }],
          [{ en: 'react to a no', de: 'auf ein Nein reagieren' }, '¡Qué pena!', { en: 'What a pity!', de: 'Wie schade!' }],
        ],
      } },
      { p: {
        en: 'A plain no can sound hard. A reason or another day after it is the usual, friendly way: no puedo, tengo que trabajar. ¿Mejor el domingo?',
        de: 'Ein bloßes Nein kann hart klingen. Ein Grund oder ein anderer Tag danach ist die übliche, freundliche Art: no puedo, tengo que trabajar. ¿Mejor el domingo?',
      } },
      { p: {
        en: 'También agrees with a yes, tampoco agrees with a no: yo también, me too; yo tampoco, me neither.',
        de: 'También stimmt einem Ja zu, tampoco einem Nein: yo también, ich auch; yo tampoco, ich auch nicht.',
      } },
      { examples: [
        { es: '¿Te gustaría venir con nosotros?', en: 'Would you like to come with us?', de: 'Würdest du gern mit uns kommen?' },
        { es: 'No puedo, lo siento.', en: 'I can\'t, sorry.', de: 'Ich kann nicht, tut mir leid.' },
        { es: 'Quizás otro día.', en: 'Maybe another day.', de: 'Vielleicht ein andermal.' },
        { es: 'Yo tampoco.', en: 'Me neither.', de: 'Ich auch nicht.' },
      ] },
    ],
  },

  // ── Level 13 ─────────────────────────────────────────────────────────────
  {
    id: 'past-regular', level: 13, pos: 'verb',
    words: ['trabaje', 'trabajaste', 'trabajo-past', 'comi', 'comiste', 'comio'],
    title: { en: 'The simple past: regular verbs', de: 'Die einfache Vergangenheit: regelmäßige Verben' },
    summary: { en: 'trabajé, comí, viví: what you did', de: 'trabajé, comí, viví: was man gemacht hat' },
    blocks: [
      { p: {
        en: 'The simple past tells what happened and is over: yesterday, last week, also earlier today. Take off -ar, -er or -ir and add the ending. Verbs on -er and -ir share theirs.',
        de: 'Die einfache Vergangenheit sagt, was geschehen und vorbei ist: gestern, letzte Woche, auch heute früh. Im Deutschen nimmt man dafür beim Sprechen „ich habe gearbeitet“. Man nimmt -ar, -er oder -ir weg und hängt die Endung an. Verben auf -er und -ir haben dieselben.',
      } },
      { table: {
        head: [{ en: 'person', de: 'Person' }, 'trabajar', 'comer', 'vivir'],
        rows: [
          ['yo', 'trabajé', 'comí', 'viví'],
          ['tú', 'trabajaste', 'comiste', 'viviste'],
          ['él, ella', 'trabajó', 'comió', 'vivió'],
          ['nosotros', 'trabajamos', 'comimos', 'vivimos'],
          ['ellos, ustedes', 'trabajaron', 'comieron', 'vivieron'],
        ],
      } },
      { p: {
        en: 'Questions and negations need no helping word. There is no "did": ¿trabajaste?, did you work?; no trabajé, I didn\'t work.',
        de: 'Fragen und Verneinungen brauchen kein Hilfsverb: ¿trabajaste?, hast du gearbeitet?; no trabajé, ich habe nicht gearbeitet.',
      } },
      { p: {
        en: 'For -ar and -ir verbs, the nosotros form is the same as in the present: bailamos is "we dance" and "we danced". A word such as ayer makes it clear.',
        de: 'Bei Verben auf -ar und -ir ist die nosotros-Form dieselbe wie in der Gegenwart: bailamos heißt „wir tanzen“ und „wir haben getanzt“. Ein Wort wie ayer macht es klar.',
      } },
      { p: {
        en: 'A few yo forms change their spelling so that the sound stays the same: buscar, busqué; llegar, llegué; empezar, empecé. Verbs such as perder and volver, which change their vowel in the present, do not change it here: pierdo, but perdí.',
        de: 'Einige yo-Formen ändern ihre Schreibung, damit der Klang gleich bleibt: buscar, busqué; llegar, llegué; empezar, empecé. Verben wie perder und volver, die in der Gegenwart ihren Vokal ändern, tun das hier nicht: pierdo, aber perdí.',
      } },
      { examples: [
        { es: 'Ayer trabajé mucho.', en: 'I worked a lot yesterday.', de: 'Gestern habe ich viel gearbeitet.' },
        { es: '¿Qué comiste?', en: 'What did you eat?', de: 'Was hast du gegessen?' },
        { es: 'Mi hermana trabajó en México.', en: 'My sister worked in Mexico.', de: 'Meine Schwester hat in Mexiko gearbeitet.' },
        { es: 'Perdí el tren.', en: 'I missed the train.', de: 'Ich habe den Zug verpasst.' },
      ] },
    ],
  },
  {
    id: 'past-irregular', level: 13,
    words: ['fui', 'fuiste', 'fue', 'estuve', 'estuvo', 'hice', 'hiciste', 'tuve', 'vi', 'hubo', 'ir', 'ser', 'estar', 'hacer', 'tener', 'ver', 'hay', 'poder', 'querer', 'venir', 'saber'],
    title: { en: 'The simple past: irregular verbs', de: 'Die einfache Vergangenheit: unregelmäßige Verben' },
    summary: { en: 'fui, estuve, hice, tuve', de: 'fui, estuve, hice, tuve' },
    blocks: [
      { p: {
        en: 'The verbs you need most are irregular. The good news: ir and ser share one past, and the others follow one pattern.',
        de: 'Die wichtigsten Verben sind unregelmäßig. Die gute Nachricht: Ir und ser haben dieselbe Vergangenheit, und die übrigen folgen einem Muster.',
      } },
      { table: {
        head: [{ en: 'person', de: 'Person' }, 'ir, ser', 'estar', 'hacer'],
        rows: [
          ['yo', 'fui', 'estuve', 'hice'],
          ['tú', 'fuiste', 'estuviste', 'hiciste'],
          ['él, ella', 'fue', 'estuvo', 'hizo'],
          ['nosotros', 'fuimos', 'estuvimos', 'hicimos'],
          ['ellos, ustedes', 'fueron', 'estuvieron', 'hicieron'],
        ],
      } },
      { p: {
        en: 'The pattern: a new stem (estuv-, hic-, tuv-) and the endings -e, -iste, -o, -imos, -ieron. None of these forms has an accent. The stress is on the stem in the yo and él forms: hice, hizo.',
        de: 'Das Muster: ein neuer Stamm (estuv-, hic-, tuv-) und die Endungen -e, -iste, -o, -imos, -ieron. Keine dieser Formen hat einen Akzent. Die Betonung liegt in der yo- und der él-Form auf dem Stamm: hice, hizo.',
      } },
      { table: {
        head: [{ en: 'verb', de: 'Verb' }, 'yo', 'tú', 'él, ella'],
        rows: [
          ['tener', 'tuve', 'tuviste', 'tuvo'],
          ['ver', 'vi', 'viste', 'vio'],
          ['poder', 'pude', 'pudiste', 'pudo'],
          ['querer', 'quise', 'quisiste', 'quiso'],
          ['venir', 'vine', 'viniste', 'vino'],
          ['saber', 'supe', 'supiste', 'supo'],
          ['hay', '', '', 'hubo'],
        ],
      } },
      { p: {
        en: 'Fui means "I went" or "I was". What follows decides: fui a la playa, I went to the beach. Tuve que is "I had to": tuve que trabajar.',
        de: 'Fui heißt „ich bin gegangen“ oder „ich war“. Was folgt, entscheidet: fui a la playa, ich bin zum Strand gegangen. Tuve que heißt „ich musste“: tuve que trabajar.',
      } },
      { examples: [
        { es: 'Ayer fui al cine.', en: 'I went to the cinema yesterday.', de: 'Gestern bin ich ins Kino gegangen.' },
        { es: '¿Qué hiciste ayer?', en: 'What did you do yesterday?', de: 'Was hast du gestern gemacht?' },
        { es: 'No tuve tiempo.', en: 'I didn\'t have time.', de: 'Ich hatte keine Zeit.' },
        { es: 'Hubo mucha gente.', en: 'There were a lot of people.', de: 'Es waren viele Leute da.' },
      ] },
    ],
  },
  {
    id: 'accent-past', level: 13, words: ['trabaje', 'trabajo-past', 'trabajar', 'comi', 'comio'],
    title: { en: 'One accent, another meaning', de: 'Ein Akzent, eine andere Bedeutung' },
    summary: { en: 'trabajo and trabajó sound different', de: 'trabajo und trabajó klingen verschieden' },
    blocks: [
      { p: {
        en: 'In the regular past the stress jumps to the last syllable of the yo and the él form. The accent mark shows it, and it can be the only difference between two sentences. Say the pairs aloud and make the stressed syllable longer and louder.',
        de: 'In der regelmäßigen Vergangenheit springt die Betonung in der yo- und der él-Form auf die letzte Silbe. Der Akzent zeigt das, und er kann der einzige Unterschied zwischen zwei Sätzen sein. Sprich die Paare laut und mach die betonte Silbe länger und lauter.',
      } },
      { table: {
        head: [{ en: 'now', de: 'jetzt' }, { en: 'meaning', de: 'Bedeutung' }, { en: 'then', de: 'damals' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['trabajo', { en: 'I work', de: 'ich arbeite' }, 'trabajó', { en: 'he, she worked', de: 'er, sie hat gearbeitet' }],
          ['hablo', { en: 'I speak', de: 'ich spreche' }, 'habló', { en: 'he, she spoke', de: 'er, sie hat gesprochen' }],
          ['llego', { en: 'I arrive', de: 'ich komme an' }, 'llegó', { en: 'he, she arrived', de: 'er, sie ist angekommen' }],
        ],
      } },
      { p: {
        en: 'If you type trabajo where trabajó is meant, the site counts it as wrong, because it is another word. In a message to a friend, too, the accent decides who worked, and when.',
        de: 'Wenn du trabajo tippst, wo trabajó gemeint ist, zählt die Seite das als falsch, weil es ein anderes Wort ist. Auch in einer Nachricht an einen Freund entscheidet der Akzent, wer gearbeitet hat und wann.',
      } },
      { p: {
        en: 'Forms of one syllable need no accent: fui, fue, vi, vio. The irregular ones are not stressed at the end, so they have none either: hice, hizo, tuvo.',
        de: 'Formen mit einer Silbe brauchen keinen Akzent: fui, fue, vi, vio. Die unregelmäßigen sind nicht am Ende betont und haben deshalb auch keinen: hice, hizo, tuvo.',
      } },
      { examples: [
        { es: 'Trabajo mucho.', en: 'I work a lot.', de: 'Ich arbeite viel.' },
        { es: 'Trabajó mucho.', en: 'He worked a lot. / She worked a lot.', de: 'Er hat viel gearbeitet. / Sie hat viel gearbeitet.' },
      ] },
    ],
  },
  {
    id: 'how-was-it', level: 13, words: ['fue', 'estuvo', 'me-gusto', 'te-gusto', 'como-te-fue', 'increible', 'aburrido', 'genial'],
    title: { en: 'Saying how it was', de: 'Sagen, wie es war' },
    summary: { en: 'estuvo genial, fue increíble, me gustó', de: 'estuvo genial, fue increíble, me gustó' },
    blocks: [
      { p: {
        en: 'English and German have one word for "it was". Spanish has two, from ser and from estar. For an evening, a concert or a class both are common, and you will be understood with either.',
        de: 'Das Deutsche hat ein Wort für „es war“. Das Spanische hat zwei, von ser und von estar. Für einen Abend, ein Konzert oder einen Kurs sind beide üblich, und man versteht dich mit beiden.',
      } },
      { table: {
        head: [{ en: 'Spanish', de: 'Spanisch' }, { en: 'meaning', de: 'Bedeutung' }, { en: 'use', de: 'Gebrauch' }],
        rows: [
          ['estuvo genial', { en: 'it was great', de: 'es war toll' }, { en: 'how it turned out, how you felt about it', de: 'wie es gelaufen ist, wie man es fand' }],
          ['fue genial', { en: 'it was great', de: 'es war toll' }, { en: 'the same, as a judgement on the whole', de: 'dasselbe, als Urteil über das Ganze' }],
          ['fue una buena idea', { en: 'it was a good idea', de: 'es war eine gute Idee' }, { en: 'only fue: it says what it was', de: 'nur fue: sagt, was es war' }],
          ['estuve en casa', { en: 'I was at home', de: 'ich war zu Hause' }, { en: 'only estar: where someone was', de: 'nur estar: wo jemand war' }],
          ['estuve enfermo', { en: 'I was ill', de: 'ich war krank' }, { en: 'only estar: the state someone was in', de: 'nur estar: in welchem Zustand jemand war' }],
        ],
      } },
      { p: {
        en: 'Me gustó is me gusta in the past: it pleased me. For several things it is me gustaron. ¿Cómo te fue? asks how something went for someone, and the answer is me fue bien or me fue mal.',
        de: 'Me gustó ist me gusta in der Vergangenheit: es hat mir gefallen. Bei mehreren Dingen heißt es me gustaron. ¿Cómo te fue? fragt, wie etwas für jemanden gelaufen ist, und die Antwort ist me fue bien oder me fue mal.',
      } },
      { examples: [
        { es: 'La fiesta estuvo genial.', en: 'The party was great.', de: 'Die Party war toll.' },
        { es: 'Fue una buena idea.', en: 'It was a good idea.', de: 'Es war eine gute Idee.' },
        { es: 'Me gustó mucho la música.', en: 'I liked the music a lot.', de: 'Die Musik hat mir sehr gefallen.' },
        { es: '¿Cómo te fue en el viaje?', en: 'How did your trip go?', de: 'Wie war deine Reise?' },
      ] },
    ],
  },
  {
    id: 'when-past', level: 13, words: ['ayer', 'anoche', 'pasado', 'hace-ago', 'desde-hace', 'proximo'],
    title: { en: 'Yesterday, last week, two days ago', de: 'Gestern, letzte Woche, vor zwei Tagen' },
    summary: { en: 'ayer, la semana pasada, hace dos días', de: 'ayer, la semana pasada, hace dos días' },
    blocks: [
      { table: {
        head: [{ en: 'Spanish', de: 'Spanisch' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['ayer', { en: 'yesterday', de: 'gestern' }],
          ['ayer por la tarde', { en: 'yesterday afternoon', de: 'gestern Nachmittag' }],
          ['anoche', { en: 'last night', de: 'gestern Abend, letzte Nacht' }],
          ['el sábado pasado', { en: 'last Saturday', de: 'letzten Samstag' }],
          ['la semana pasada', { en: 'last week', de: 'letzte Woche' }],
          ['el año pasado', { en: 'last year', de: 'letztes Jahr' }],
          ['hace dos días', { en: 'two days ago', de: 'vor zwei Tagen' }],
          ['hace un año', { en: 'a year ago', de: 'vor einem Jahr' }],
        ],
      } },
      { p: {
        en: 'Pasado stands after the noun and follows it: el año pasado, la semana pasada. Próximo, "next", stands before it: la próxima semana.',
        de: 'Pasado steht hinter dem Nomen und richtet sich danach: el año pasado, la semana pasada. Próximo, „nächster“, steht davor: la próxima semana.',
      } },
      { p: {
        en: 'Do not mix up hace and desde hace. Hace with the past is a point in time: empecé hace un año, I started a year ago. Desde hace with the present is a length of time that still goes on: bailo desde hace un año, I have been dancing for a year.',
        de: 'Verwechsle hace und desde hace nicht. Hace mit der Vergangenheit ist ein Zeitpunkt, „vor“: empecé hace un año, ich habe vor einem Jahr angefangen. Desde hace mit der Gegenwart ist eine Dauer, „seit“: bailo desde hace un año, ich tanze seit einem Jahr.',
      } },
      { examples: [
        { es: 'Llegué hace dos días.', en: 'I arrived two days ago.', de: 'Ich bin vor zwei Tagen angekommen.' },
        { es: 'Estuve enferma la semana pasada.', en: 'I was ill last week.', de: 'Ich war letzte Woche krank.' },
        { es: '¿Con quién bailaste anoche?', en: 'Who did you dance with last night?', de: 'Mit wem hast du gestern Abend getanzt?' },
      ] },
    ],
  },
  {
    id: 'personal-a', level: 13, words: ['a', 'conocer', 'ver', 'buscar', 'llamar', 'esperar', 'gente'],
    title: { en: 'The small a before people', de: 'Das kleine a vor Personen' },
    summary: { en: 'vi a Carlos, but vi una película', de: 'vi a Carlos, aber vi una película' },
    blocks: [
      { p: {
        en: 'When someone does something to a person, an a stands before that person. It has no translation. Before things there is none.',
        de: 'Wenn jemand etwas mit einer Person tut, steht ein a vor dieser Person. Es wird nicht übersetzt. Vor Sachen steht keines.',
      } },
      { table: {
        head: [{ en: 'a person', de: 'eine Person' }, { en: 'a thing', de: 'eine Sache' }],
        rows: [
          ['Vi a Carlos.', 'Vi una película.'],
          ['Conocí a mucha gente.', 'Conozco la ciudad.'],
          ['Busco a mi hermana.', 'Busco el baño.'],
          ['Llamo a Ana.', ''],
        ],
      } },
      { p: {
        en: 'It is not the a of "to": vi a Carlos is "I saw Carlos". With el it merges into al as usual: vi al profesor. After tener there is usually no a: tengo dos hermanos. Me and te need none either: te vi, I saw you.',
        de: 'Es ist nicht das a für „nach“ oder „zu“: vi a Carlos heißt „ich habe Carlos gesehen“. Mit el verschmilzt es wie immer zu al: vi al profesor. Nach tener steht meist kein a: tengo dos hermanos. Auch me und te brauchen keines: te vi, ich habe dich gesehen.',
      } },
      { examples: [
        { es: 'Ayer vi a Carlos en el centro.', en: 'I saw Carlos in the centre yesterday.', de: 'Gestern habe ich Carlos im Zentrum gesehen.' },
        { es: 'Conocí a mucha gente.', en: 'I met a lot of people.', de: 'Ich habe viele Leute kennengelernt.' },
        { es: '¿Viste a mi hermano?', en: 'Did you see my brother?', de: 'Hast du meinen Bruder gesehen?' },
      ] },
    ],
  },

  // ── Level 14 ─────────────────────────────────────────────────────────────
  {
    id: 'perfect', level: 14, pos: 'verb',
    words: ['haber', 'he', 'has', 'ha', 'bailado', 'comido', 'estado', 'has-estado', 'alguna-vez', 'nunca-he'],
    title: { en: 'Have you ever …? The perfect', de: 'Hast du schon einmal …? Das Perfekt' },
    summary: { en: 'he bailado, ¿has estado en …?', de: 'he bailado, ¿has estado en …?' },
    blocks: [
      { p: {
        en: 'To talk about what you have done in your life so far, use a form of haber and the participle: he bailado, I have danced. It is built like English "have danced".',
        de: 'Um darüber zu reden, was man bisher im Leben getan hat, nimmt man eine Form von haber und das Partizip: he bailado, ich habe getanzt. Es ist gebaut wie im Deutschen, aber immer mit haber, nie mit „sein“: he estado, ich bin gewesen.',
      } },
      { table: {
        head: [{ en: 'person', de: 'Person' }, 'haber', { en: 'participle', de: 'Partizip' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['yo', 'he', 'bailado', { en: 'I have danced', de: 'ich habe getanzt' }],
          ['tú', 'has', 'bailado', { en: 'you have danced', de: 'du hast getanzt' }],
          ['él, ella', 'ha', 'bailado', { en: 'he, she has danced', de: 'er, sie hat getanzt' }],
          ['nosotros', 'hemos', 'bailado', { en: 'we have danced', de: 'wir haben getanzt' }],
          ['ellos, ellas, ustedes', 'han', 'bailado', { en: 'they, you all have danced', de: 'sie haben, ihr habt getanzt' }],
        ],
      } },
      { p: {
        en: 'Nothing comes between the two words. No, nunca, ya and todavía stand before haber: nunca he bailado, I have never danced. English puts "never" in the middle, Spanish does not.',
        de: 'Zwischen den beiden Wörtern steht nichts. No, nunca, ya und todavía stehen vor haber: nunca he bailado, ich habe noch nie getanzt. Das Partizip wandert auch nicht ans Satzende: he bailado en Cuba, ich habe in Kuba getanzt.',
      } },
      { p: {
        en: 'Haber is only this helper. To have something is tener: tengo una entrada, but he comprado una entrada.',
        de: 'Haber ist nur dieses Hilfsverb. Etwas haben heißt tener: tengo una entrada, aber he comprado una entrada.',
      } },
      { examples: [
        { es: '¿Has estado en Cuba?', en: 'Have you been to Cuba?', de: 'Bist du schon in Kuba gewesen?' },
        { es: '¿Has bailado bachata alguna vez?', en: 'Have you ever danced bachata?', de: 'Hast du schon einmal Bachata getanzt?' },
        { es: 'Nunca he estado en México.', en: 'I have never been to Mexico.', de: 'Ich bin noch nie in Mexiko gewesen.' },
        { es: 'Todavía no he comido.', en: 'I haven\'t eaten yet.', de: 'Ich habe noch nicht gegessen.' },
      ] },
    ],
  },
  {
    id: 'participles', level: 14, words: ['bailado', 'comido', 'estado', 'visto', 'hecho', 'ver', 'hacer', 'decir', 'escribir', 'volver'],
    title: { en: 'Participles: bailado, comido, visto', de: 'Partizipien: bailado, comido, visto' },
    summary: { en: 'how they are made, and the irregular ones', de: 'wie man sie bildet, und die unregelmäßigen' },
    blocks: [
      { table: {
        head: [{ en: 'verbs on', de: 'Verben auf' }, { en: 'ending', de: 'Endung' }, { en: 'example', de: 'Beispiel' }],
        rows: [
          ['-ar', '-ado', 'bailar, bailado'],
          ['-er', '-ido', 'comer, comido'],
          ['-ir', '-ido', 'vivir, vivido'],
        ],
      } },
      { p: {
        en: 'That covers almost all verbs, also those that are irregular elsewhere: ir, ido; ser, sido; tener, tenido; estar, estado. After a, e or o the i gets an accent: leer, leído.',
        de: 'Das gilt für fast alle Verben, auch für solche, die sonst unregelmäßig sind: ir, ido; ser, sido; tener, tenido; estar, estado. Nach a, e oder o bekommt das i einen Akzent: leer, leído.',
      } },
      { table: {
        head: [{ en: 'verb', de: 'Verb' }, { en: 'participle', de: 'Partizip' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['ver', 'visto', { en: 'seen', de: 'gesehen' }],
          ['hacer', 'hecho', { en: 'done, made', de: 'gemacht' }],
          ['decir', 'dicho', { en: 'said', de: 'gesagt' }],
          ['escribir', 'escrito', { en: 'written', de: 'geschrieben' }],
          ['volver', 'vuelto', { en: 'returned', de: 'zurückgekommen' }],
        ],
      } },
      { p: {
        en: 'After haber the participle never changes, whoever is speaking: Ana ha llegado, mis amigos han llegado. You already know some participles as describing words, and there they do change: cansado, cansada; cerrado, cerrada.',
        de: 'Nach haber verändert sich das Partizip nie, egal wer spricht: Ana ha llegado, mis amigos han llegado. Einige Partizipien kennst du schon als beschreibende Wörter, und dort verändern sie sich: cansado, cansada; cerrado, cerrada.',
      } },
      { examples: [
        { es: '¿Has visto esta película?', en: 'Have you seen this film?', de: 'Hast du diesen Film gesehen?' },
        { es: '¿Qué has hecho hoy?', en: 'What have you done today?', de: 'Was hast du heute gemacht?' },
        { es: 'Nadie me ha dicho nada.', en: 'Nobody has told me anything.', de: 'Niemand hat mir etwas gesagt.' },
      ] },
    ],
  },
  {
    id: 'perfect-or-past', level: 14, words: ['he', 'fui', 'ayer', 'alguna-vez', 'ya', 'todavia', 'primera-vez'],
    title: { en: 'He bailado or bailé?', de: 'He bailado oder bailé?' },
    summary: { en: 'experience so far, or something that is over', de: 'Erfahrung bis jetzt, oder etwas, das vorbei ist' },
    blocks: [
      { p: {
        en: 'If you say when it happened, use the simple past. If you ask whether it has happened at all, up to now, use the perfect. English works much the same way. German does not: "ich habe getanzt" covers both.',
        de: 'Wenn du sagst, wann es war, nimm die einfache Vergangenheit. Wenn es darum geht, ob es bis jetzt überhaupt schon vorgekommen ist, nimm das Perfekt. Das Deutsche macht diesen Unterschied nicht: „Ich habe getanzt“ deckt beides ab.',
      } },
      { table: {
        head: [{ en: 'simple past: over', de: 'einfache Vergangenheit: vorbei' }, { en: 'perfect: up to now', de: 'Perfekt: bis jetzt' }],
        rows: [
          ['Ayer bailé bachata.', 'He bailado bachata.'],
          ['Fui a Cuba el año pasado.', 'He estado en Cuba dos veces.'],
          ['No comí nada anoche.', 'Todavía no he comido.'],
          ['¿Qué hiciste ayer?', '¿Has bailado alguna vez?'],
        ],
      } },
      { p: {
        en: 'A conversation often starts with the perfect and goes on in the simple past: ¿Has estado en Cuba? Sí, fui hace cinco años.',
        de: 'Ein Gespräch beginnt oft im Perfekt und geht in der einfachen Vergangenheit weiter: ¿Has estado en Cuba? Sí, fui hace cinco años.',
      } },
      { p: {
        en: 'Latin America uses the simple past more than Spain does. For something finished earlier today, most Latin Americans say hoy trabajé mucho, where many people in Spain say hoy he trabajado mucho. In many places you also hear it for experiences: ¿ya comiste? instead of ¿ya has comido? Both are understood everywhere.',
        de: 'Lateinamerika benutzt die einfache Vergangenheit mehr als Spanien. Für etwas, das heute schon abgeschlossen ist, sagen die meisten in Lateinamerika hoy trabajé mucho, wo viele in Spanien hoy he trabajado mucho sagen. Vielerorts hört man sie auch in Fragen wie ¿ya comiste? statt ¿ya has comido? Beides wird überall verstanden.',
      } },
      { examples: [
        { es: 'Sí, he estado en Cuba dos veces.', en: 'Yes, I have been to Cuba twice.', de: 'Ja, ich bin zweimal in Kuba gewesen.' },
        { es: 'Ella fue a Cuba el año pasado.', en: 'She went to Cuba last year.', de: 'Sie ist letztes Jahr nach Kuba gefahren.' },
        { es: 'Hoy trabajé hasta las siete.', en: 'Today I worked until seven.', de: 'Heute habe ich bis sieben gearbeitet.' },
      ] },
    ],
  },
  {
    id: 'someone-nobody', level: 14, words: ['alguien', 'nadie', 'algo', 'nada', 'nunca', 'alguna-vez', 'no'],
    title: { en: 'Someone, nobody, ever, never', de: 'Jemand, niemand, jemals, nie' },
    summary: { en: 'alguien and nadie, and the double no again', de: 'alguien und nadie, und noch einmal das doppelte no' },
    blocks: [
      { table: {
        head: ['', { en: 'there is one', de: 'es gibt eines' }, { en: 'there is none', de: 'es gibt keines' }],
        rows: [
          [{ en: 'people', de: 'Personen' }, 'alguien', 'nadie'],
          [{ en: 'things', de: 'Sachen' }, 'algo', 'nada'],
          [{ en: 'time', de: 'Zeit' }, 'alguna vez', 'nunca'],
        ],
      } },
      { p: {
        en: 'The words on the right work alike. Before the verb they stand alone: nadie baila, nunca bailo. After the verb, no has to stand before it: no conozco a nadie, no hice nada.',
        de: 'Die Wörter rechts funktionieren alle gleich. Vor dem Verb stehen sie allein: nadie baila, nunca bailo. Nach dem Verb muss no davor stehen: no conozco a nadie, no hice nada.',
      } },
      { p: {
        en: 'Several of them in one sentence do not cancel each other out: nadie me ha dicho nada is "nobody has told me anything".',
        de: 'Mehrere davon in einem Satz heben sich nicht auf: nadie me ha dicho nada heißt „niemand hat mir etwas gesagt“.',
      } },
      { p: {
        en: 'Alguien and nadie are people, so they take the small a when something is done to them: ¿conoces a alguien?, no he visto a nadie.',
        de: 'Alguien und nadie sind Personen, also bekommen sie das kleine a, wenn ihnen etwas gilt: ¿conoces a alguien?, no he visto a nadie.',
      } },
      { examples: [
        { es: '¿Conoces a alguien aquí?', en: 'Do you know anyone here?', de: 'Kennst du hier jemanden?' },
        { es: 'No conozco a nadie.', en: 'I don\'t know anyone.', de: 'Ich kenne niemanden.' },
        { es: '¿Alguien ha visto a Pablo?', en: 'Has anyone seen Pablo?', de: 'Hat jemand Pablo gesehen?' },
      ] },
    ],
  },
  // ── Level 15 ─────────────────────────────────────────────────────────────
  {
    id: 'at-a-social', level: 15, words: ['baile', 'conmigo', 'contigo', 'no-te-preocupes', 'con-permiso', 'bailamos', 'guiar', 'seguir'],
    title: { en: 'At a social: what to say', de: 'Beim Tanzabend: was man sagt' },
    summary: { en: 'asking for a dance, saying no, thanking, saying sorry', de: 'auffordern, absagen, danken, sich entschuldigen' },
    blocks: [
      { table: {
        head: [{ en: 'to do this', de: 'Absicht' }, { en: 'say', de: 'sagen' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          [{ en: 'ask for a dance', de: 'auffordern' }, '¿Bailamos?', { en: 'Shall we dance?', de: 'Tanzen wir?' }],
          [{ en: 'ask for a dance', de: 'auffordern' }, '¿Quieres bailar conmigo?', { en: 'Do you want to dance with me?', de: 'Möchtest du mit mir tanzen?' }],
          [{ en: 'settle the roles', de: 'Rollen klären' }, '¿Guías o sigues?', { en: 'Do you lead or follow?', de: 'Führst du oder folgst du?' }],
          [{ en: 'say yes', de: 'zusagen' }, 'Sí, claro.', { en: 'Yes, of course.', de: 'Ja, klar.' }],
          [{ en: 'say no', de: 'absagen' }, 'Ahora no, gracias. ¿Más tarde?', { en: 'Not now, thank you. Later?', de: 'Jetzt nicht, danke. Später?' }],
          [{ en: 'say sorry', de: 'sich entschuldigen' }, 'Perdón, ¿estás bien?', { en: 'Sorry, are you okay?', de: 'Entschuldigung, alles in Ordnung?' }],
          [{ en: 'answer it', de: 'darauf antworten' }, 'No te preocupes.', { en: 'Don\'t worry.', de: 'Mach dir keine Sorgen.' }],
          [{ en: 'pay a compliment', de: 'ein Kompliment machen' }, 'Me gusta bailar contigo.', { en: 'I like dancing with you.', de: 'Ich tanze gern mit dir.' }],
          [{ en: 'thank', de: 'danken' }, 'Gracias por el baile.', { en: 'Thank you for the dance.', de: 'Danke für den Tanz.' }],
          [{ en: 'get through the crowd', de: 'durch die Menge kommen' }, 'Con permiso.', { en: 'Excuse me, may I get past?', de: 'Darf ich mal durch?' }],
        ],
      } },
      { p: {
        en: 'A no is easier to hear with a reason or an offer behind it: ahora no, estoy cansado, or quizás la próxima canción.',
        de: 'Ein Nein klingt freundlicher mit einem Grund oder einem Angebot dahinter: ahora no, estoy cansado, oder quizás la próxima canción.',
      } },
      { p: {
        en: 'For the talk between two songs you already have everything: ¿de dónde eres?, ¿desde hace cuánto tiempo bailas?, ¿vienes mucho por aquí?',
        de: 'Für das Gespräch zwischen zwei Liedern hast du schon alles: ¿de dónde eres?, ¿desde hace cuánto tiempo bailas?, ¿vienes mucho por aquí?',
      } },
      { examples: [
        { es: '¿Bailas conmigo?', en: 'Will you dance with me?', de: 'Tanzt du mit mir?' },
        { es: 'Quizás la próxima canción.', en: 'Maybe the next song.', de: 'Vielleicht das nächste Lied.' },
        { es: 'Gracias por el baile.', en: 'Thank you for the dance.', de: 'Danke für den Tanz.' },
      ] },
    ],
  },
  {
    id: 'in-class', level: 15, words: ['no-me-sale', 'vuelta', 'dar', 'ritmo', 'basico', 'principio', 'seguir', 'cadera', 'rodilla', 'nivel', 'principiante'],
    title: { en: 'In class: what you hear and what you say', de: 'Im Kurs: was man hört und was man sagt' },
    summary: { en: 'the teacher\'s short instructions, and how to ask when something does not work', de: 'die kurzen Anweisungen im Kurs, und wie man fragt, wenn etwas nicht klappt' },
    blocks: [
      { p: {
        en: 'What you hear. The left column is said to one person, the middle one to the whole class. You only need to recognise the group forms.',
        de: 'Was man hört. Die linke Spalte gilt einer Person, die mittlere der ganzen Gruppe. Die Gruppenformen musst du nur erkennen.',
      } },
      { table: {
        head: [{ en: 'to one person', de: 'an eine Person' }, { en: 'to the class', de: 'an die Gruppe' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['Escucha el ritmo.', 'Escuchen el ritmo.', { en: 'Listen to the rhythm.', de: 'Hör auf den Rhythmus.' }],
          ['Sigue.', 'Sigan.', { en: 'Keep going.', de: 'Mach weiter.' }],
          ['Da una vuelta.', 'Den una vuelta.', { en: 'Do a turn.', de: 'Mach eine Drehung.' }],
          ['Da un paso atrás.', 'Den un paso atrás.', { en: 'Take a step back.', de: 'Mach einen Schritt zurück.' }],
          ['Mueve la cadera.', 'Muevan la cadera.', { en: 'Move your hips.', de: 'Beweg die Hüfte.' }],
          ['Cambia de pareja.', 'Cambien de pareja.', { en: 'Change partners.', de: 'Wechsle den Partner.' }],
          ['Otra vez desde el principio.', 'Otra vez desde el principio.', { en: 'Again from the beginning.', de: 'Noch einmal von Anfang an.' }],
        ],
      } },
      { p: {
        en: 'What you say when something does not work. No me sale is the phrase for it: the step does not "come out" of you.',
        de: 'Was man sagt, wenn etwas nicht klappt. Die Wendung dafür ist no me sale: Der Schritt „kommt nicht heraus“.',
      } },
      { table: {
        head: [{ en: 'say', de: 'sagen' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['No me sale la vuelta.', { en: 'I can\'t get the turn right.', de: 'Die Drehung klappt bei mir nicht.' }],
          ['¿Con qué pie empiezo?', { en: 'Which foot do I start with?', de: 'Mit welchem Fuß fange ich an?' }],
          ['¿Puedes hacer el paso más lento?', { en: 'Can you do the step more slowly?', de: 'Kannst du den Schritt langsamer machen?' }],
          ['¿Me enseñas la vuelta otra vez?', { en: 'Will you show me the turn again?', de: 'Zeigst du mir die Drehung noch einmal?' }],
          ['¡Ya me sale!', { en: 'Now I can do it!', de: 'Jetzt klappt es!' }],
        ],
      } },
      { examples: [
        { es: 'Este paso no me sale.', en: 'I can\'t get this step right.', de: 'Dieser Schritt klappt bei mir nicht.' },
        { es: 'Empezamos en el uno.', en: 'We start on one.', de: 'Wir fangen auf der Eins an.' },
        { es: 'Es un taller para principiantes.', en: 'It is a workshop for beginners.', de: 'Es ist ein Workshop für Anfänger.' },
      ] },
    ],
  },
  {
    id: 'casino-calls', level: 15, words: ['dile-que-no', 'dame', 'decir', 'dar'],
    title: { en: 'Casino calls, word for word', de: 'Ansagen im Casino, Wort für Wort' },
    summary: { en: 'dame, dile que no, enchufla, setenta: what the names mean', de: 'dame, dile que no, enchufla, setenta: was die Namen bedeuten' },
    blocks: [
      { p: {
        en: 'In Cuban salsa and in rueda de casino, figures are called out by name. The names are ordinary Spanish words. This table is for looking up, the names are not part of the exercises, apart from dame and dile que no.',
        de: 'In der kubanischen Salsa und in der Rueda de Casino werden Figuren mit Namen angesagt. Die Namen sind normale spanische Wörter. Die Tabelle ist zum Nachschlagen, in den Übungen kommen nur dame und dile que no vor.',
      } },
      { table: {
        head: [{ en: 'call', de: 'Ansage' }, { en: 'the words mean', de: 'die Wörter bedeuten' }, { en: 'what happens', de: 'was passiert' }],
        rows: [
          ['guapea', { en: 'swagger, show off', de: 'gib an, zeig dich' }, { en: 'the basic step facing each other', de: 'der Grundschritt, einander gegenüber' }],
          ['dile que no', { en: 'tell her no', de: 'sag ihr nein' }, { en: 'the follower crosses in front to the other side', de: 'die folgende Person geht vorn vorbei auf die andere Seite' }],
          ['dame', { en: 'give me', de: 'gib mir' }, { en: 'the leaders move on to the next partner', de: 'die Führenden gehen weiter zur nächsten Person' }],
          ['enchufla', { en: 'plug in', de: 'steck ein' }, { en: 'both turn and change places', de: 'beide drehen und tauschen die Plätze' }],
          ['vacílala', { en: 'check her out', de: 'schau sie dir an' }, { en: 'the follower turns alone in front of the leader', de: 'die folgende Person dreht allein vor der führenden' }],
          ['sombrero', { en: 'hat', de: 'Hut' }, { en: 'the arms end up behind the heads, like a hat', de: 'die Arme landen hinter den Köpfen, wie ein Hut' }],
          ['setenta', { en: 'seventy', de: 'siebzig' }, { en: 'a figure with a number as its name', de: 'eine Figur mit einer Zahl als Namen' }],
        ],
      } },
      { p: {
        en: 'The la at the end of vacílala is "her". It is attached to the verb, like me in dame. The le in dile means "to her" or "to him".',
        de: 'Das la am Ende von vacílala heißt „sie“. Es hängt am Verb, wie me in dame. Das le in dile heißt „ihr“ oder „ihm“.',
      } },
      { p: {
        en: 'Names and details differ from school to school. If your teacher does it differently, your teacher is right.',
        de: 'Namen und Einzelheiten unterscheiden sich von Schule zu Schule. Wenn es in deinem Kurs anders ist, gilt dein Kurs.',
      } },
      { examples: [
        { es: 'Después de "dame" viene "dile que no".', en: 'After "dame" comes "dile que no".', de: 'Nach „dame“ kommt „dile que no“.' },
      ] },
    ],
  },
  {
    id: 'with-me', level: 15, words: ['conmigo', 'contigo', 'con', 'para-mi'],
    title: { en: 'With me, with you', de: 'Mit mir, mit dir' },
    summary: { en: 'conmigo and contigo are one word', de: 'conmigo und contigo sind ein Wort' },
    blocks: [
      { p: {
        en: 'Con joins with "me" and "you" into one word. With all other persons it stays separate.',
        de: 'Con verschmilzt mit „mir“ und „dir“ zu einem Wort. Bei allen anderen Personen bleibt es getrennt.',
      } },
      { table: {
        head: [{ en: 'Spanish', de: 'Spanisch' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['conmigo', { en: 'with me', de: 'mit mir' }],
          ['contigo', { en: 'with you', de: 'mit dir' }],
          ['con él, con ella', { en: 'with him, with her', de: 'mit ihm, mit ihr' }],
          ['con nosotros', { en: 'with us', de: 'mit uns' }],
          ['con ustedes', { en: 'with you all', de: 'mit euch' }],
        ],
      } },
      { examples: [
        { es: '¿Bailas conmigo?', en: 'Will you dance with me?', de: 'Tanzt du mit mir?' },
        { es: 'Me gusta bailar contigo.', en: 'I like dancing with you.', de: 'Ich tanze gern mit dir.' },
        { es: '¿Vienes con nosotros?', en: 'Are you coming with us?', de: 'Kommst du mit uns mit?' },
      ] },
    ],
  },

  // ── Level 16 ─────────────────────────────────────────────────────────────
  {
    id: 'reactions', level: 16, words: ['en-serio', 'de-verdad', 'exacto', 'suerte', 'raro', 'me-alegro', 'ojala', 'depende', 'felicidades', 'que-bien', 'que-pena', 'claro'],
    title: { en: 'Reacting', de: 'Reagieren' },
    summary: { en: 'one or two words that keep the other person talking', de: 'ein, zwei Wörter, die das Gespräch am Laufen halten' },
    blocks: [
      { p: {
        en: 'A short reaction shows that you are listening, and it gives you time to think of a question.',
        de: 'Eine kurze Reaktion zeigt, dass du zuhörst, und verschafft dir Zeit für eine Frage.',
      } },
      { table: {
        head: [{ en: 'what you heard', de: 'was du gehört hast' }, { en: 'say', de: 'sagen' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          [{ en: 'good news', de: 'gute Nachrichten' }, '¡Qué bien! ¡Me alegro!', { en: 'How nice! I am glad!', de: 'Wie schön! Das freut mich!' }],
          [{ en: 'a success, a birthday', de: 'Erfolg, Geburtstag' }, '¡Felicidades!', { en: 'Congratulations!', de: 'Herzlichen Glückwunsch!' }],
          [{ en: 'bad news', de: 'schlechte Nachrichten' }, '¡Qué pena! Lo siento.', { en: 'What a pity! I am sorry.', de: 'Wie schade! Tut mir leid.' }],
          [{ en: 'something surprising', de: 'etwas Überraschendes' }, '¿En serio? ¿De verdad?', { en: 'Seriously? Really?', de: 'Im Ernst? Wirklich?' }],
          [{ en: 'something odd', de: 'etwas Seltsames' }, '¡Qué raro!', { en: 'How strange!', de: 'Wie seltsam!' }],
          [{ en: 'a hope', de: 'eine Hoffnung' }, '¡Ojalá!', { en: 'I hope so!', de: 'Hoffentlich!' }],
          [{ en: 'you agree', de: 'du stimmst zu' }, 'Exacto. Claro.', { en: 'Exactly. Of course.', de: 'Genau. Klar.' }],
          [{ en: 'yes and no', de: 'ja und nein' }, 'Depende.', { en: 'It depends.', de: 'Kommt darauf an.' }],
        ],
      } },
      { examples: [
        { es: '¿En serio? ¡Qué bien!', en: 'Seriously? How nice!', de: 'Im Ernst? Wie schön!' },
        { es: 'Depende de la música.', en: 'It depends on the music.', de: 'Es kommt auf die Musik an.' },
        { es: '¡Me alegro mucho!', en: 'I am very glad!', de: 'Das freut mich sehr!' },
      ] },
    ],
  },
  {
    id: 'exclamations', level: 16, words: ['suerte', 'raro', 'que', 'que-bien', 'que-pena', 'mas', 'como'],
    title: { en: 'How nice! What a song!', de: 'Wie schön! Was für ein Lied!' },
    summary: { en: '¡Qué …! with almost any word', de: '¡Qué …! mit fast jedem Wort' },
    blocks: [
      { p: {
        en: 'One small word builds nearly every exclamation. Qué stands before an adjective, a noun or an adverb, always with an accent.',
        de: 'Ein kleines Wort bildet fast jeden Ausruf. Qué steht vor einem Adjektiv, einem Nomen oder einem Adverb, immer mit Akzent.',
      } },
      { table: {
        head: [{ en: 'qué with', de: 'qué mit' }, { en: 'example', de: 'Beispiel' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          [{ en: 'an adjective', de: 'einem Adjektiv' }, '¡Qué bonito!', { en: 'How pretty!', de: 'Wie schön!' }],
          [{ en: 'a noun', de: 'einem Nomen' }, '¡Qué suerte!', { en: 'What luck!', de: 'Was für ein Glück!' }],
          [{ en: 'an adverb', de: 'einem Adverb' }, '¡Qué bien bailas!', { en: 'How well you dance!', de: 'Wie gut du tanzt!' }],
          [{ en: 'a noun and más', de: 'einem Nomen und más' }, '¡Qué canción más bonita!', { en: 'What a pretty song!', de: 'Was für ein schönes Lied!' }],
        ],
      } },
      { p: {
        en: 'English needs "how" or "what a". Spanish has only qué, and no word for "a": ¡qué día!, what a day!',
        de: 'Das Deutsche braucht „wie“ oder „was für ein“. Das Spanische hat nur qué, ohne ein Wort für „ein“: ¡qué día!, was für ein Tag!',
      } },
      { examples: [
        { es: '¡Qué raro!', en: 'How strange!', de: 'Wie seltsam!' },
        { es: '¡Qué suerte!', en: 'How lucky!', de: 'Was für ein Glück!' },
        { es: '¡Qué bien bailas!', en: 'How well you dance!', de: 'Wie gut du tanzt!' },
      ] },
    ],
  },
  {
    id: 'me-too', level: 16, words: ['a-mi-tambien', 'y-a-ti', 'y-tu', 'mi-me', 'ti', 'tambien', 'tampoco', 'me-gusta', 'me-encanta'],
    title: { en: 'Me too, me neither, and you?', de: 'Ich auch, ich auch nicht, und du?' },
    summary: { en: 'yo también or a mí también: it depends on the sentence before', de: 'yo también oder a mí también: Es kommt auf den Satz davor an' },
    blocks: [
      { p: {
        en: 'Soy, tengo and trabajo say "I", so you answer with yo. Me gusta, me encanta and me duele say "to me", so you answer with a mí. German makes the same difference: "ich auch" and "mir auch".',
        de: 'In soy, tengo und trabajo steckt „ich“, also antwortet man mit yo. In me gusta, me encanta und me duele steckt „mir“, also antwortet man mit a mí. Das Deutsche macht denselben Unterschied: „ich auch“ und „mir auch“.',
      } },
      { table: {
        head: [{ en: 'you hear', de: 'du hörst' }, { en: 'the same for me', de: 'bei mir auch' }, { en: 'not for me', de: 'bei mir nicht' }, { en: 'ask back', de: 'Rückfrage' }],
        rows: [
          ['Soy de aquí.', 'Yo también.', 'Yo no.', '¿Y tú?'],
          ['Me gusta bailar.', 'A mí también.', 'A mí no.', '¿Y a ti?'],
          ['No soy de aquí.', 'Yo tampoco.', 'Yo sí.', '¿Y tú?'],
          ['No me gusta bailar.', 'A mí tampoco.', 'A mí sí.', '¿Y a ti?'],
        ],
      } },
      { p: {
        en: 'Mí and ti are the forms of yo and tú after a small word: para mí, a ti, por ti. A mí can also stand in front of me gusta for emphasis: a mí me gusta la salsa. Me stays in the sentence all the same.',
        de: 'Mí und ti sind die Formen von yo und tú nach einem kleinen Wort: para mí, a ti, por ti. A mí kann auch zur Betonung vor me gusta stehen: a mí me gusta la salsa. Me bleibt trotzdem im Satz.',
      } },
      { examples: [
        { es: 'Me gusta la bachata. ¿Y a ti?', en: 'I like bachata. And you?', de: 'Ich mag Bachata. Und du?' },
        { es: 'A mí también me gusta.', en: 'I like it too.', de: 'Mir gefällt es auch.' },
        { es: 'A mí tampoco me gusta.', en: 'I don\'t like it either.', de: 'Mir gefällt es auch nicht.' },
        { es: 'Yo tampoco.', en: 'Me neither.', de: 'Ich auch nicht.' },
      ] },
    ],
  },
  {
    id: 'asking-back', level: 16, words: ['pregunta', 'preguntar', 'cuentame', 'contar', 'tipo', 'favorito', 'por-que', 'que', 'con', 'desde'], pos: 'question',
    title: { en: 'Asking back', de: 'Nachfragen' },
    summary: { en: 'one question for every answer', de: 'zu jeder Antwort eine Frage' },
    blocks: [
      { p: {
        en: 'Pick up one word of what was said and ask about it with a question word. You need no long sentence.',
        de: 'Greif ein Wort aus dem Gesagten auf und frag mit einem Fragewort danach. Ein langer Satz ist nicht nötig.',
      } },
      { table: {
        head: [{ en: 'you hear', de: 'du hörst' }, { en: 'ask back', de: 'nachfragen' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['Fui a una fiesta.', '¿Y cómo estuvo?', { en: 'And how was it?', de: 'Und wie war es?' }],
          ['Escucho mucha música.', '¿Qué tipo de música?', { en: 'What kind of music?', de: 'Was für Musik?' }],
          ['Hablé con Ana.', '¿De qué hablaron?', { en: 'What did you talk about?', de: 'Worüber habt ihr geredet?' }],
          ['Bailo salsa.', '¿Desde cuándo?', { en: 'Since when?', de: 'Seit wann?' }],
          ['No voy al festival.', '¿Por qué no?', { en: 'Why not?', de: 'Warum nicht?' }],
          ['Estuve en Cuba.', '¡Cuéntame!', { en: 'Tell me about it!', de: 'Erzähl mal!' }],
          ['Hice varias cosas.', '¿Qué más hiciste?', { en: 'What else did you do?', de: 'Was hast du noch gemacht?' }],
        ],
      } },
      { p: {
        en: 'A small word stands in front of the question word, never at the end: ¿con quién hablaste?, ¿de qué hablan?, ¿para qué es?',
        de: 'Ein kleines Wort steht vor dem Fragewort: ¿con quién hablaste?, mit wem, ¿de qué hablan?, worüber, ¿para qué es?, wofür.',
      } },
      { p: {
        en: 'The easiest question of all is to give the same one back: ¿y tú? or ¿y a ti?',
        de: 'Am einfachsten gibt man dieselbe Frage zurück: ¿y tú? oder ¿y a ti?',
      } },
      { examples: [
        { es: '¿Y qué pasó después?', en: 'And what happened then?', de: 'Und was ist dann passiert?' },
        { es: '¿Qué tipo de música escuchas?', en: 'What kind of music do you listen to?', de: 'Was für Musik hörst du?' },
        { es: 'Cuéntame algo de tu viaje.', en: 'Tell me something about your trip.', de: 'Erzähl mir etwas von deiner Reise.' },
      ] },
    ],
  },
  {
    id: 'fillers', level: 16, words: ['pues', 'a-ver', 'es-que', 'ademas', 'por-ejemplo', 'entonces', 'bueno', 'mirar'],
    title: { en: 'Small words that win time', de: 'Kleine Wörter, die Zeit schaffen' },
    summary: { en: 'pues, a ver, es que, entonces', de: 'pues, a ver, es que, entonces' },
    blocks: [
      { p: {
        en: 'Every language has words for the moment before the answer. Using the Spanish ones instead of "ehm" keeps you in the language, and the other person knows that something is coming.',
        de: 'Jede Sprache hat Wörter für den Moment vor der Antwort. Wer die spanischen statt „äh“ benutzt, bleibt in der Sprache, und der andere weiß, dass noch etwas kommt.',
      } },
      { table: {
        head: [{ en: 'word', de: 'Wort' }, { en: 'like', de: 'wie' }, { en: 'example', de: 'Beispiel' }],
        rows: [
          ['pues …', { en: 'well …', de: 'na ja …' }, 'Pues no sé.'],
          ['bueno …', { en: 'well, all right …', de: 'na gut …' }, 'Bueno, vamos.'],
          ['a ver …', { en: 'let\'s see …', de: 'mal sehen …' }, 'A ver, ¿qué hora es?'],
          ['es que …', { en: 'it\'s just that …', de: 'es ist nämlich so …' }, 'Es que no tengo tiempo.'],
          ['mira …', { en: 'look …', de: 'schau …' }, 'Mira, es muy fácil.'],
          ['entonces …', { en: 'so …', de: 'also …' }, 'Entonces, ¿vamos?'],
          ['además …', { en: 'besides …', de: 'außerdem …' }, 'Y además no es cara.'],
        ],
      } },
      { p: {
        en: 'Es que is the soft way to give a reason, above all after a no: no puedo, es que tengo que trabajar. Porque answers the question why, es que explains yourself.',
        de: 'Es que ist die sanfte Art, einen Grund zu nennen, vor allem nach einem Nein: no puedo, es que tengo que trabajar. Porque antwortet auf die Frage warum, mit es que erklärt man sich.',
      } },
      { examples: [
        { es: 'Pues no sé.', en: 'Well, I don\'t know.', de: 'Tja, ich weiß nicht.' },
        { es: 'A ver, ¿dónde está mi libro?', en: 'Let\'s see, where is my book?', de: 'Mal sehen, wo ist mein Buch?' },
        { es: 'No puedo, es que tengo que trabajar.', en: 'I can\'t, it\'s just that I have to work.', de: 'Ich kann nicht, ich muss nämlich arbeiten.' },
      ] },
    ],
  },
  {
    id: 'cuando-si', level: 16, words: ['cuando-when', 'cuando', 'si-if'],
    title: { en: 'When and if', de: 'Wenn und falls' },
    summary: { en: 'cuando for what happens, si for what may happen', de: 'cuando für das, was geschieht, si für das, was sein kann' },
    blocks: [
      { table: {
        head: [{ en: 'word', de: 'Wort' }, { en: 'use', de: 'Verwendung' }, { en: 'example', de: 'Beispiel' }],
        rows: [
          ['cuando', { en: 'every time: when', de: 'jedes Mal: wenn' }, 'Cuando bailo, estoy contento.'],
          ['si', { en: 'only perhaps: if', de: 'nur vielleicht: wenn, falls' }, 'Si tengo tiempo, voy.'],
          ['¿cuándo?', { en: 'a question: when?', de: 'eine Frage: wann?' }, '¿Cuándo bailas?'],
        ],
      } },
      { p: {
        en: 'Both halves stay in the present, and either can come first: cuando tengo tiempo, leo, or leo cuando tengo tiempo. If the half with cuando or si comes first, a comma follows.',
        de: 'Beide Hälften stehen in der Gegenwart, und jede kann vorn stehen: cuando tengo tiempo, leo, oder leo cuando tengo tiempo. Steht die Hälfte mit cuando oder si vorn, folgt ein Komma.',
      } },
      { p: {
        en: 'About a single event in the future, cuando takes other verb forms, as in cuando llegues, "when you arrive". You may hear them, they come later.',
        de: 'Für ein einzelnes Ereignis in der Zukunft braucht cuando andere Verbformen, etwa cuando llegues, „wenn du ankommst“. Man hört sie, sie kommen später.',
      } },
      { examples: [
        { es: 'Te llamo cuando tengo tiempo.', en: 'I call you when I have time.', de: 'Ich rufe dich an, wenn ich Zeit habe.' },
        { es: 'Si tengo tiempo, te llamo.', en: 'If I have time, I will call you.', de: 'Wenn ich Zeit habe, rufe ich dich an.' },
      ] },
    ],
  },

  // ── Level 17 ─────────────────────────────────────────────────────────────
  {
    id: 'opinions', level: 17, words: ['opinion', 'pensar', 'creer', 'parecer', 'que-te-parece', 'tienes-razon', 'de-acuerdo', 'para-mi', 'me-da-igual', 'vale-la-pena'],
    title: { en: 'Giving your opinion', de: 'Seine Meinung sagen' },
    summary: { en: 'me parece, creo que, en mi opinión, and how to agree or not', de: 'me parece, creo que, en mi opinión, und wie man zustimmt oder nicht' },
    blocks: [
      { table: {
        head: [{ en: 'to do this', de: 'Absicht' }, { en: 'say', de: 'sagen' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          [{ en: 'ask', de: 'fragen' }, '¿Qué te parece?', { en: 'What do you think of it?', de: 'Wie findest du es?' }],
          [{ en: 'ask', de: 'fragen' }, '¿Qué piensas?', { en: 'What do you think?', de: 'Was meinst du?' }],
          [{ en: 'answer', de: 'antworten' }, 'Me parece interesante.', { en: 'I find it interesting.', de: 'Ich finde es interessant.' }],
          [{ en: 'answer', de: 'antworten' }, 'Creo que es una buena idea.', { en: 'I think it is a good idea.', de: 'Ich glaube, das ist eine gute Idee.' }],
          [{ en: 'answer', de: 'antworten' }, 'Para mí es importante.', { en: 'It is important to me.', de: 'Für mich ist es wichtig.' }],
          [{ en: 'agree', de: 'zustimmen' }, 'Tienes razón.', { en: 'You are right.', de: 'Du hast recht.' }],
          [{ en: 'agree', de: 'zustimmen' }, 'Estoy de acuerdo contigo.', { en: 'I agree with you.', de: 'Ich stimme dir zu.' }],
          [{ en: 'disagree', de: 'widersprechen' }, 'No estoy de acuerdo.', { en: 'I don\'t agree.', de: 'Da bin ich anderer Meinung.' }],
          [{ en: 'disagree, softer', de: 'widersprechen, sanfter' }, 'Sí, pero …', { en: 'Yes, but …', de: 'Ja, aber …' }],
          [{ en: 'have no preference', de: 'keine Vorliebe haben' }, 'Me da igual.', { en: 'I don\'t mind.', de: 'Mir ist es egal.' }],
        ],
      } },
      { p: {
        en: 'After the event, parecer goes into the past: ¿qué te pareció la clase? Me pareció muy buena. The describing word matches the thing: la clase, buena; el taller, bueno.',
        de: 'Hinterher steht parecer in der Vergangenheit: ¿qué te pareció la clase? Me pareció muy buena. Das beschreibende Wort richtet sich nach der Sache: la clase, buena; el taller, bueno.',
      } },
      { p: {
        en: 'After no creo que the verb takes a form that comes much later. Until then, put the no behind que: creo que no es fácil.',
        de: 'Nach no creo que braucht das Verb eine Form, die erst viel später kommt. Bis dahin setzt man das no hinter que: creo que no es fácil.',
      } },
      { examples: [
        { es: 'Me parece una buena idea.', en: 'It seems like a good idea to me.', de: 'Ich finde, das ist eine gute Idee.' },
        { es: 'Creo que tienes razón.', en: 'I think you are right.', de: 'Ich glaube, du hast recht.' },
        { es: 'En mi opinión, el taller fue demasiado largo.', en: 'In my opinion, the workshop was too long.', de: 'Meiner Meinung nach war der Workshop zu lang.' },
      ] },
    ],
  },
  {
    id: 'comparing', level: 17, words: ['que-than', 'mas', 'menos', 'mejor', 'peor', 'bueno', 'malo', 'preferir'],
    title: { en: 'Comparing: more than', de: 'Vergleichen: mehr als' },
    summary: { en: 'más … que, mejor que, peor que', de: 'más … que, mejor que, peor que' },
    blocks: [
      { p: {
        en: 'You know más and menos before an adjective. The thing you compare with follows with que, "than".',
        de: 'Más und menos vor einem Adjektiv kennst du schon. Womit man vergleicht, folgt mit que, „als“.',
      } },
      { table: {
        head: [{ en: 'pattern', de: 'Muster' }, { en: 'example', de: 'Beispiel' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['más … que', 'más alto que yo', { en: 'taller than me', de: 'größer als ich' }],
          ['menos … que', 'menos caro que el avión', { en: 'less expensive than the plane', de: 'weniger teuer als das Flugzeug' }],
          ['mejor que', 'mejor que ayer', { en: 'better than yesterday', de: 'besser als gestern' }],
          ['peor que', 'peor que ayer', { en: 'worse than yesterday', de: 'schlechter als gestern' }],
        ],
      } },
      { p: {
        en: 'Bueno and bien become mejor, malo and mal become peor, both without más. After que stands yo or tú, not me: mejor que yo.',
        de: 'Bueno und bien werden zu mejor, malo und mal zu peor, beide ohne más. Nach que steht yo oder tú: mejor que yo.',
      } },
      { p: {
        en: 'To say what you like more: me gusta más la salsa que la bachata. Shorter is prefiero la salsa. Before a number, "more than" is más de: más de diez personas.',
        de: 'Was man lieber mag: me gusta más la salsa que la bachata. Kürzer ist prefiero la salsa. Vor einer Zahl heißt „mehr als“ más de: más de diez personas.',
      } },
      { examples: [
        { es: 'La bachata es más lenta que la salsa.', en: 'Bachata is slower than salsa.', de: 'Bachata ist langsamer als Salsa.' },
        { es: 'Bailas mejor que yo.', en: 'You dance better than me.', de: 'Du tanzt besser als ich.' },
        { es: 'Me gusta más la salsa que la bachata.', en: 'I like salsa more than bachata.', de: 'Ich mag Salsa lieber als Bachata.' },
      ] },
    ],
  },
  {
    id: 'as-as', level: 17, words: ['tan', 'como-like', 'igual', 'mismo', 'como'],
    title: { en: 'Just as, the same', de: 'Genauso, dasselbe' },
    summary: { en: 'tan … como, igual, el mismo', de: 'tan … como, igual, el mismo' },
    blocks: [
      { table: {
        head: [{ en: 'pattern', de: 'Muster' }, { en: 'example', de: 'Beispiel' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['tan … como', 'tan alta como yo', { en: 'as tall as me', de: 'so groß wie ich' }],
          ['no tan … como', 'no tan buena como la otra', { en: 'not as good as the other one', de: 'nicht so gut wie die andere' }],
          ['tan', 'No es tan fácil.', { en: 'It is not so easy.', de: 'Es ist nicht so einfach.' }],
          ['igual', 'Son iguales.', { en: 'They are the same.', de: 'Sie sind gleich.' }],
          ['el mismo, la misma', 'la misma calle', { en: 'the same street', de: 'dieselbe Straße' }],
        ],
      } },
      { p: {
        en: 'Más goes with que, tan goes with como. Mixing them up is the most common mistake here.',
        de: 'Zu más gehört que, zu tan gehört como, genau wie „größer als“ und „so groß wie“.',
      } },
      { p: {
        en: 'Como without an accent is "like" and "as". With an accent, cómo asks "how?". El mismo is one and the same thing, igual means that two things look alike.',
        de: 'Como ohne Akzent heißt „wie“ im Vergleich. Mit Akzent fragt cómo „wie?“. El mismo ist ein und dieselbe Sache, igual heißt, dass zwei Dinge sich gleichen.',
      } },
      { examples: [
        { es: 'Mi hermana es tan alta como yo.', en: 'My sister is as tall as me.', de: 'Meine Schwester ist so groß wie ich.' },
        { es: 'Carlos baila como un profesor.', en: 'Carlos dances like a teacher.', de: 'Carlos tanzt wie ein Lehrer.' },
        { es: 'Vivimos en la misma calle.', en: 'We live in the same street.', de: 'Wir wohnen in derselben Straße.' },
      ] },
    ],
  },
  {
    id: 'the-best', level: 17, words: ['mejor', 'peor', 'mas', 'parte', 'el'],
    title: { en: 'The best, the most difficult', de: 'Das Beste, das Schwierigste' },
    summary: { en: 'el or la turns "more" into "most"', de: 'el oder la macht aus „mehr“ „am meisten“' },
    blocks: [
      { p: {
        en: 'Spanish has no separate form for "most". The article does the work: mejor is "better", la mejor is "the best".',
        de: 'Das Spanische hat keine eigene Form für „am meisten“. Das leistet der Artikel: mejor heißt „besser“, la mejor „die beste“.',
      } },
      { table: {
        head: [{ en: 'more', de: 'mehr' }, { en: 'most', de: 'am meisten' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['mejor', 'la mejor clase', { en: 'the best class', de: 'der beste Kurs' }],
          ['peor', 'el peor café', { en: 'the worst coffee', de: 'der schlechteste Kaffee' }],
          ['más difícil', 'el paso más difícil', { en: 'the most difficult step', de: 'der schwierigste Schritt' }],
          ['más alto', 'el más alto de todos', { en: 'the tallest of all', de: 'der größte von allen' }],
        ],
      } },
      { p: {
        en: 'Mejor and peor stand before the noun, más with an adjective stands after it. "In the city" or "of the week" takes de: el mejor bar de la ciudad.',
        de: 'Mejor und peor stehen vor dem Nomen, más mit einem Adjektiv dahinter. „In der Stadt“ oder „der Woche“ steht mit de: el mejor bar de la ciudad.',
      } },
      { examples: [
        { es: 'Es la mejor clase de la semana.', en: 'It is the best class of the week.', de: 'Es ist der beste Kurs der Woche.' },
        { es: '¿Cuál es el paso más difícil?', en: 'Which is the most difficult step?', de: 'Welcher ist der schwierigste Schritt?' },
        { es: 'La mejor parte fue la música.', en: 'The best part was the music.', de: 'Das Beste war die Musik.' },
      ] },
    ],
  },
  {
    id: 'many-que', level: 17, words: ['que', 'que-that', 'que-than', 'es-que', 'tener-que', 'eso'],
    title: { en: 'The many jobs of que', de: 'Die vielen Aufgaben von que' },
    summary: { en: 'what, that, than, who and which', de: 'was, dass, als, der, die, das' },
    blocks: [
      { p: {
        en: 'Que is one of the most frequent words in Spanish. With an accent it asks or exclaims. Without one it joins things together.',
        de: 'Que ist eines der häufigsten Wörter im Spanischen. Mit Akzent fragt es oder ruft es aus. Ohne Akzent verbindet es.',
      } },
      { table: {
        head: [{ en: 'job', de: 'Aufgabe' }, { en: 'example', de: 'Beispiel' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          [{ en: 'question', de: 'Frage' }, '¿Qué piensas?', { en: 'What do you think?', de: 'Was meinst du?' }],
          [{ en: 'exclamation', de: 'Ausruf' }, '¡Qué suerte!', { en: 'How lucky!', de: 'Was für ein Glück!' }],
          [{ en: 'that', de: 'dass' }, 'Creo que sí.', { en: 'I think so.', de: 'Ich glaube schon.' }],
          [{ en: 'than', de: 'als' }, 'más alto que yo', { en: 'taller than me', de: 'größer als ich' }],
          [{ en: 'who, which', de: 'der, die, das' }, 'la película que vi', { en: 'the film I saw', de: 'der Film, den ich gesehen habe' }],
          [{ en: 'have to', de: 'müssen' }, 'Tengo que trabajar.', { en: 'I have to work.', de: 'Ich muss arbeiten.' }],
        ],
      } },
      { p: {
        en: 'The fifth line is new and very useful: que describes a person or a thing with a whole sentence. It never changes, for people and things, for one and several. English can leave the word out, Spanish cannot: la película que vi, the film I saw.',
        de: 'Die fünfte Zeile ist neu und sehr nützlich: Que beschreibt eine Person oder Sache mit einem ganzen Satz. Es verändert sich nie, während das Deutsche der, die, das, den oder dem braucht.',
      } },
      { examples: [
        { es: 'Es el libro que me recomendó Ana.', en: 'It is the book that Ana recommended to me.', de: 'Das ist das Buch, das mir Ana empfohlen hat.' },
        { es: 'La película que vi anoche fue bastante mala.', en: 'The film I saw last night was quite bad.', de: 'Der Film, den ich gestern Abend gesehen habe, war ziemlich schlecht.' },
      ] },
    ],
  },
  {
    id: 'like-gustar', level: 17, words: ['me-interesa', 'parecer', 'que-te-parece', 'me-da-igual', 'me-gusta', 'me-encanta', 'me-duele', 'no-me-sale'],
    title: { en: 'Verbs that work like me gusta', de: 'Verben, die wie me gusta funktionieren' },
    summary: { en: 'me interesa, me parece, me duele, me sale', de: 'me interesa, me parece, me duele, me sale' },
    blocks: [
      { p: {
        en: 'By now you know a whole family of them. In all of them the thing does something to you, and me or te says who is affected.',
        de: 'Inzwischen kennst du eine ganze Familie davon. Bei allen tut die Sache etwas, und me oder te sagt, wen es betrifft.',
      } },
      { table: {
        head: [{ en: 'one thing', de: 'eine Sache' }, { en: 'several things', de: 'mehrere Sachen' }, { en: 'meaning', de: 'Bedeutung' }],
        rows: [
          ['me gusta', 'me gustan', { en: 'I like', de: 'mir gefällt' }],
          ['me encanta', 'me encantan', { en: 'I love', de: 'ich finde toll' }],
          ['me interesa', 'me interesan', { en: 'I am interested in', de: 'mich interessiert' }],
          ['me parece', 'me parecen', { en: 'it seems to me', de: 'ich finde' }],
          ['me duele', 'me duelen', { en: 'my … hurts', de: 'mir tut … weh' }],
          ['me sale', 'me salen', { en: 'I get it right', de: 'es klappt bei mir' }],
        ],
      } },
      { p: {
        en: 'For other people the small word changes: te for you, le for him or her, nos for us, les for them and for you all: le gusta la música, nos interesa el arte.',
        de: 'Für andere Personen wechselt das kleine Wort: te für dich, le für ihn oder sie, nos für uns, les für sie und für euch: le gusta la música, nos interesa el arte.',
      } },
      { examples: [
        { es: 'Eso me interesa mucho.', en: 'That interests me a lot.', de: 'Das interessiert mich sehr.' },
        { es: 'Me parece muy difícil.', en: 'It seems very difficult to me.', de: 'Ich finde es sehr schwierig.' },
        { es: '¿Te interesa la historia?', en: 'Are you interested in history?', de: 'Interessierst du dich für Geschichte?' },
      ] },
    ],
  },
];
