/* TEXTS for focused practice: one short dialogue per level, worked through in steps.

   A text only opens once every word in it has been introduced, like a sentence.
   Run  node language-tool/tools/check-content.mjs  after editing.

   id        unique, used in URLs and in saved progress. Do not change it later.
   level     the level whose situation the text belongs to. It may only use words up
             to that level.
   title     shown in English
   intro     { en, de }: one line that sets the scene
   lines     [{ who, es, en, de, gap }]
             gap: the word of the line that is left out in "Fill the gaps"
   changes   optional, for "Change it": [{ task: { en, de }, from, to: [..] }]
             from: a Spanish sentence, to: every right answer, the first one is shown
   writing   optional, for "Your version": { prompt: { en, de }, points: [{ en, de }],
             model, checklist: [{ en, de }] }
             model: a Spanish text of the kind the learner can write at this level */
export const texts = [
  {
    id: 't-at-the-party', level: 1, title: 'At the party',
    intro: {
      en: 'Ana and Pablo meet for the first time at a salsa party.',
      de: 'Ana und Pablo treffen sich zum ersten Mal auf einer Salsa-Party.',
    },
    lines: [
      { who: 'Ana', es: 'Hola, buenas noches.', en: 'Hello, good evening.', de: 'Hallo, guten Abend.', gap: 'noches' },
      { who: 'Pablo', es: 'Hola, ¿qué tal?', en: 'Hello, how\'s it going?', de: 'Hallo, wie geht\'s?', gap: 'tal' },
      { who: 'Ana', es: 'Muy bien, gracias. ¿Y tú?', en: 'Very well, thank you. And you?', de: 'Sehr gut, danke. Und du?', gap: 'bien' },
      { who: 'Pablo', es: 'Bien, gracias. Me llamo Pablo. ¿Cómo te llamas?', en: 'Fine, thanks. My name is Pablo. What\'s your name?', de: 'Gut, danke. Ich heiße Pablo. Wie heißt du?', gap: 'llamo' },
      { who: 'Ana', es: 'Me llamo Ana. Mucho gusto.', en: 'My name is Ana. Nice to meet you.', de: 'Ich heiße Ana. Freut mich.', gap: 'gusto' },
      { who: 'Pablo', es: 'Encantado, Ana. ¿Bailamos?', en: 'Delighted to meet you, Ana. Shall we dance?', de: 'Sehr erfreut, Ana. Wollen wir tanzen?', gap: 'Encantado' },
      { who: 'Ana', es: 'Sí, claro.', en: 'Yes, of course.', de: 'Ja, klar.', gap: 'claro' },
      { who: 'Pablo', es: 'Muchas gracias, Ana.', en: 'Thank you very much, Ana.', de: 'Vielen Dank, Ana.', gap: 'Muchas' },
      { who: 'Ana', es: 'De nada. Hasta luego.', en: 'You\'re welcome. See you later.', de: 'Gern geschehen. Bis später.', gap: 'nada' },
      { who: 'Pablo', es: 'Chao, hasta mañana.', en: 'Bye, see you tomorrow.', de: 'Tschüss, bis morgen.', gap: 'mañana' },
    ],
  },
  {
    id: 't-where-are-you-from', level: 2, title: 'Where are you from?',
    intro: {
      en: 'Lucía and Carlos talk before a dance class. Carlos has not understood who Pablo is.',
      de: 'Lucía und Carlos unterhalten sich vor einem Tanzkurs. Carlos hat nicht verstanden, wer Pablo ist.',
    },
    lines: [
      { who: 'Lucía', es: 'Hola, ¿de dónde eres?', en: 'Hello, where are you from?', de: 'Hallo, woher kommst du?', gap: 'dónde' },
      { who: 'Carlos', es: 'Soy de Colombia. ¿Y tú?', en: 'I am from Colombia. And you?', de: 'Ich bin aus Kolumbien. Und du?', gap: 'Soy' },
      { who: 'Lucía', es: 'Soy de Alemania, pero vivo en España.', en: 'I am from Germany, but I live in Spain.', de: 'Ich bin aus Deutschland, aber ich wohne in Spanien.', gap: 'vivo' },
      { who: 'Carlos', es: '¿Hablas español?', en: 'Do you speak Spanish?', de: 'Sprichst du Spanisch?', gap: 'Hablas' },
      { who: 'Lucía', es: 'Un poco. Estoy aprendiendo español.', en: 'A little. I am learning Spanish.', de: 'Ein bisschen. Ich lerne gerade Spanisch.', gap: 'aprendiendo' },
      { who: 'Carlos', es: '¿Hablas inglés también?', en: 'Do you speak English too?', de: 'Sprichst du auch Englisch?', gap: 'también' },
      { who: 'Lucía', es: 'Sí, hablo inglés y alemán.', en: 'Yes, I speak English and German.', de: 'Ja, ich spreche Englisch und Deutsch.', gap: 'hablo' },
      { who: 'Carlos', es: '¿Quién es él?', en: 'Who is he?', de: 'Wer ist er?', gap: 'Quién' },
      { who: 'Lucía', es: 'Es Pablo. Él también es de Alemania.', en: 'That is Pablo. He is from Germany too.', de: 'Das ist Pablo. Er ist auch aus Deutschland.', gap: 'Alemania' },
      { who: 'Carlos', es: 'Lo siento, no entiendo. Más despacio, por favor.', en: 'I am sorry, I don\'t understand. More slowly, please.', de: 'Tut mir leid, ich verstehe nicht. Langsamer, bitte.', gap: 'entiendo' },
      { who: 'Lucía', es: 'Es Pablo. Es alemán.', en: 'That is Pablo. He is German.', de: 'Das ist Pablo. Er ist Deutscher.', gap: 'alemán' },
      { who: 'Carlos', es: 'Está bien, gracias.', en: 'OK, thank you.', de: 'Okay, danke.', gap: 'bien' },
    ],
    changes: [
      { task: { en: 'Say it about her (ella).', de: 'Sag es über sie (ella).' }, from: 'Soy de Alemania.', to: ['Ella es de Alemania.', 'Es de Alemania.'] },
      { task: { en: 'Make it negative.', de: 'Verneine den Satz.' }, from: 'Hablo inglés.', to: ['No hablo inglés.', 'Yo no hablo inglés.'] },
      { task: { en: 'Turn it into a question to a friend (tú).', de: 'Mach daraus eine Frage an einen Freund (tú).' }, from: 'Soy de Colombia.', to: ['¿Eres de Colombia?', '¿Tú eres de Colombia?'] },
      { task: { en: 'Lucía says it about herself.', de: 'Lucía sagt es über sich selbst.' }, from: 'Es alemán.', to: ['Soy alemana.', 'Yo soy alemana.'] },
      { task: { en: 'Say it about him (él).', de: 'Sag es über ihn (él).' }, from: 'Hablo un poco de español.', to: ['Él habla un poco de español.', 'Habla un poco de español.'] },
      { task: { en: 'Make it negative.', de: 'Verneine den Satz.' }, from: 'Soy de aquí.', to: ['No soy de aquí.', 'Yo no soy de aquí.'] },
    ],
  },
  {
    id: 't-small-talk', level: 3, title: 'Small talk',
    intro: {
      en: 'Carlos and Ana chat at a party while a song is playing.',
      de: 'Carlos und Ana plaudern auf einer Party, während ein Lied läuft.',
    },
    lines: [
      { who: 'Carlos', es: 'Hola, Ana, ¿cómo estás?', en: 'Hello, Ana, how are you?', de: 'Hallo, Ana, wie geht es dir?', gap: 'estás' },
      { who: 'Ana', es: 'Estoy bien, pero un poco cansada. ¿Y tú?', en: 'I am fine, but a little tired. And you?', de: 'Mir geht es gut, aber ich bin ein bisschen müde. Und du?', gap: 'cansada' },
      { who: 'Carlos', es: 'Muy bien. Hoy estoy muy contento.', en: 'Very well. Today I am very happy.', de: 'Sehr gut. Heute bin ich sehr froh.', gap: 'contento' },
      { who: 'Ana', es: '¡Qué bien! ¿Te gusta la fiesta?', en: 'How nice! Do you like the party?', de: 'Wie schön! Gefällt dir die Party?', gap: 'gusta' },
      { who: 'Carlos', es: 'Sí, me gusta mucho. La música es muy buena.', en: 'Yes, I like it a lot. The music is very good.', de: 'Ja, sie gefällt mir sehr. Die Musik ist sehr gut.', gap: 'buena' },
      { who: 'Ana', es: 'Me encanta esta canción. Es muy bonita, ¿verdad?', en: 'I love this song. It is very pretty, isn\'t it?', de: 'Ich liebe dieses Lied. Es ist sehr schön, oder?', gap: 'canción' },
      { who: 'Carlos', es: 'Sí, es genial. ¿Te gusta bailar salsa?', en: 'Yes, it is great. Do you like dancing salsa?', de: 'Ja, es ist toll. Tanzt du gern Salsa?', gap: 'bailar' },
      { who: 'Ana', es: 'Me encanta. ¿Bailamos?', en: 'I love it. Shall we dance?', de: 'Ich liebe es. Wollen wir tanzen?', gap: 'encanta' },
      { who: 'Carlos', es: 'Claro. Bailas muy bien.', en: 'Of course. You dance very well.', de: 'Klar. Du tanzt sehr gut.', gap: 'Bailas' },
      { who: 'Ana', es: 'Gracias. Tú también.', en: 'Thank you. You too.', de: 'Danke. Du auch.', gap: 'también' },
    ],
    changes: [
      { task: { en: 'A man says it.', de: 'Ein Mann sagt es.' }, from: 'Estoy un poco cansada.', to: ['Estoy un poco cansado.'] },
      { task: { en: 'Say that you do not like it.', de: 'Sag, dass es dir nicht gefällt.' }, from: 'Me gusta esta canción.', to: ['No me gusta esta canción.'] },
      { task: { en: 'Ask a friend the same thing.', de: 'Frag einen Freund dasselbe.' }, from: 'Me gusta la música.', to: ['¿Te gusta la música?'] },
      { task: { en: 'Say it about the day (el día).', de: 'Sag es über den Tag (el día).' }, from: 'La fiesta es muy bonita.', to: ['El día es muy bonito.'] },
      { task: { en: 'Say it about her (ella).', de: 'Sag es über sie (ella).' }, from: 'Estoy muy contento.', to: ['Ella está muy contenta.', 'Está muy contenta.'] },
      { task: { en: 'Make it stronger: you love it.', de: 'Verstärke es: Du liebst es.' }, from: 'Me gusta bailar.', to: ['Me encanta bailar.'] },
    ],
    writing: {
      prompt: {
        en: 'Write four to six sentences as if you met someone new at a party.',
        de: 'Schreibe vier bis sechs Sätze, als würdest du auf einer Party jemanden kennenlernen.',
      },
      points: [
        { en: 'Greet the person and say your name.', de: 'Begrüße die Person und nenne deinen Namen.' },
        { en: 'Say where you are from and where you live.', de: 'Sag, woher du kommst und wo du wohnst.' },
        { en: 'Say how you are today.', de: 'Sag, wie es dir heute geht.' },
        { en: 'Say one thing you like.', de: 'Nenne etwas, das du magst.' },
        { en: 'End with a question.', de: 'Schließe mit einer Frage.' },
      ],
      model: 'Hola, me llamo Carlos. Soy de Alemania y vivo en Berlín. Hoy estoy muy contento. Me gusta la música y me encanta bailar salsa. ¿Y tú, de dónde eres?',
      checklist: [
        { en: 'soy for your name and where you are from, estoy for how you are today', de: 'soy für Name und Herkunft, estoy dafür, wie es dir heute geht' },
        { en: 'cansado, contento for a man; cansada, contenta for a woman', de: 'cansado, contento für einen Mann; cansada, contenta für eine Frau' },
        { en: 'me gusta + el or la + noun, or me gusta + verb in its basic form', de: 'me gusta + el oder la + Nomen, oder me gusta + Verb in der Grundform' },
        { en: 'accents: está, música, canción, dónde', de: 'Akzente: está, música, canción, dónde' },
        { en: 'a question starts with ¿', de: 'eine Frage beginnt mit ¿' },
      ],
    },
  },
];
