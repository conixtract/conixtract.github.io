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
  {
    id: 't-when-is-the-class', level: 4, title: 'When is the class?',
    intro: {
      en: 'Lucía and Pablo meet before the salsa class and talk about the week.',
      de: 'Lucía und Pablo treffen sich vor dem Salsakurs und sprechen über die Woche.',
    },
    lines: [
      { who: 'Lucía', es: 'Hola, Pablo. ¿Qué hora es?', en: 'Hello, Pablo. What time is it?', de: 'Hallo, Pablo. Wie spät ist es?', gap: 'hora' },
      { who: 'Pablo', es: 'Son las siete y media.', en: 'It is half past seven.', de: 'Es ist halb acht.', gap: 'media' },
      { who: 'Lucía', es: '¿A qué hora empieza la clase de salsa?', en: 'What time does the salsa class start?', de: 'Um wie viel Uhr beginnt der Salsakurs?', gap: 'empieza' },
      { who: 'Pablo', es: 'La clase empieza a las ocho.', en: 'The class starts at eight.', de: 'Der Kurs beginnt um acht.', gap: 'ocho' },
      { who: 'Lucía', es: '¡Qué bien! ¿Y cuándo es la fiesta?', en: 'Great! And when is the party?', de: 'Wie schön! Und wann ist die Party?', gap: 'cuándo' },
      { who: 'Pablo', es: 'La fiesta es el sábado a las diez de la noche.', en: 'The party is on Saturday at ten at night.', de: 'Die Party ist am Samstag um zehn Uhr abends.', gap: 'sábado' },
      { who: 'Lucía', es: '¿El sábado? Hoy es jueves, ¿verdad?', en: 'On Saturday? Today is Thursday, right?', de: 'Am Samstag? Heute ist Donnerstag, oder?', gap: 'jueves' },
      { who: 'Pablo', es: 'No, hoy es viernes. La fiesta es mañana.', en: 'No, today is Friday. The party is tomorrow.', de: 'Nein, heute ist Freitag. Die Party ist morgen.', gap: 'mañana' },
      { who: 'Lucía', es: '¡Genial! Los viernes estoy muy cansada, pero mañana bailo.', en: 'Great! On Fridays I am very tired, but tomorrow I will dance.', de: 'Toll! Freitags bin ich sehr müde, aber morgen tanze ich.', gap: 'cansada' },
      { who: 'Pablo', es: 'Yo también. Pero ahora empieza la clase.', en: 'Me too. But now the class is starting.', de: 'Ich auch. Aber jetzt beginnt der Kurs.', gap: 'ahora' },
    ],
    changes: [
      { task: { en: 'Say it for one o\'clock.', de: 'Sag es für ein Uhr.' }, from: 'Son las tres.', to: ['Es la una.'] },
      { task: { en: 'Add half an hour.', de: 'Füge eine halbe Stunde hinzu.' }, from: 'Son las ocho.', to: ['Son las ocho y media.'] },
      { task: { en: 'Say that it starts at nine.', de: 'Sag, dass er um neun beginnt.' }, from: 'La clase empieza a las ocho.', to: ['La clase empieza a las nueve.'] },
      { task: { en: 'Say it about every Monday.', de: 'Sag es über jeden Montag.' }, from: 'El lunes bailo salsa.', to: ['Los lunes bailo salsa.'] },
      { task: { en: 'Ask when it is.', de: 'Frag, wann sie ist.' }, from: 'La fiesta es el sábado.', to: ['¿Cuándo es la fiesta?'] },
      { task: { en: 'Say what day it is tomorrow.', de: 'Sag, welcher Tag morgen ist.' }, from: 'Hoy es martes.', to: ['Mañana es miércoles.'] },
    ],
    writing: {
      prompt: {
        en: 'Write four to six sentences about your week: your classes and the next party.',
        de: 'Schreibe vier bis sechs Sätze über deine Woche: deine Kurse und die nächste Party.',
      },
      points: [
        { en: 'Say what day it is today.', de: 'Sag, welcher Tag heute ist.' },
        { en: 'Say on which day your class is and what time it starts.', de: 'Sag, an welchem Tag dein Kurs ist und wann er beginnt.' },
        { en: 'Say when the next party is.', de: 'Sag, wann die nächste Party ist.' },
        { en: 'Say on which days you do not dance.', de: 'Sag, an welchen Tagen du nicht tanzt.' },
        { en: 'End with a question.', de: 'Schließe mit einer Frage.' },
      ],
      model: 'Hoy es lunes. La clase de salsa es el martes y empieza a las ocho. La fiesta es el sábado a las diez de la noche. Los domingos no bailo. ¿Y tú, cuándo bailas?',
      checklist: [
        { en: 'es la una for one o\'clock, son las for every other hour', de: 'es la una für ein Uhr, son las für jede andere Stunde' },
        { en: 'a las ocho for when something happens', de: 'a las ocho dafür, wann etwas stattfindet' },
        { en: 'el lunes for "on Monday", los lunes for "on Mondays", without en', de: 'el lunes für „am Montag“, los lunes für „montags“, ohne en' },
        { en: 'days with a small letter', de: 'Tage kleingeschrieben' },
        { en: 'accents: sábado, miércoles, cuándo, qué', de: 'Akzente: sábado, miércoles, cuándo, qué' },
      ],
    },
  },
  {
    id: 't-this-is-my-sister', level: 5, title: 'This is my sister',
    intro: {
      en: 'Ana has brought her sister to the party and introduces her to Carlos.',
      de: 'Ana hat ihre Schwester zur Party mitgebracht und stellt sie Carlos vor.',
    },
    lines: [
      { who: 'Ana', es: 'Hola, Carlos. Esta es mi hermana.', en: 'Hello, Carlos. This is my sister.', de: 'Hallo, Carlos. Das ist meine Schwester.', gap: 'hermana' },
      { who: 'Carlos', es: 'Mucho gusto. ¿Cómo se llama tu hermana?', en: 'Nice to meet you. What is your sister\'s name?', de: 'Freut mich. Wie heißt deine Schwester?', gap: 'llama' },
      { who: 'Ana', es: 'Se llama Lucía. Es muy simpática.', en: 'Her name is Lucía. She is very nice.', de: 'Sie heißt Lucía. Sie ist sehr nett.', gap: 'simpática' },
      { who: 'Carlos', es: '¿También tienes hermanos?', en: 'Do you have brothers as well?', de: 'Hast du auch Brüder?', gap: 'hermanos' },
      { who: 'Ana', es: 'Sí, tengo dos hermanos. Son muy altos y muy divertidos.', en: 'Yes, I have two brothers. They are very tall and a lot of fun.', de: 'Ja, ich habe zwei Brüder. Sie sind sehr groß und sehr lustig.', gap: 'altos' },
      { who: 'Carlos', es: '¿Y tus padres? ¿Están aquí?', en: 'And your parents? Are they here?', de: 'Und deine Eltern? Sind sie hier?', gap: 'padres' },
      { who: 'Ana', es: 'No, mis padres están en Colombia con mi abuela.', en: 'No, my parents are in Colombia with my grandmother.', de: 'Nein, meine Eltern sind in Kolumbien bei meiner Großmutter.', gap: 'abuela' },
      { who: 'Carlos', es: 'Yo no tengo hermanos, pero tengo muchos amigos.', en: 'I have no brothers or sisters, but I have many friends.', de: 'Ich habe keine Geschwister, aber ich habe viele Freunde.', gap: 'amigos' },
      { who: 'Ana', es: '¿Quién es este chico? ¿Es tu amigo?', en: 'Who is this guy? Is he your friend?', de: 'Wer ist dieser Junge? Ist er dein Freund?', gap: 'chico' },
      { who: 'Carlos', es: 'Sí, es mi amigo Pablo. Es profesor de salsa y baila con todos.', en: 'Yes, he is my friend Pablo. He is a salsa teacher and dances with everyone.', de: 'Ja, das ist mein Freund Pablo. Er ist Salsalehrer und tanzt mit allen.', gap: 'profesor' },
      { who: 'Ana', es: 'Mi hermana no tiene pareja hoy.', en: 'My sister has no partner today.', de: 'Meine Schwester hat heute keinen Partner.', gap: 'pareja' },
      { who: 'Carlos', es: '¡Qué bien! Pablo no tiene pareja.', en: 'Perfect! Pablo has no partner.', de: 'Wie schön! Pablo hat keine Partnerin.', gap: 'tiene' },
    ],
    changes: [
      { task: { en: 'Introduce your brother.', de: 'Stell deinen Bruder vor.' }, from: 'Esta es mi hermana.', to: ['Este es mi hermano.'] },
      { task: { en: 'Say it about several friends.', de: 'Sag es über mehrere Freunde.' }, from: 'Mi amigo es simpático.', to: ['Mis amigos son simpáticos.'] },
      { task: { en: 'Say it about a woman.', de: 'Sag es über eine Frau.' }, from: 'Es un hombre muy alto.', to: ['Es una mujer muy alta.'] },
      { task: { en: 'Ask a friend the same thing.', de: 'Frag einen Freund dasselbe.' }, from: 'Tengo una hermana.', to: ['¿Tienes una hermana?', '¿Tienes hermanas?'] },
      { task: { en: 'Say it about her (ella).', de: 'Sag es über sie (ella).' }, from: 'Tengo un hijo.', to: ['Ella tiene un hijo.', 'Tiene un hijo.'] },
      { task: { en: 'She is your teacher, not mine (tú).', de: 'Sie ist deine Lehrerin, nicht meine (tú).' }, from: 'Es mi profesora.', to: ['Es tu profesora.'] },
    ],
    writing: {
      prompt: {
        en: 'Write five or six sentences about your family or your friends.',
        de: 'Schreibe fünf oder sechs Sätze über deine Familie oder deine Freunde.',
      },
      points: [
        { en: 'Say where your family is from.', de: 'Sag, woher deine Familie kommt.' },
        { en: 'Say whether you have brothers and sisters.', de: 'Sag, ob du Geschwister hast.' },
        { en: 'Give the name of one person.', de: 'Nenne den Namen einer Person.' },
        { en: 'Describe one or two people.', de: 'Beschreibe eine oder zwei Personen.' },
        { en: 'End with a question.', de: 'Schließe mit einer Frage.' },
      ],
      model: 'Mi familia es de Alemania. Tengo un hermano y una hermana. Mi hermano se llama Pablo y es muy alto. Mi hermana es muy simpática y divertida. Mis padres están en Berlín. ¿Y tú, tienes hermanos?',
      checklist: [
        { en: 'mi, tu, su before one thing or person; mis, tus, sus before several', de: 'mi, tu, su vor einer Sache oder Person; mis, tus, sus vor mehreren' },
        { en: 'the describing word follows the person: alto, alta, altos, altas', de: 'das beschreibende Wort richtet sich nach der Person: alto, alta, altos, altas' },
        { en: 'tengo, tienes, tiene', de: 'tengo, tienes, tiene' },
        { en: 'este es for a man, esta es for a woman', de: 'este es für einen Mann, esta es für eine Frau' },
        { en: 'accents: simpático, están; tu (your) without accent, tú (you) with', de: 'Akzente: simpático, están; tu (dein) ohne Akzent, tú (du) mit' },
      ],
    },
  },
  {
    id: 't-what-do-you-do', level: 6, title: 'What do you do?',
    intro: {
      en: 'Pablo and Lucía take a break during a party and talk about work and free time.',
      de: 'Pablo und Lucía machen auf einer Party eine Pause und reden über Arbeit und Freizeit.',
    },
    lines: [
      { who: 'Pablo', es: 'Lucía, ¿en qué trabajas?', en: 'Lucía, what do you do for work?', de: 'Lucía, was machst du beruflich?', gap: 'trabajas' },
      { who: 'Lucía', es: 'Trabajo en una oficina, en una empresa alemana. ¿Y tú?', en: 'I work in an office, at a German company. And you?', de: 'Ich arbeite in einem Büro, in einer deutschen Firma. Und du?', gap: 'oficina' },
      { who: 'Pablo', es: 'Soy estudiante. Estudio en la universidad.', en: 'I am a student. I study at university.', de: 'Ich bin Student. Ich studiere an der Universität.', gap: 'estudiante' },
      { who: 'Lucía', es: '¡Qué bien! ¿Qué estudias?', en: 'How nice! What do you study?', de: 'Wie schön! Was studierst du?', gap: 'estudias' },
      { who: 'Pablo', es: 'Estudio música. Me encanta cantar.', en: 'I study music. I love singing.', de: 'Ich studiere Musik. Ich singe sehr gern.', gap: 'cantar' },
      { who: 'Lucía', es: 'Yo nunca canto. Pero en mi tiempo libre bailo mucho.', en: 'I never sing. But in my free time I dance a lot.', de: 'Ich singe nie. Aber in meiner Freizeit tanze ich viel.', gap: 'nunca' },
      { who: 'Pablo', es: '¿Desde hace cuánto tiempo bailas salsa?', en: 'How long have you been dancing salsa?', de: 'Seit wann tanzt du Salsa?', gap: 'tiempo' },
      { who: 'Lucía', es: 'Desde hace tres años. Tomo clases los martes y los jueves.', en: 'For three years. I take classes on Tuesdays and Thursdays.', de: 'Seit drei Jahren. Ich nehme dienstags und donnerstags Unterricht.', gap: 'años' },
      { who: 'Pablo', es: '¿Y por qué estudias español?', en: 'And why are you studying Spanish?', de: 'Und warum lernst du Spanisch?', gap: 'estudias' },
      { who: 'Lucía', es: 'Porque mis amigos hablan español. Practico con todos.', en: 'Because my friends speak Spanish. I practise with all of them.', de: 'Weil meine Freunde Spanisch sprechen. Ich übe mit allen.', gap: 'Porque' },
      { who: 'Pablo', es: '¿Trabajas el fin de semana?', en: 'Do you work at the weekend?', de: 'Arbeitest du am Wochenende?', gap: 'semana' },
      { who: 'Lucía', es: 'No, nunca. El fin de semana descanso, cocino y a veces viajo.', en: 'No, never. At the weekend I rest, cook and sometimes travel.', de: 'Nein, nie. Am Wochenende ruhe ich mich aus, koche und reise manchmal.', gap: 'descanso' },
    ],
    changes: [
      { task: { en: 'Say it about him (él).', de: 'Sag es über ihn (él).' }, from: 'Trabajo en una oficina.', to: ['Él trabaja en una oficina.', 'Trabaja en una oficina.'] },
      { task: { en: 'Say it about us (nosotros).', de: 'Sag es über uns (nosotros).' }, from: 'Estudio español.', to: ['Nosotros estudiamos español.', 'Estudiamos español.', 'Nosotras estudiamos español.'] },
      { task: { en: 'Ask a friend the same thing.', de: 'Frag einen Freund dasselbe.' }, from: 'Viajo mucho.', to: ['¿Viajas mucho?'] },
      { task: { en: 'Say that you never do it.', de: 'Sag, dass du es nie tust.' }, from: 'Siempre canto en casa.', to: ['Nunca canto en casa.', 'No canto nunca en casa.'] },
      { task: { en: 'Add that you have done it for two years.', de: 'Ergänze, dass du es seit zwei Jahren tust.' }, from: 'Bailo salsa.', to: ['Bailo salsa desde hace dos años.', 'Desde hace dos años bailo salsa.'] },
      { task: { en: 'Say it about them (ellos).', de: 'Sag es über sie (ellos).' }, from: 'Hablo dos idiomas.', to: ['Ellos hablan dos idiomas.', 'Hablan dos idiomas.', 'Ellas hablan dos idiomas.'] },
    ],
    writing: {
      prompt: {
        en: 'Write five or six sentences about what you do: your work or studies, your free time, and why you are learning Spanish.',
        de: 'Schreibe fünf oder sechs Sätze darüber, was du machst: Arbeit oder Studium, Freizeit, und warum du Spanisch lernst.',
      },
      points: [
        { en: 'Say where you work or what you study.', de: 'Sag, wo du arbeitest oder was du studierst.' },
        { en: 'Say how long you have been dancing.', de: 'Sag, seit wann du tanzt.' },
        { en: 'Say what you do in your free time.', de: 'Sag, was du in deiner Freizeit machst.' },
        { en: 'Use siempre, a veces or nunca once.', de: 'Verwende einmal siempre, a veces oder nunca.' },
        { en: 'Say why you are learning Spanish.', de: 'Sag, warum du Spanisch lernst.' },
      ],
      model: 'Trabajo en una oficina en Berlín. Bailo salsa desde hace dos años y tomo clases los martes. En mi tiempo libre escucho música y a veces cocino con mis amigos. El fin de semana siempre descanso. Estudio español porque mis amigos hablan español.',
      checklist: [
        { en: 'verb endings: -o for yo, -as for tú, -a for él and ella', de: 'Verbendungen: -o für yo, -as für tú, -a für él und ella' },
        { en: 'a job without un or una: soy estudiante', de: 'ein Beruf ohne un oder una: soy estudiante' },
        { en: 'desde hace + time, with the verb in the present', de: 'desde hace + Zeitangabe, mit dem Verb in der Gegenwart' },
        { en: 'por qué in the question, porque in the answer', de: 'por qué in der Frage, porque in der Antwort' },
        { en: 'siempre and nunca before the verb', de: 'siempre und nunca vor dem Verb' },
      ],
    },
  },
  {
    id: 't-my-day', level: 7, title: 'My day',
    intro: {
      en: 'Ana asks Carlos what a normal day looks like for him.',
      de: 'Ana fragt Carlos, wie ein normaler Tag bei ihm aussieht.',
    },
    lines: [
      { who: 'Ana', es: 'Carlos, ¿qué haces por la mañana?', en: 'Carlos, what do you do in the morning?', de: 'Carlos, was machst du morgens?', gap: 'haces' },
      { who: 'Carlos', es: 'Me levanto temprano, a las seis. Desayuno en casa y tomo un café.', en: 'I get up early, at six. I have breakfast at home and have a coffee.', de: 'Ich stehe früh auf, um sechs. Ich frühstücke zu Hause und trinke einen Kaffee.', gap: 'temprano' },
      { who: 'Ana', es: '¡A las seis! Yo me levanto a las ocho. ¿Y después?', en: 'At six! I get up at eight. And then?', de: 'Um sechs! Ich stehe um acht auf. Und danach?', gap: 'después' },
      { who: 'Carlos', es: 'Después trabajo en la oficina. Normalmente como a la una.', en: 'Then I work at the office. I usually eat at one.', de: 'Danach arbeite ich im Büro. Normalerweise esse ich um eins.', gap: 'como' },
      { who: 'Ana', es: '¿Y qué haces por la tarde?', en: 'And what do you do in the afternoon?', de: 'Und was machst du nachmittags?', gap: 'tarde' },
      { who: 'Carlos', es: 'Llego a casa a las cinco. Leo un libro o hago deporte.', en: 'I get home at five. I read a book or do sport.', de: 'Ich komme um fünf nach Hause. Ich lese ein Buch oder mache Sport.', gap: 'Llego' },
      { who: 'Ana', es: '¿Cuándo tienes clase de salsa?', en: 'When do you have salsa class?', de: 'Wann hast du Salsakurs?', gap: 'clase' },
      { who: 'Carlos', es: 'Dos veces a la semana, los martes y los jueves por la noche.', en: 'Twice a week, on Tuesday and Thursday evenings.', de: 'Zweimal pro Woche, dienstags und donnerstags abends.', gap: 'veces' },
      { who: 'Ana', es: 'Yo bailo todos los días. ¿Y a qué hora cenas?', en: 'I dance every day. And what time do you have dinner?', de: 'Ich tanze jeden Tag. Und um wie viel Uhr isst du zu Abend?', gap: 'cenas' },
      { who: 'Carlos', es: 'Ceno tarde, a las nueve. Después veo una película.', en: 'I have dinner late, at nine. Afterwards I watch a film.', de: 'Ich esse spät zu Abend, um neun. Danach schaue ich einen Film.', gap: 'película' },
      { who: 'Ana', es: '¿Y duermes bien?', en: 'And do you sleep well?', de: 'Und schläfst du gut?', gap: 'duermes' },
      { who: 'Carlos', es: 'Sí, duermo siete horas. Pero los lunes siempre tengo sueño.', en: 'Yes, I sleep seven hours. But on Mondays I am always sleepy.', de: 'Ja, ich schlafe sieben Stunden. Aber montags bin ich immer müde.', gap: 'sueño' },
    ],
    changes: [
      { task: { en: 'Say it about her (ella).', de: 'Sag es über sie (ella).' }, from: 'Como en casa.', to: ['Ella come en casa.', 'Come en casa.'] },
      { task: { en: 'Say it about us (nosotros).', de: 'Sag es über uns (nosotros).' }, from: 'Vivo en Alemania.', to: ['Nosotros vivimos en Alemania.', 'Vivimos en Alemania.', 'Nosotras vivimos en Alemania.'] },
      { task: { en: 'Ask a friend the same thing.', de: 'Frag einen Freund dasselbe.' }, from: 'Duermo ocho horas.', to: ['¿Duermes ocho horas?'] },
      { task: { en: 'Say it for the evening.', de: 'Sag es für den Abend.' }, from: 'Por la mañana leo un libro.', to: ['Por la noche leo un libro.'] },
      { task: { en: 'Add that you do it twice a week.', de: 'Ergänze, dass du es zweimal pro Woche tust.' }, from: 'Hago deporte.', to: ['Hago deporte dos veces a la semana.', 'Dos veces a la semana hago deporte.'] },
      { task: { en: 'Say it about him (él).', de: 'Sag es über ihn (él).' }, from: 'Hago deporte todos los días.', to: ['Él hace deporte todos los días.', 'Hace deporte todos los días.'] },
    ],
    writing: {
      prompt: {
        en: 'Describe a normal day of yours in six to eight sentences.',
        de: 'Beschreibe einen normalen Tag von dir in sechs bis acht Sätzen.',
      },
      points: [
        { en: 'Say when you get up.', de: 'Sag, wann du aufstehst.' },
        { en: 'Say what you do in the morning and in the afternoon.', de: 'Sag, was du morgens und nachmittags machst.' },
        { en: 'Say when and where you eat.', de: 'Sag, wann und wo du isst.' },
        { en: 'Say what you do in the evening.', de: 'Sag, was du abends machst.' },
        { en: 'Say how often you dance.', de: 'Sag, wie oft du tanzt.' },
      ],
      model: 'Normalmente me levanto a las siete. Desayuno en casa y tomo un café. Por la mañana trabajo en la oficina. Como a la una con mis amigos. Llego a casa a las seis y descanso un poco. Por la noche ceno y leo un libro. Bailo salsa dos veces a la semana, los martes y los viernes.',
      checklist: [
        { en: 'verbs on -er and -ir: como, comes, come; vivo, vives, vive', de: 'Verben auf -er und -ir: como, comes, come; vivo, vives, vive' },
        { en: 'irregular yo forms: hago, veo, tengo', de: 'unregelmäßige yo-Formen: hago, veo, tengo' },
        { en: 'duermo with ue, empieza with ie', de: 'duermo mit ue, empieza mit ie' },
        { en: 'a las + hour, but a la una', de: 'a las + Stunde, aber a la una' },
        { en: 'por la mañana, por la tarde, por la noche', de: 'por la mañana, por la tarde, por la noche' },
        { en: 'una vez, dos veces a la semana', de: 'una vez, dos veces a la semana' },
      ],
    },
  },
];
