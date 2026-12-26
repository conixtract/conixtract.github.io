/* SENTENCES for listening, building and practice.

   A sentence is only offered once every word in it has been introduced. The site
   works that out from the text, using the words and their forms in words.js, so a
   sentence needs no level. Run  node language-tool/tools/check-content.mjs
   after editing to find sentences with words the vocabulary does not contain.

   en, de   translations; the first one is shown, all are accepted as answers */

/* Names and words that may appear in sentences without being vocabulary. */
export const names = ['Ana', 'Pablo', 'Lucía', 'Carlos', 'Berlín', 'Cuba', 'Colombia', 'México', 'Bogotá', 'bachata'];

export const sentences = [
  // ── usable in level 1 ────────────────────────────────────────────────────
  { id: 's-hola-que-tal', es: 'Hola, ¿qué tal?', en: ['Hello, how\'s it going?', 'Hello, how is it going?', 'Hello, how are you?', 'Hi, how\'s it going?', 'Hi, how are you?'], de: ['Hallo, wie geht\'s?'] },
  { id: 's-muy-bien-gracias', es: 'Muy bien, gracias.', en: ['Very well, thank you.', 'Very well, thanks.', 'Very good, thank you.', 'Very good, thanks.'], de: ['Sehr gut, danke.'] },
  { id: 's-bien-y-tu', es: 'Bien, ¿y tú?', en: ['Fine, and you?', 'Good, and you?', 'Well, and you?'], de: ['Gut, und du?'] },
  { id: 's-me-llamo-ana', es: 'Hola, me llamo Ana.', en: ['Hello, my name is Ana.', 'Hi, my name is Ana.', 'Hello, I am called Ana.'], de: ['Hallo, ich heiße Ana.'] },
  { id: 's-me-llamo-pablo', es: 'Me llamo Pablo, ¿y tú?', en: ['My name is Pablo, and you?', 'I am called Pablo, and you?'], de: ['Ich heiße Pablo, und du?'] },
  { id: 's-encantada-pablo', es: 'Encantada, Pablo.', en: ['Delighted to meet you, Pablo.', 'Pleased to meet you, Pablo.', 'Nice to meet you, Pablo.'], de: ['Sehr erfreut, Pablo.', 'Freut mich, Pablo.'] },
  { id: 's-buenos-dias-lucia', es: 'Buenos días, Lucía.', en: ['Good morning, Lucía.'], de: ['Guten Morgen, Lucía.', 'Guten Tag, Lucía.'] },
  { id: 's-buenas-tardes', es: 'Buenas tardes, ¿qué tal?', en: ['Good afternoon, how\'s it going?', 'Good afternoon, how is it going?', 'Good afternoon, how are you?'], de: ['Guten Tag, wie geht\'s?'] },
  { id: 's-buenas-noches-manana', es: 'Buenas noches y hasta mañana.', en: ['Good night and see you tomorrow.'], de: ['Gute Nacht und bis morgen.'] },
  { id: 's-adios-hasta-luego', es: 'Adiós, hasta luego.', en: ['Goodbye, see you later.', 'Bye, see you later.'], de: ['Tschüss, bis später.', 'Auf Wiedersehen, bis später.', 'Tschüss, bis dann.'] },
  { id: 's-si-claro', es: 'Sí, claro.', en: ['Yes, of course.', 'Yes, sure.'], de: ['Ja, klar.', 'Ja, natürlich.'] },
  { id: 's-no-gracias', es: 'No, gracias.', en: ['No, thank you.', 'No, thanks.'], de: ['Nein, danke.'] },
  { id: 's-si-por-favor', es: 'Sí, por favor.', en: ['Yes, please.'], de: ['Ja, bitte.'] },
  { id: 's-hola-bailamos', es: 'Hola, ¿bailamos?', en: ['Hello, shall we dance?', 'Hi, shall we dance?'], de: ['Hallo, wollen wir tanzen?'] },
  { id: 's-de-nada-amigo', es: 'De nada, amigo.', en: ['You\'re welcome, my friend.', 'You are welcome, friend.'], de: ['Gern geschehen, mein Freund.', 'Gern geschehen, Freund.'] },
  { id: 's-perdon-como-te-llamas', es: 'Perdón, ¿cómo te llamas?', en: ['Excuse me, what\'s your name?', 'Excuse me, what is your name?', 'Sorry, what\'s your name?', 'Sorry, what is your name?'], de: ['Entschuldigung, wie heißt du?'] },
  { id: 's-esta-bien-hasta-manana', es: 'Está bien, hasta mañana.', en: ['OK, see you tomorrow.', 'Okay, see you tomorrow.', 'All right, see you tomorrow.'], de: ['Okay, bis morgen.', 'In Ordnung, bis morgen.'] },
  { id: 's-yo-me-llamo-carlos', es: 'Yo me llamo Carlos.', en: ['My name is Carlos.', 'I am called Carlos.'], de: ['Ich heiße Carlos.'] },
  { id: 's-muchas-gracias-ana', es: 'Muchas gracias, Ana.', en: ['Thank you very much, Ana.', 'Thanks a lot, Ana.', 'Many thanks, Ana.'], de: ['Vielen Dank, Ana.'] },
  { id: 's-chao-hasta-luego', es: 'Chao, hasta luego.', en: ['Bye, see you later.'], de: ['Tschüss, bis später.', 'Tschüss, bis dann.'] },
  { id: 's-mucho-gusto-ana', es: 'Mucho gusto, Ana.', en: ['Nice to meet you, Ana.'], de: ['Freut mich, Ana.'] },
  { id: 's-hola-amiga', es: 'Hola, amiga, ¿qué tal?', en: ['Hello, my friend, how\'s it going?', 'Hello, my friend, how are you?', 'Hi, my friend, how\'s it going?', 'Hi, my friend, how are you?'], de: ['Hallo, meine Freundin, wie geht\'s?', 'Hallo, Freundin, wie geht\'s?'] },

  // ── usable in level 2 ────────────────────────────────────────────────────
  { id: 's-soy-de-alemania', es: 'Soy de Alemania.', en: ['I am from Germany.', 'I come from Germany.'], de: ['Ich bin aus Deutschland.', 'Ich komme aus Deutschland.'] },
  { id: 's-soy-aleman', es: 'Soy alemán.', en: ['I am German.'], de: ['Ich bin Deutscher.', 'Ich bin deutsch.'] },
  { id: 's-lucia-alemana', es: 'Lucía es alemana.', en: ['Lucía is German.'], de: ['Lucía ist Deutsche.', 'Lucía ist deutsch.'] },
  { id: 's-ana-de-espana', es: 'Ana es de España.', en: ['Ana is from Spain.', 'Ana comes from Spain.'], de: ['Ana ist aus Spanien.', 'Ana kommt aus Spanien.'] },
  { id: 's-ella-espanola', es: 'Ella es española.', en: ['She is Spanish.'], de: ['Sie ist Spanierin.', 'Sie ist spanisch.'] },
  { id: 's-el-de-bogota', es: 'Él es de Bogotá.', en: ['He is from Bogotá.', 'He comes from Bogotá.'], de: ['Er ist aus Bogotá.', 'Er kommt aus Bogotá.'] },
  { id: 's-carlos-de-colombia', es: 'Carlos es de Colombia.', en: ['Carlos is from Colombia.', 'Carlos comes from Colombia.'], de: ['Carlos ist aus Kolumbien.', 'Carlos kommt aus Kolumbien.'] },
  { id: 's-eres-de-mexico', es: '¿Eres de México?', en: ['Are you from Mexico?'], de: ['Bist du aus Mexiko?', 'Kommst du aus Mexiko?'] },
  { id: 's-de-donde-es-carlos', es: '¿De dónde es Carlos?', en: ['Where is Carlos from?', 'Where does Carlos come from?'], de: ['Woher kommt Carlos?', 'Woher ist Carlos?'] },
  { id: 's-y-tu-de-donde', es: '¿Y tú, de dónde eres?', en: ['And you, where are you from?', 'And where are you from?'], de: ['Und du, woher kommst du?', 'Und woher kommst du?'] },
  { id: 's-eres-de-aqui', es: '¿Eres de aquí?', en: ['Are you from here?'], de: ['Bist du von hier?', 'Kommst du von hier?'] },
  { id: 's-no-soy-de-aqui', es: 'No, no soy de aquí.', en: ['No, I am not from here.'], de: ['Nein, ich bin nicht von hier.', 'Nein, ich komme nicht von hier.'] },
  { id: 's-vivo-en-berlin', es: 'Vivo en Berlín.', en: ['I live in Berlin.'], de: ['Ich wohne in Berlin.', 'Ich lebe in Berlin.'] },
  { id: 's-alemania-pero-espana', es: 'Soy de Alemania, pero vivo en España.', en: ['I am from Germany, but I live in Spain.'], de: ['Ich bin aus Deutschland, aber ich wohne in Spanien.', 'Ich komme aus Deutschland, aber ich wohne in Spanien.', 'Ich bin aus Deutschland, aber ich lebe in Spanien.', 'Ich komme aus Deutschland, aber ich lebe in Spanien.'] },
  { id: 's-yo-tambien-alemania', es: 'Yo también soy de Alemania.', en: ['I am from Germany too.', 'I am also from Germany.', 'I am from Germany as well.'], de: ['Ich bin auch aus Deutschland.', 'Ich komme auch aus Deutschland.'] },
  { id: 's-hablas-ingles', es: '¿Hablas inglés?', en: ['Do you speak English?'], de: ['Sprichst du Englisch?'] },
  { id: 's-hablo-aleman-espanol', es: 'Hablo alemán y español.', en: ['I speak German and Spanish.'], de: ['Ich spreche Deutsch und Spanisch.'] },
  { id: 's-hablo-un-poco', es: 'Hablo un poco de español.', en: ['I speak a little Spanish.', 'I speak a bit of Spanish.', 'I speak a little bit of Spanish.'], de: ['Ich spreche ein bisschen Spanisch.', 'Ich spreche ein wenig Spanisch.'] },
  { id: 's-el-tambien-habla', es: 'Él también habla alemán.', en: ['He speaks German too.', 'He also speaks German.', 'He speaks German as well.'], de: ['Er spricht auch Deutsch.'] },
  { id: 's-hola-aprendiendo', es: 'Hola, estoy aprendiendo español.', en: ['Hello, I am learning Spanish.', 'Hi, I am learning Spanish.'], de: ['Hallo, ich lerne gerade Spanisch.', 'Hallo, ich lerne Spanisch.'] },
  { id: 's-no-entiendo-lo-siento', es: 'No entiendo, lo siento.', en: ['I don\'t understand, I am sorry.', 'I don\'t understand, sorry.'], de: ['Ich verstehe nicht, tut mir leid.', 'Ich verstehe nicht, es tut mir leid.'] },
  { id: 's-puedes-repetir-por-favor', es: '¿Puedes repetir, por favor?', en: ['Can you repeat that, please?', 'Can you repeat, please?', 'Could you repeat that, please?', 'Can you say that again, please?'], de: ['Kannst du das bitte wiederholen?', 'Kannst du das wiederholen, bitte?'] },
  { id: 's-otra-vez-por-favor', es: 'Otra vez, por favor.', en: ['Again, please.', 'Once more, please.', 'One more time, please.'], de: ['Noch einmal, bitte.', 'Nochmal, bitte.'] },
  { id: 's-mas-despacio-por-favor', es: 'Más despacio, por favor.', en: ['More slowly, please.', 'Slower, please.'], de: ['Langsamer, bitte.'] },
  { id: 's-como-se-dice-gracias', es: '¿Cómo se dice "gracias" en alemán?', en: ['How do you say "gracias" in German?'], de: ['Wie sagt man „gracias“ auf Deutsch?'] },
  { id: 's-que-significa-claro', es: '¿Qué significa "claro"?', en: ['What does "claro" mean?'], de: ['Was bedeutet „claro“?'] },
  { id: 's-quien-es-ella', es: '¿Quién es ella?', en: ['Who is she?'], de: ['Wer ist sie?'] },
  { id: 's-es-ana-de-cuba', es: 'Es Ana, es de Cuba.', en: ['It is Ana, she is from Cuba.', 'That is Ana, she is from Cuba.', 'She is Ana, she is from Cuba.'], de: ['Das ist Ana, sie ist aus Kuba.', 'Das ist Ana, sie kommt aus Kuba.'] },

  // ── usable in level 3 ────────────────────────────────────────────────────
  { id: 's-ana-como-estas', es: 'Hola, Ana, ¿cómo estás?', en: ['Hello, Ana, how are you?', 'Hi, Ana, how are you?'], de: ['Hallo, Ana, wie geht es dir?', 'Hallo, Ana, wie geht\'s dir?', 'Hallo, Ana, wie geht\'s?'] },
  { id: 's-estoy-bien-gracias', es: 'Estoy bien, gracias.', en: ['I am fine, thank you.', 'I am fine, thanks.', 'I am well, thank you.', 'I am well, thanks.', 'I am good, thank you.', 'I am good, thanks.'], de: ['Mir geht es gut, danke.', 'Mir geht\'s gut, danke.', 'Es geht mir gut, danke.'] },
  { id: 's-estoy-muy-cansado', es: 'Estoy muy cansado.', en: ['I am very tired.'], de: ['Ich bin sehr müde.'] },
  { id: 's-un-poco-cansada', es: 'Estoy un poco cansada.', en: ['I am a little tired.', 'I am a bit tired.', 'I am a little bit tired.'], de: ['Ich bin ein bisschen müde.', 'Ich bin ein wenig müde.'] },
  { id: 's-estas-cansado', es: '¿Estás cansado?', en: ['Are you tired?'], de: ['Bist du müde?'] },
  { id: 's-hoy-muy-contento', es: 'Hoy estoy muy contento.', en: ['I am very happy today.', 'Today I am very happy.', 'I am very glad today.'], de: ['Heute bin ich sehr froh.', 'Ich bin heute sehr froh.', 'Heute bin ich sehr zufrieden.', 'Ich bin heute sehr zufrieden.', 'Heute bin ich sehr glücklich.'] },
  { id: 's-ella-contenta', es: 'Ella está contenta.', en: ['She is happy.', 'She is glad.', 'She is pleased.'], de: ['Sie ist froh.', 'Sie ist zufrieden.', 'Sie ist glücklich.'] },
  { id: 's-el-esta-aqui', es: 'Él está aquí.', en: ['He is here.'], de: ['Er ist hier.'] },
  { id: 's-mas-o-menos-y-tu', es: 'Más o menos, ¿y tú?', en: ['More or less, and you?', 'So-so, and you?'], de: ['Mehr oder weniger, und du?', 'So lala, und du?', 'Geht so, und du?'] },
  { id: 's-hoy-estoy-regular', es: 'Hoy estoy regular.', en: ['I am so-so today.', 'Today I am so-so.', 'I am not great today.'], de: ['Heute geht es mir so lala.', 'Mir geht es heute so lala.', 'Heute geht es mir mittelmäßig.'] },
  { id: 's-me-gusta-la-musica', es: 'Me gusta la música.', en: ['I like the music.', 'I like music.'], de: ['Ich mag die Musik.', 'Ich mag Musik.', 'Mir gefällt die Musik.'] },
  { id: 's-me-gusta-mucho-cancion', es: 'Me gusta mucho esta canción.', en: ['I like this song a lot.', 'I really like this song.', 'I like this song very much.'], de: ['Ich mag dieses Lied sehr.', 'Mir gefällt dieses Lied sehr.', 'Dieses Lied gefällt mir sehr.'] },
  { id: 's-no-me-gusta-cancion', es: 'No me gusta esta canción.', en: ['I don\'t like this song.'], de: ['Ich mag dieses Lied nicht.', 'Dieses Lied gefällt mir nicht.', 'Mir gefällt dieses Lied nicht.'] },
  { id: 's-te-gusta-la-salsa', es: '¿Te gusta la salsa?', en: ['Do you like salsa?'], de: ['Magst du Salsa?', 'Gefällt dir Salsa?'] },
  { id: 's-si-me-encanta', es: 'Sí, me encanta.', en: ['Yes, I love it.'], de: ['Ja, ich liebe es.', 'Ja, ich liebe sie.', 'Ja, ich finde es toll.'] },
  { id: 's-me-encanta-bailar', es: 'Me encanta bailar.', en: ['I love dancing.', 'I love to dance.'], de: ['Ich liebe es zu tanzen.', 'Ich tanze sehr gern.', 'Ich liebe Tanzen.'] },
  { id: 's-te-gusta-bailar', es: '¿Te gusta bailar?', en: ['Do you like dancing?', 'Do you like to dance?'], de: ['Tanzt du gern?', 'Magst du tanzen?'] },
  { id: 's-bailas-muy-bien', es: 'Bailas muy bien.', en: ['You dance very well.'], de: ['Du tanzt sehr gut.'] },
  { id: 's-que-bien-bailas', es: '¡Qué bien bailas!', en: ['How well you dance!', 'You dance so well!'], de: ['Wie gut du tanzt!', 'Du tanzt so gut!'] },
  { id: 's-esta-noche-bailo', es: 'Esta noche bailo salsa.', en: ['Tonight I am dancing salsa.', 'I am dancing salsa tonight.', 'Tonight I dance salsa.'], de: ['Heute Abend tanze ich Salsa.', 'Ich tanze heute Abend Salsa.'] },
  { id: 's-salsa-o-bachata', es: '¿Salsa o bachata?', en: ['Salsa or bachata?'], de: ['Salsa oder Bachata?'] },
  { id: 's-la-fiesta-es-genial', es: 'La fiesta es genial.', en: ['The party is great.', 'The party is brilliant.', 'The party is awesome.'], de: ['Die Party ist toll.', 'Die Party ist super.', 'Die Party ist genial.'] },
  { id: 's-donde-es-la-fiesta', es: '¿Dónde es la fiesta?', en: ['Where is the party?'], de: ['Wo ist die Party?'] },
  { id: 's-la-musica-es-buena', es: 'La música es muy buena.', en: ['The music is very good.'], de: ['Die Musik ist sehr gut.'] },
  { id: 's-cancion-muy-bonita', es: 'Es una canción muy bonita.', en: ['It is a very pretty song.', 'It is a very nice song.', 'It is a very beautiful song.', 'It is a very lovely song.'], de: ['Das ist ein sehr schönes Lied.', 'Es ist ein sehr schönes Lied.'] },
  { id: 's-cancion-bonita-verdad', es: 'La canción es bonita, ¿verdad?', en: ['The song is pretty, isn\'t it?', 'The song is nice, isn\'t it?', 'The song is beautiful, isn\'t it?', 'The song is pretty, right?', 'The song is nice, right?', 'The song is beautiful, right?'], de: ['Das Lied ist schön, oder?', 'Das Lied ist schön, nicht wahr?'] },
  { id: 's-que-es-esta-musica', es: '¿Qué es esta música?', en: ['What is this music?'], de: ['Was ist das für Musik?', 'Was ist diese Musik?'] },
  { id: 's-hoy-buen-dia', es: 'Hoy es un buen día.', en: ['Today is a good day.'], de: ['Heute ist ein guter Tag.'] },
  { id: 's-un-amigo-de-ana', es: 'Es un amigo de Ana.', en: ['He is a friend of Ana.', 'He is a friend of Ana\'s.', 'It is a friend of Ana.', 'That is a friend of Ana.'], de: ['Er ist ein Freund von Ana.', 'Das ist ein Freund von Ana.'] },
  { id: 's-fiesta-pero-cansado', es: 'Me gusta la fiesta, pero estoy cansado.', en: ['I like the party, but I am tired.'], de: ['Ich mag die Party, aber ich bin müde.', 'Mir gefällt die Party, aber ich bin müde.'] },
];
