# Curriculum and learning method

Working document for how the Spanish course should teach and in which order. Findings,
ideas and decisions from the chat are collected here. Tasks that follow from them go to
`TODO.md`.

## What is settled

- Complete beginner, no prior knowledge.
- German native speaker, fluent in English. Learns and practises through English, because
  it is closer to Spanish. German is available behind toggles.
- **Goal: general Spanish for speaking, not school Spanish and not dance Spanish.** The
  learner dances salsa in a community in Germany where almost everyone speaks Spanish, and
  most festivals and online workshops are in Spanish. That community is where the Spanish
  gets applied and practised. Dance vocabulary stays a small part of the content.
- **Latin American Spanish**, in a neutral form that is not tied to one country: c and z
  sound like s, a group is addressed with ustedes, one person with tú. Regional slang is
  left out. Spain's forms (vosotros, the th-sound) are only explained for recognising them.
- **Self-paced.** About 5 hours a week is the aim, but nothing may depend on a timetable.
  Progress follows whatever pace works.
- **Dance:** mainly Cuban salsa (son, rumba, afro, casino), also bachata and LA/NY style.
  Relevant for the practice situations and a small set of dance words.
- **The pace adapts by itself**, and the level can also go down when too much of the
  previous level is missed.
- **Speaking aloud is possible about 20 percent of the time** (at home). The rest is
  practice on the go.
- **The site stands alone.** No outside material is part of the plan. Songs, videos and
  films come on top as the learner likes.
- The course is divided into levels. Each level unlocks new vocabulary and grammar, with
  increasing difficulty, once certain requirements are met.
- Daily exercises are the core: grammar and vocabulary exercises, new words, repetition.
- Sentences only use words that are already known.
- Typing is for serious practice, multiple choice for easy repetition.

## What the site can do

- No server: everything runs in the browser, and progress is stored per device.
- Audio comes from the Spanish voice of the device. Quality differs, and some devices have
  none. Devices usually offer several Spanish voices (Spain, Mexico, United States). The site
  picks a Latin American one if there is one.
- Answers can only be checked against accepted answers stored in the content.
- Spoken answers cannot be checked reliably, see finding 15. The dependable way is: say it
  aloud, reveal the answer, rate yourself.
- The device voice is the only audio the site has: one synthetic voice, no real speakers.
- Saved for each word and phrase: when it was met, its place on the review ladder, the next
  review day, on how many days it was recalled, and whether it is learned.
- Content so far: levels 1 to 17 with 513 words and phrases, 788 sentences, 70 grammar
  topics and 34 conversations for focused practice.

## Built so far

State of 2027-01-02. Levels 1 to 17 are written, which is all of part 1, and the session system below is live.

**Works as described under "Method":** sessions without a calendar, reviews first, the two
switches, the exercise types review, new, listen, build and fluency, the rules for
progress including the level check and stepping back, and a mission per level.

**Details settled while building**, all to be tuned in use:

- Only the first typed or spoken recall of an item on a day changes its state. Later
  ones on the same day are practice. This is what "on three different days" needs.
- The day an item is introduced counts, if its first recall in that session is right.
  An item can therefore be learned after four days at the earliest: day 0, 1 and 4.
- After a wrong answer an item keeps one of its three days and is asked again a few
  steps later in the same session.
- A session has at most 20 reviews. Five new items are offered while no more than ten
  reviews are due. Then three listening tasks, two sentences to build and a fluency part.
- With listening on: hear it and choose the meaning, and one dictation. With listening
  off, the same sentences are read.
- Building means putting word tiles in order. In speaking mode the sentence is said aloud.
- Fluency is a timed round with five well-known items, or shadowing in speaking mode.
  It does not change the progress.
- The level check has ten tasks: six typed recalls, two meanings, two sentences to build.
  Eight right answers pass. It is always typed, never self-rated.
- In "Vocabulary practice", words typed into Spanish count like reviews. Multiple choice
  and translating from Spanish do not count.
- Sentences have no state of their own. They are material for listening and building.
- Phrases come with a word-by-word breakdown, see "Content types".
- Words with a masculine and a feminine form show both together, "el amigo / la amiga",
  and either form is accepted as an answer (requested by the learner). In dictation such
  a word is read out in one form only, and that form has to be typed. Sentences use each
  form in context: "Es un buen amigo", "Es una buena amiga".
- The phonetic spelling (IPA) is shown in the dictionary, when an item is introduced, next
  to Spanish that is read, and in the feedback after an answer. Never before the answer
  of a task where it would give the answer away. It is worked out from the spelling by
  rules, for words, phrases and sentences alike, in Latin American pronunciation.
- When the course changes, progress stays. Words added to an earlier level are offered
  as new items first. They do not count as faded: stepping back looks only at the words
  the learner has met, moving up at all words of the level. A level that is inserted
  before the learner's position has to be passed, and then the learner is back where
  they were.
- The debug box that used to be on the home page is gone (2026-12-27). Its tools (skip a
  day, learn the current level, make half of the previous level fade) remain in
  `js/progress.js` for the checks, without a button.

**Not built yet:** islands, a note field for the missions, the personal word
list, Latin American listening, and part 2.

## Method

Follows from the findings and the settled points.

### Sessions without a calendar

- A session is a short unit of about 10 to 15 minutes. Do as many as you like, whenever
  you like. No streaks, no daily targets, no deadlines.
- **Reviews come first.** New material is only offered when few reviews are due. This sets
  the pace by itself: with more time you move faster, and after a break you first get
  back what faded.
- After a long break the reviews are capped per session, weakest items first.
- The page is called "Daily exercises" for now. It always offers the next session and does
  not count days.

### Two switches: can I speak, can I listen?

Each session starts from two settings that are remembered:

| | Silent (most sessions) | Speaking (at home) |
|---|---|---|
| Produce | type the Spanish | say it aloud, reveal, rate yourself |
| Extra | | shadowing, islands, timed fluency rounds |

With listening off (no headphones), audio exercises are replaced by reading.
Speaking sessions put the exercises first that only work aloud, because that time is scarce.

Limit to be aware of: typing trains recalling words and forms. Pronunciation and speed
only come from the speaking sessions and from real conversations (finding 2).

### What a session contains

1. **Review:** due items by recall. See the English, produce the Spanish.
2. **New:** a short dialogue or a handful of phrases from one situation, with audio. Each
   new item is repeated a few times within the session (finding 5).
3. **Listen:** hear a sentence without seeing it, then type it or pick its meaning.
4. **Build:** make new sentences from known pieces. "You know quiero and bailar. How do you
   say: I want to dance with you?" (the idea from finding 13)
5. **Fluency:** a fast round with old material only.

### Content types

- **Words**, as now.
- **Phrases:** whole units tied to a situation, such as "¿Quieres bailar?" (finding 7).
  Every phrase is explained word by word: what each word means, which form of which word
  it is, and the phrase in Spanish word order ("not I-understand"). The learner wants to
  understand how a phrase is built and not memorise it as a block.
- **Dialogues:** short exchanges made of known words and phrases, for listening and reading.
  Many are set at a social, in a class or at a festival, with everyday language.
- **Grammar topics**, as now, chosen by leverage: structures that let you say much with
  few forms come first.
- **Islands:** the learner's own short texts about themselves (finding 8).

### Taking it to the dance floor

Each level ends with a small **mission** for real life, for example: ask two people where
they are from. A note field collects what you wanted to say and could not. No dates attached.

### Rules for progress

The learner likes the adaptive approach. The numbers are starting values, to be tuned
while testing. They are constants in `language-tool/js/schedule.js`.

- **Item states:** new, learning, learned. An item becomes learned once it was recalled
  correctly, typed or spoken, on three different days, in levels 1 to 3 on two. The
  learning day changes at 4 in the morning, so a night lies between two such recalls. Multiple choice does not count.
  A learned item that is answered wrong goes back to learning.
- **Review timing:** a fixed ladder of growing gaps (1, 3, 7, 16, 35 days, then longer).
  A wrong answer moves the item back to the start. The site keeps the full history, so
  FSRS (finding 5) can replace the ladder later.
- **Moving up:** 80 percent of the level's items are learned, and a short check with mixed
  tasks from the level is passed.
- **A failed check:** the check cannot be taken again on the same learning day. It opens
  again the next day (learner's wish, 2026-12-27). Nothing else is lost, and the words
  of the next level stay available.
- **Meeting the next level early:** once every word of the current level has been met,
  the words of the next level are offered, one level ahead at most. No new words while
  60 are still being learned. The learner can switch this off on the start page of the
  daily exercises, to stay with what is not solid yet (asked for on 2026-12-28).
- **Stepping back:** if the learned share of an earlier level falls below 60 percent, the
  site steps back to that level. New material pauses, and sessions concentrate on what
  slipped. Nothing is lost: items already met in the higher level keep their state and
  stay in the reviews. Back at 80 percent, the higher level opens again without a new
  check.
  - The gap between 60 and 80 keeps the level from flipping back and forth.
  - The message stays neutral, for example "Level 4 needs a refresh". No penalty.
  - A manual "step back a level" in the settings, for when the learner feels shaky.
  - The dictionary keeps every word that was already introduced, also after a step back.

## Focused practice

For when there is more time and quiet: longer tasks that need concentration, on paper or
on the screen. The reasons are in findings 16 to 27.

**State on 2027-01-02:** every level has two parts.

- **Exercise sheets**, written and checked by Claude in the learner's own chat. See "Sheets
  made by Claude".
- **Listening:** two conversations, each with three steps: listen and read, dictation (write
  the Spanish), listen and translate (write what each line means, in English or German).

The first version (2026-12-27) had one text per level with six steps. Four of them (fill the
gaps, translate it, change it, your version) are now exercises on the sheets.

### Decisions

- **First version:** steps 1 to 6 for levels 1 to 3 (learner agreed).
- **Typing is the normal case, paper is offered for every task.** A page on paper is
  checked by Claude: after the task the site hands over a ready prompt, to be pasted into
  a new chat together with a photo of the page. The prompt explains the course, the level,
  the task, the solution and how to answer, so nothing has to be explained by hand.
- **Free writing is corrected the same way**, typed or on paper. The site adds an example,
  a checklist and a list of words it does not know.
- **Focused practice does not count for moving up a level.**
- **Name and place:** "Focused practice", third on the home page, between vocabulary
  practice and the dictionary.
- **Bar at the bottom of the phone:** Home, the kind of exercise used last, Dictionary,
  Grammar. The kind of exercise is changed on the home page. Dictionary and grammar are
  needed during an exercise, so an exercise in progress is kept when the learner looks
  something up and comes back.

### How it works

- A conversation opens once every word in it has been met, like a sentence. The sheets of a
  level open once all words of the level have been met, or the level is passed.
- A typed dictation is checked by the site and has to match word for word. A missing accent
  is only pointed out, unless it makes another word.
- A translation can be right in many ways. The site shows the line and its meaning, and the
  learner decides whether it was understood. A prompt lets Claude check the whole text.
- Both can be done on paper, with a prompt for Claude and a photo.
- What is done is shown per level and per text. Steps and texts from the first version stay
  in the saved progress, and a text written then can still be read on the page of its
  conversation.
- The prompt that checks a conversation is built in `language-tool/js/focus.js`. It lists the
  words the learner knows, so that corrections stay within reach.

### What the research suggests

- **Longer tasks should do what the short sessions cannot:** work with connected text
  and make the learner produce whole sentences and texts. That is where the site is
  thinnest (finding 1).
- **Writing your own sentences beats filling blanks.** Gap-fills are a good warm-up, not
  the main course (finding 16).
- **Translating into Spanish in a context is worth doing**, and so is translating there
  and back, which checks itself (findings 17, 18).
- **Dictation helps listening.** Rebuilding a short text from notes (dictogloss) did more
  for grammar than plain dictation in one comparison (finding 19).
- **Bare form drills are the weakest idea on the list.** "Give the feminine of these ten
  words" has little support. The same forms inside sentences that mean something, and
  mixed across topics over several sessions, have more (finding 21).
- **Paper is fine but not magic.** Handwriting shows no clear memory advantage over
  typing. It seems to help spelling, and typing is better for accents (finding 22).
- **The hard problem is feedback.** The site cannot correct free writing, and beginners
  judge their own work too kindly. Comparing with a model text helps to notice
  differences (finding 23).

### The idea: one text per level, worked through in several ways

Each level gets one short dialogue or text from its situation, for example two people
meeting at a party. A focus session works through that one text. Doing several tasks on
the same text gives depth and repetition (finding 9), and it keeps the writing effort
for new levels small, because dictation and gap-fills come out of the text automatically.

| Step | Task | How it is checked | From |
|---|---|---|---|
| 1 | **Listen and read.** Hear the text while reading it, then once without reading. | nothing to check | level 1 |
| 2 | **Dictation.** The text line by line, replay as often as needed. | typed: by the site. Paper: compare line by line | level 1 |
| 3 | **Fill the gaps.** The text with words or endings missing, no word list to pick from. | by the site | level 1 |
| 4 | **Translate it.** The whole text from English into Spanish. | compare with the original, differences marked | level 1 |
| 5 | **Change it.** Rewrite the text with a twist: for a woman, as a question, about someone else, later in the past. | by the site where one answer is right, else compare with a model | level 2 |
| 6 | **Your version.** Write your own text on the same situation, from a few prompts. | model text, checklist, word check | level 3, short at first |

Further task types, mixed in over time:

- **There and back.** Translate a Spanish text into English on paper. In a later session
  translate your English back into Spanish and compare with the original (finding 18).
- **Rebuild it.** From about level 5: hear a short new text twice at normal speed, note
  key words, write it down in your own words, compare (finding 19).
- **Words in use.** The site picks the five words you know least well. Write one sentence
  of your own with each, then compare with example sentences (finding 16).
- **Mixed grammar.** Sentences from all earlier levels, each asking for one change. The
  topics are mixed on purpose (finding 21).
- **Journal.** From about level 7: free writing from a prompt ("yesterday", "my week"),
  kept on the site and part of the backup (finding 24).
- **Say it.** After writing a text about yourself, read it aloud, then say it without
  looking. This turns the text into an island (findings 8, 25).
- **My mistakes.** Items and sentences missed in the daily exercises, written out again.

### Answers to the questions asked

- **At all levels?** Yes, from level 1, but the task types grow with the level. Early
  levels use copying, dictation, gaps and translation of short exchanges. Free writing
  starts very small, because at this stage learners can write single phrases and
  sentences about themselves, not paragraphs (finding 27).
- **Fill in the blanks:** yes, as step 3, without a word list so the word has to be recalled.
- **Paragraph translation in a context:** yes, as step 4, and as "there and back".
- **Longer dictation:** yes, as step 2 with whole texts, and later "rebuild it". Normal
  speed with unlimited replay. A slow voice is offered but not the default (finding 20).
- **Creative writing:** yes, guided at first (step 6), free later (journal).
- **Grammar exercises:** yes, but as changes to whole sentences and texts (step 5, mixed
  grammar), not as lists of single forms.

### How checking could work

- **Typed answers with one right solution** (dictation, gaps, set changes): the site
  checks them, with the same tolerance for accents as today.
- **Typed answers with many right solutions** (translation, your version): the site shows
  the model next to the answer and marks what differs. It can also mark words that are
  not in the learner's dictionary, which catches many spelling mistakes.
- **Paper:** the site shows the task, then the model, then a short checklist ("verb
  endings", "el or la", "accents"), and the learner marks the result.
- **Real correction** can only come from people. A level's mission could become: show
  your text to a Spanish-speaking friend.

### How it could fit into the site

- Its own page next to the daily exercises, with a choice of how long to work: about 15,
  30 or 45 minutes. No schedule and no counting of days, like everywhere else.
- Every task is offered both ways: on paper or typed.
- Texts the learner writes are saved in the browser and are part of the backup.
- Progress in focused work is shown per level. Whether it counts for moving up is open.
- Content per level: one text with translation, a handful of changes, one writing prompt
  with a model and a checklist. Dialogues were planned as a content type anyway.

### Sheets made by Claude (built 2027-01-02)

The learner wants more exercises than one fixed text per level. So there is a prompt per level
that makes Claude write a new sheet. All prompts go into the same chat, so the prompt says
that nothing may repeat. Each sheet has 5 exercises, drawn from a pool.

- **The site draws the five**, not Claude. Types that were not on the last sheet come first, and
  at most one of the five is free writing. The sheet stays until it is marked as done, which
  counts as one task in the track record. Other exercises can be drawn.
- **One prompt for both jobs:** it also holds the rules for checking, so the answers go into
  the same chat without a second prompt. Mistakes come back on the next sheet.
- **Pool:** from level 1 fill the gaps, my lines are missing, what do you say?, put it in
  order, find the mistakes, translate it, read and answer. From level 2 change it, find the
  question. From level 3 your version, words in use. From level 4 mixed grammar. From level 5
  retell it. From level 7 journal. Listening and dictation need audio and stay on the site.
- **Tried out** with level 1 and 7, two sheets each in one chat. No sentence came twice, and
  the sheets had no word above the level, apart from planted mistakes. Level 5 and 13, one
  sheet each, were clean as well (names and countries are free). In the first test one word was
  noticed and replaced only after writing. Needed for that: the word list, a list of what is
  not learned yet, and "phrases only as they stand in the list". With the 32 items of level 1
  some lines sound thin.

### Not built yet

- Three of the further task types above: there and back, rebuild it, say it. The others (words
  in use, mixed grammar, journal) are on the sheets, and mistakes come back there too.
- A choice of how long to work. For now the learner picks single steps.

## Level plan, second draft

All 17 levels of part 1 are written.

What changed while writing stages F and G (levels 15 to 17):
- **Level 15** has 19 items instead of about 30: 15 words and 4 phrases. More than half are
  dance words, the rest is useful everywhere (conmigo, contigo, dar, principio, seguir, con
  permiso, no te preocupes). It has 64 sentences, because the level is about combining
  known words. The Spanish comes from general knowledge and the sources in finding 14, not
  yet from the learner's own classes.
- **dar** is a word of its own there, because dame (level 9) and da una vuelta both come
  from it. **no me sale** is an entry, me sale and ya me sale follow from it.
- **Casino calls** are a table for looking up, with what the words mean. Only dame and dile
  que no are vocabulary. The follow-up of a call differs between schools, and the page says so.
- The four topics of level 15 collect phrases by situation (at a social, in class). Only
  conmigo and contigo are new as grammar.
- **Level 16** adds what a conversation needs besides reactions: mí and ti (¿y a ti?, a mí
  también), cuando without an accent, and the small words that win time (pues, a ver, es que).
- **Level 17** adds the word que in the sense of "who, which" (la película que vi). It costs
  no new word and makes longer sentences possible.
- **que** (than) and **como** (like) are spelled like words from earlier levels, so sentences
  that compare name them in `needs`. Otherwise they would open too early. The same goes for
  la mejor clase (needs peor, whose note explains "the worst") and me cuentas (needs contar,
  because cuentas is also the plural of la cuenta).
- tú, ¿y tú?, creer and que (that) got a hint, because ti, ¿y a ti?, pensar and eso share
  their translation.

What changed while writing stage E:
- **Forms of the past are items of their own** where they carry a pattern or are irregular
  and frequent: trabajé, trabajaste, trabajó and comí, comiste, comió as the two models,
  then fui, fuiste, fue, estuve, estuvo, hice, hiciste, tuve, vi, hubo. The learner recalls
  them like words. All other forms follow from the models and are not items.
- **js/verbs.js** works out the past and the participle of every verb. A sentence with
  bailé opens once bailar and trabajé have been met. Verb entries in the dictionary show
  the simple past from level 13 on and the participle from level 14 on.
- **haber** has its own entry next to he, has and ha, set apart from tener. The participles
  bailado and comido are the models, estado, visto and hecho are items because they are
  frequent.
- **The small a before people** (vi a Carlos) got a grammar topic, because the past brings
  the first sentences that need it.
- **fue and estuvo** are both right for "it was great", and both are accepted.
- Following the plan, today's finished events take the simple past (hoy trabajé mucho), as
  is usual in Latin America. A topic explains the difference from Spain.
- Sentences whose word order is free accept the other order (`accept` in
  `data/sentences.js`): Ayer trabajé mucho, Trabajé mucho ayer. The older levels got
  this on the same day.

What changed while writing stage D:
- **me and te** are vocabulary in level 11, with a grammar topic of their own. They
  explain me llamo, me gusta and nos vemos after the fact, and "te llamo" is needed for
  arranging things.
- **venir** is in level 12 with poder, **saber** joined them for "sé bailar", and
  **querer** was already taught in level 10.
- **ir a** and **tener que** are entries in their basic form (ir a …, tener que …). An entry
  "voy a …" would have swallowed "voy a la fiesta" of level 11.
- A sentence can now name an item it **needs** (`needs` in `data/sentences.js`). "Voy a
  descansar" consists of words from level 11, but only opens with "ir a …" in level 12.
- **por** and **que** (that) are words of their own in level 12. por was left out of the
  early levels on purpose: too abstract for a first word.
- **carro** for car, with auto and Spain's coche named in the note.

What changed while writing stage C:
- **querer** moved from level 12 to level 10, because ordering and offering need it
  (¿quieres tomar algo?). Level 12 keeps poder, tener que and voy a.
- **Level 8** teaches derecho for "straight ahead", the Latin American word, and names
  todo recto as Spain's. It sits one letter from a la derecha, which the notes point out.
- **Level 9** teaches instructions to one person as "the él/ella form" (mira, espera,
  escucha) and shows the group forms (miren) only for recognising them. Hips, knees and
  turns are left for the dance level.
- **Level 10** has four numbers as vocabulary (15, 20, 50, 100). All numbers to 100 are
  a table in the grammar. usted is explained for recognising it, ustedes is vocabulary.
- **más, cómo and cuánto** are words of their own. Before, they only existed inside
  phrases. Since 2026-12-28 the question words sit where they first appear: qué and cómo
  in level 1, dónde and quién in 2, ¿por qué? and porque in 3, cuándo in 4, cuál in 5,
  cuánto in 6.
- English prompts for sentences to a group say "you all", so that they differ from the
  sentence to one person. The content check now refuses two sentences with the same prompt.

What changed while writing stage B:
- **tener** moved from level 7 to level 5, because family needs it (tengo dos hermanos).
- **Level 4** stops at twelve, which is enough for the clock and the dance count. Higher
  numbers come with prices in level 10.
- **Level 7** teaches me levanto, tengo hambre and tengo sueño as explained phrases.
  Reflexive verbs as a topic come later.
- **ir** stays in level 11 as planned, so level 7 says llego a casa, not voy a casa.
- Words with two forms and two meanings (el hermano / la hermana) are one entry, shown as
  "brother / sister".

Part 1 leads to simple everyday conversations. In size it is roughly A1: 17 levels of
about 30 new items each, with the dance level as the one exception. The content is general Spanish, ordered by what a conversation
needs first. The last column shows where the level can be practised in the dance
community. **Draft from my own judgment, to be reviewed.** The Spanish examples show the
direction and are not the final content.

### A. First contact

| Level | You can | Examples | Grammar and sounds | Practise it |
|---|---|---|---|---|
| 1. Hello | greet, say your name, say thanks and goodbye | Hola, ¿qué tal? · Me llamo … · Gracias. · Hasta luego. | vowels, silent h, stress | greet people at a social, ask for a dance: ¿Bailamos? |
| 2. Where are you from? | say and ask where someone is from, rescue a conversation | Soy de Alemania. · ¿De dónde eres? · Más despacio, por favor. · ¿Cómo se dice …? | ser: soy, eres, es · questions | ask a dance partner where they are from |
| 3. Small talk | say how you are and what you like | Muy bien, ¿y tú? · Me gusta la música. · Estoy cansado. | el, la, un, una · gender · me gusta | say that you like the song |

### B. My world

| Level | You can | Examples | Grammar and sounds | Practise it |
|---|---|---|---|---|
| 4. Numbers and time | count, say the time and the day | ¿Qué hora es? · Son las ocho. · el lunes · mañana | numbers · r and rr | follow the count in class, ask when it starts |
| 5. Family and friends | introduce and describe people | Es mi hermana. · Se llama … · Es muy simpático. | él, ella · adjectives · mi, tu | introduce a friend |
| 6. Work and free time | talk about your job and what you do for fun | Trabajo en … · Hablo alemán e inglés. · Bailo desde hace dos años. | present of -ar verbs | tell someone how long you have danced |
| 7. My day | describe a normal day and week | Por la mañana trabajo. · Como en casa. · dos veces a la semana | -er and -ir verbs · tener | say when you have class |

First islands are written here: who I am, what I do, why I learn Spanish.

### C. Out and about

| Level | You can | Examples | Grammar and sounds | Practise it |
|---|---|---|---|---|
| 8. Places and directions | ask the way and say where things are | ¿Dónde está …? · a la derecha · cerca de aquí · Hay un bar. | estar · hay · al, del | left and right in class, find the venue |
| 9. Body and instructions | name body parts, understand simple instructions | la mano · la espalda · Mira. · Espera. · Otra vez, por favor. | commands as fixed phrases · plural | follow a teacher's instructions |
| 10. Eating and drinking | order, offer and pay | ¿Quieres tomar algo? · una cerveza, por favor · ¿Cuánto cuesta? | prices · ustedes for a group | offer someone a drink |

### D. Making plans

| Level | You can | Examples | Grammar and sounds | Practise it |
|---|---|---|---|---|
| 11. When and where | arrange a time and a place | el sábado · esta noche · ¿A qué hora? · Voy a la fiesta. | ir: voy, vas, va | arrange to go to a party |
| 12. Want, can, must | invite, accept and decline | ¿Quieres venir? · No puedo. · Tengo que trabajar. · Voy a descansar. | verb + infinitive · voy a for the future | invite someone to a workshop |

### E. What happened

| Level | You can | Examples | Grammar and sounds | Practise it |
|---|---|---|---|---|
| 13. Today and yesterday | say what you did and how it was | Hoy trabajé mucho. · Ayer fui al cine. · Estuvo genial. | simple past: first forms | tell how the festival was |
| 14. Have you ever? | talk about experiences | ¿Has estado en Cuba? · Nunca he bailado bachata. | perfect: he, has, ha + participle | ask someone where they have danced |

### F. On the dance floor

One dedicated dance level. It is short on new vocabulary, about 10 words where other
levels have 30. The rest are phrases and sentences that actually get used, built mostly
from words the learner already knows by then.

| Level | You can | Examples | Grammar and sounds | Practise it |
|---|---|---|---|---|
| 15. On the dance floor | get through a class, a social and a festival in Spanish | ¿Quieres bailar? · Gracias por el baile. · Bailas muy bien. · Otra vez, por favor. · No me sale. · ¿Con qué pie empiezo? · ¿A qué hora empieza el taller? | nothing new: uses what levels 1 to 14 taught | a whole evening with as much Spanish as possible |

Planned contents, to be checked by the learner, who knows what is really said in class
better than the sources do (finding 14):

- **In class:** asking to repeat, to slow down, which foot, which count. Saying that
  something does not work yet.
- **At a social:** asking for a dance, declining politely, thanking, a compliment, saying
  sorry.
- **At a festival or workshop:** when and where something starts, which level it is.
- **Understanding the teacher:** the most common short instructions.
- **A handful of words:** el paso, la vuelta, la pareja, el ritmo, and a few casino calls
  with what they literally mean (dame "give me", dile que no "tell her no").

### G. Keeping a conversation going

| Level | You can | Examples | Grammar and sounds | Practise it |
|---|---|---|---|---|
| 16. Reactions and questions | react and ask back | ¿En serio? · Claro. · ¡Qué bien! · ¿Por qué? · Creo que … | question words · porque | keep a chat going between two songs |
| 17. Opinions | compare and give an opinion | Me gusta más … · Es mejor. · Fue difícil, pero me gustó. | más … que · mejor, peor | say what you thought of a workshop |

### Dance words outside the dance level

In all other levels, at most about one new item in ten is a dance word, and only where it
fits the topic: the count in level 4, body parts and instructions in level 9. The
"Practise it" column uses everyday language in a dance setting and adds no vocabulary.

### Later parts

Part 2 would widen the past tenses, add the tú commands as grammar, object pronouns,
more everyday topics (home, shopping, travel, health, weather), and longer listening.
Spain's usage (vosotros for a group, the th-sound) could be added there for
recognising it, without changing what the learner speaks.

## Pace with a lot of time: ideas

Raised by the learner on 2026-12-27: with several hours a day, all words of a level are
met within hours. After that there is only repetition, and about a week of waiting
before the next level opens. The current rules are expected to fit again in later
levels, where progress is slower anyway. **Ideas only, nothing decided.**

What causes the wait: new words come only from the current level, moving up needs 80
percent of the level learned plus the check, and "learned" needs a correct recall on
three different days (day 0, 1 and 4 by the review ladder, or day 0, 1 and 2 when the
words are also typed in vocabulary practice).

1. **Meet the next level early.** Once every word of the current level has been met,
   the words of the next level are offered as well. The level itself still only counts
   as passed with 80 percent learned and the check. A limit on how many words may be
   "learning" at once (for example 60) keeps the reviews manageable. Keeps the memory
   rule untouched and removes the wall. Needs a look at stepping back, texts and
   sentences, which all follow what has been met.
2. **A lighter rule for early levels.** Levels 1 to 3 (or 1 to 5) need a recall on two
   different days, later levels three. Short and simple. The early words are easy and
   keep coming back in every later sentence anyway.
3. **Easy words are learned sooner.** A word that was never answered wrong counts as
   learned after two days, every other word after three. Adapts by itself to the
   learner and the level, at the price of a rule that is harder to explain.
4. **Test out.** The check can be taken as soon as every word of the level has been
   met, in a longer and stricter form (for example 20 tasks, 18 right). Passing opens
   the next level at once, and the words keep being reviewed. Stepping back would have
   to change, because it currently reads "few words learned" as "faded".
5. **Count sessions on the same day.** A second recall at least six or eight hours
   after the first counts like another day. Speeds things up for someone who practises
   morning and evening. Weakest in terms of memory, since a night in between is part of
   why spacing works.
6. **More levels.** Whatever the rule, only three levels exist. With several hours a
   day they are finished within days, so writing levels 4 and up is needed in any case.

### Chosen by the learner: ideas 1, 2, 5 and 6

Decided on 2026-12-27. All four are built, idea 5 in the form of the suggestion below:
the learning day changes at 4 in the morning.

**Idea 1, meet the next level early.**
- As soon as every word of the current level has been met, the words of the next level
  are offered as new items. Only one level ahead.
- A level still only counts as passed with 80 percent learned and its check.
- At most 60 words may be in the state "learning" at once. Above that, no new words
  are offered until some are learned.
- The existing brake stays: new words only while no more than ten reviews are due.
- The level that is open early can be read: its page, its grammar topics, and its text
  for focused practice once all its words are met.
- Stepping back needs no change. It only looks at levels that are already passed.

**Idea 2, a lighter rule for early levels.**
- In levels 1 to 3 a word is learned after a correct recall on two different days, from
  level 4 on after three. The number of early levels is a setting and easy to change.
- A learned word that is answered wrong keeps one day, as now, and then needs one more.

**Idea 5, a night between two recalls.** First wanted as "a recall counts again after
16 hours". After the concern below, the learner chose the suggestion: recalls still
count per day, and the learning day changes at 4 in the morning.

**Idea 6, more levels.** Stage B of the level plan is written: levels 4 to 7 (numbers and
time, family and friends, work and free time, my day), each with about 30 words and
phrases, sentences, grammar topics and a text for focused practice. Stage C (levels 8
to 10) followed on the same day. Stage D (levels 11 and 12) followed on 2026-12-28. Stage E (levels 13 and 14, the
past) and stages F and G (levels 15 to 17) followed on 2026-12-30.

**What the mix gives.** With ideas 1 and 2, a learner with a lot of time can meet two
levels on the first day and, from the second day on, pass about one level a day. The
waiting is gone. Played through by a script that answers everything right and practises
every word every day, the seven levels take seven days. That is the upper limit, not
what to expect.

### Concern about the 16 hours, and a suggestion

- **Sixteen hours do not force a night's sleep.** A session at 7 in the morning and one
  at 11 at night are 16 hours apart with no sleep in between.
- **Sixteen hours are often slower than the rule now.** Today a session in the evening
  and one the next morning count as two days. With 16 hours, a session at 10 at night
  followed by one at 8 in the morning would not count, because only 10 hours have
  passed. The learner would practise and see no progress.
- **The fastest possible pace is not higher either.** Three recalls on different days
  can already be done within little more than 24 hours. With 16 hours between them
  they need at least 32.
- **Sleep itself is worth keeping** (finding 29).

Suggestion: keep "different days", but let the learning day change at 4 in the morning,
not at midnight. A late session then still belongs to that evening, and the next
morning counts as a new day. That keeps a night between two recalls that count, which
is the aim, and it is never slower than the rule now. The speed-up comes from ideas 1
and 2.

### Further suggestions

- Build ideas 1 and 2 first. They are small changes to the rules. Then write stage B.
- Show on the home page which level is open early and how many of its words are met.
- With several hours a day, new words are not the only use of the time. Focused
  practice, listening and speaking are the parts a short session cannot cover (finding 1).

## Further ideas

- A personal word list: add words you picked up at a social or in a song, and they join
  your reviews.
- Listening at different speeds.
- Salsa songs as a source of phrases. Lyrics are copyrighted, so the site can teach single
  phrases and link to songs, but not host lyrics.

## Open questions

- [ ] After using it for a while: are the numbers right? Three days to learn, 80 and 60
      percent, the review gaps, five new items, the size of a session.
- [ ] Which everyday topics are missing in levels 1 to 17? They would come first in part 2.
- [ ] Is level 15 the right place for the dance level? It comes after the past tenses, so
      sentences like "Me gustó mucho" are possible.
- [ ] Which phrases are really used in the learner's classes and socials?
- [ ] Should "Daily exercises" keep its name although it does not count days?

## Decisions

- **2026-12-26, goal:** applied speaking for the salsa community, workshops and friends.
  Not a school-style or exam curriculum. Reason: stated by the learner.
- **2026-12-26, goal made more precise:** learn Spanish in general and apply it in the
  dance context for practice. Dance vocabulary must not be the majority of the content.
  Reason: the goal is not Spanish only for dancing (learner).
- **2026-12-26, dance level:** one dedicated dance level among the later levels, in place of
  an optional pack of dance words. It is short on vocabulary and consists mostly of
  phrases and sentences that actually get used. Requested by the learner.
- **2026-12-29, speaking and listening in vocabulary practice** (learner's wish): the two
  switches of the daily exercises are on the setup page as well, and are the same
  switches. With "I can listen", three of ten questions are listening tasks (hear it and
  choose the meaning; one of them is a dictation). With "I can speak aloud", three are
  said aloud and rated by the learner. The rest follows "Answer by" and "Translate".
  A word said aloud counts towards progress like a typed one, as in the daily exercises.
  The share is `MIXED_IN` in `js/views/practice.js`: three in ten, whatever the length
  of the round.
- **2026-12-30, what counts as right:**
  - An accent that makes another word is a mistake (learner's decision): trabajo for
    trabajó, tu for tú, que for qué. It does not matter whether the other word has been
    taught. The feedback says what it means. Any other missing accent (adios, comi) is
    pointed out and counts as right. In a dictation of a single word, twins that sound the
    same (tu, tú) both count, because nobody can hear the difference.
  - Another word order is right if the sentence stays correct (learner's wish). The orders
    were written by hand for every sentence and every line of the texts.
  - Where the English leaves the gender open, the question says which form is wanted. The
    learner asked how to know that "my friend" means amiga. Accepting both forms was the
    first answer, but it would let one form be practised only (learner's objection, 2026-12-30).
    Now 49 sentences have a version for a man and one for a woman, each with a hint (to a
    woman). They are asked in turn, and after a miss the same one comes again. The 59
    words with two forms, and the phrase este es …, work the same way: friend (a woman), expensive (la cerveza),
    sister. This replaces the earlier rule that either form counts.
- **2027-01-02, track record shows effort** (learner's wish): points instead of a colour for
  each kind of practice.
  - Vocabulary practice gives 1 point for every ten questions, because the learner can change
    the length of a round (at first 1 per round). Older rounds count as ten questions each,
    because their length was not saved. Daily exercises give 2, focused practice 5 (each
    finished step or sheet).
  - No points is white (in dark mode an empty dark square). Then come five shades of green: any
    points, and from 5, 10, 20 and 30. The limits are fixed, so a day keeps its colour.
  - More points stand out more from an empty square: darker in light mode, brighter in dark
    mode. (At first brighter in both modes. The learner suggested the reversal for light mode,
    where one point stood out more than thirty.)
  - A passed level check makes the day gold and gives no points. One that was not passed counts
    2, like a daily session (assumption).
  - What was done is still listed for the chosen day and the whole month. This replaces the
    colours in the next entry.
- **2026-12-30, track record:** a calendar of one month shows one square per day, in the colour of
  the most important thing done on it. The learner's order: level check passed, focused
  practice, daily exercises, vocabulary practice. (Daily and vocabulary practice on one day
  had a colour of its own at first; the learner removed it.) A check that was not passed counts as daily exercises. (A first version with a square for
  every session was rejected as too much, a second one with shades of blue as well.) It only shows what was done: no streaks, no targets, no
  empty day is commented on. The number next to each colour is how often it was done in that
  month, whatever colour the days have (2027-01-01; it counted days at first). Days before the calendar existed are worked out from the saved
  words (a day with new words had a daily session) and say "at least".
- **2026-12-30, daily limit:** the learner can set how many new words a day are introduced,
  5 to 60, on the settings page. Sixty is what the limit on words being learned allows
  anyway, and the start value.
- **2026-12-30, no photo on the site:** the photo of a paper answer goes to Claude directly
  (learner's decision).
- **2026-12-30, length of a round:** the learner chooses 5 to 50 questions with a slider,
  in steps of five. Ten is the start value.
- **2026-12-28, how vocabulary practice picks its ten items** (asked for by the learner,
  who uses sentence practice most):
  1. Items missed in vocabulary practice come back in the next round, at most five of
     them, until they are answered right.
  2. Items from the round before stay out, unless nothing else is left.
  3. The rest is drawn at random, weaker items more likely: a word by its place on the
     review ladder, a sentence by its right answers in a row (new: sentences had no
     weighting before).
  These notes are saved with the progress and do not touch the review schedule.
- **2026-12-28, optional pronoun in answers:** the learner got "me llamo …" marked wrong
  where the site expected "yo me llamo …". A typed translation is now right with or
  without the subject pronoun, as long as the pronoun fits the verb form. The feedback
  says so and shows the site's version. Dictation and gaps stay exact, and a pronoun that
  carries the meaning (¿y tú?, yo tampoco, con ella) is still required.
- **2026-12-28, short phrases stay:** phrases made of two known words (¿dónde está …?,
  ¿qué haces?) remain vocabulary of their own (learner's decision), next to the words
  they are made of.
- **2026-12-28, question words:** the learner noticed that the many early questions get
  learned as whole sentences. The question words are now vocabulary from the level in
  which they first appear, a grammar topic at level 1 lists all eight, phrases that
  contain one link to it, and new sentences and a new task in focused practice ("Ask the
  question that this answers") reuse them in new combinations. Principle for further
  levels: a word that carries a phrase is taught as a word before or with that phrase.
- **2026-12-28, levels in vocabulary practice:** the learner can leave levels out of
  vocabulary practice. A sentence belongs to the level of its latest word. The daily
  exercises are not affected: their reviews follow the schedule.
- **2026-12-27, the missing pronoun:** the learner asked why ¿hablas inglés? has no tú.
  A grammar topic at level 1 explains it. The 19 phrases whose verb stands without yo, tú
  or nosotros say so in their word-by-word part and link to the topic, and every verb
  entry links to it and lists its forms with their persons. Sentences carry no such hint,
  because most sentences leave the pronoun out.
- **2026-12-27, dictionary links:** every box that says "Correct" or "Not correct" links
  to the dictionary (learner's wish). For a sentence, each of its words is linked.
- **2026-12-27, multiple choice:** in vocabulary practice, the daily exercises and the
  level check, the answers are hidden until the learner asks for them. The quick round
  is unchanged, because it is about speed. Reason given by the learner: time to think before the offered
  answers influence the recall.
- **2027-01-02, exercise sheets and two conversations per level:** the learner wants many more
  focused exercises, and Claude corrects them already, so Claude writes them too: one prompt
  per level, five exercises drawn from a pool, always the same chat, no repeats. The fixed
  texts stay for listening, now two per level, for writing down the Spanish and for
  translating.
- **2026-12-27, faster early levels:** the learner chose a mix of four ideas: meet the
  next level early, a lighter rule for early levels, a recall that counts again after 16
  hours, and more levels. Reason: with several hours a day the early levels feel locked.
  The 16 hours were replaced by a learning day that changes at 4 in the morning, after
  the concern that 16 hours neither force a night's sleep nor are faster (learner agreed).
- **2026-12-27, focused practice:** a new kind of exercise for longer, concentrated work,
  including tasks on paper. The concept was worked out first, then decided by the learner
  and built in a first version. The decisions are listed under "Focused practice".
- **2026-12-27, navigation on the phone:** the bar shows Home, the exercise used last,
  Dictionary and Grammar, and a running exercise survives a look into the dictionary or
  the grammar (learner).
- **2026-12-26, saved progress is permanent:** progress must survive every change to the
  curriculum. The save refers to words by id and to levels by a lasting key, and older
  formats are migrated. Reason: the learner does not want to start from scratch each time
  the curriculum changes.
- **2026-12-26, phrases word by word:** each phrase shows the meaning and form of its words
  and a word-for-word version. Shown when the phrase is introduced, in the dictionary and
  after a wrong answer. Single words that are a form of another word get the same
  (gracias, vale, adiós). Reason: understanding instead of plain memorising (learner).
- **2026-12-26, build:** the session system was built with the rules as proposed, and levels
  1 to 3 were written. Reason: "get to work" (learner). Details under "Built so far".
- **2026-12-26, adaptive pace:** accepted. Reviews first, new material when few are due,
  no calendar.
- **2026-12-26, stepping back:** the level can go down when too much of the previous level
  is missed. Requested by the learner. Details under "Rules for progress".
- **2026-12-26, base language:** learn and practise through English, German behind toggles.
  Reason: English is closer to Spanish, and the learner is fluent.
- **2026-12-26, variety changed to Latin American Spanish.** Neutral, not tied to one
  country: s-sound for c and z, ustedes for groups, tú for one person, a Latin American
  voice. In levels 1 to 3: vale left the course (está bien took its place), mucho gusto
  and chao were added, the vosotros forms were removed, and the past tense that Latin
  America uses most now comes first in the plan. Reason: decided by the learner. This
  replaces the decision below.
- **2026-12-26, variety (replaced):** Spain Spanish stays, at least for the beginning. Reason: the
  course does not need to be adjusted closely to the current situation (learner).
- **2026-12-26, pace:** self-paced. About 5 hours a week is the aim, but nothing depends
  on a timetable. Reason: stated by the learner.
- **2026-12-26, dance styles:** mainly Cuban salsa (son, rumba, afro, casino), also bachata
  and LA/NY style.
- **2026-12-26, speaking:** about 20 percent of practice can be aloud, 80 percent is on the
  go. The course must work silently and use the speaking time well.
- **2026-12-26, material:** the site stands alone. Songs, videos and films are the
  learner's own addition and not part of the plan.

## Findings

Reference for the sections above.

Researched on 2026-12-26 by web search. Most sources were read as abstracts or summaries,
not in full. Where a number comes from a secondary source, that is stated.

### How speaking is learned

**1. A course needs four kinds of activity in balance.** Paul Nation's "four strands":
understanding messages (listening, reading), producing messages (speaking, writing),
deliberate study (vocabulary, grammar, pronunciation), and fluency practice with material
you already know. Each should get roughly the same time.
*Consequence:* word practice and grammar lookup are one strand of four. The site so far
covers a quarter of what a course needs.
Sources: [Nation, The four strands](https://openaccess.wgtn.ac.nz/articles/journal_contribution/The_four_strands_of_a_language_course/12560387),
[summary](https://www.sinosplice.com/life/archives/2019/06/12/the-four-strands-of-a-balanced-language-course)

**2. Practice is skill-specific.** In skill acquisition research (DeKeyser), what you
practise is what improves, with little transfer to the reverse task. Recognising a word
does not train producing it, and understanding does not train speaking.
*Consequence:* practise in the directions you need: hear Spanish and understand it, and
have a meaning in mind and say it in Spanish. Multiple choice trains neither.
Caveat: the studies show skill-specificity in general. I found no study that tests
exactly "listening only, then speaking".
Sources: [DeKeyser & Criado 2013](https://digitum.um.es/digitum/bitstream/10201/142072/1/DeKeyser%20and%20Criado_Automatization_Skill%20Acquisition%20and%20Practice%20in%20Second%20Language%20Acquisition_2013.pdf),
[Practice in a Second Language](https://www.cambridge.org/core/books/practice-in-a-second-language/introduction-situating-the-concept-of-practice/B547613053A6A50F8D25A619BF0C868F)

**3. Talking with people works.** Two meta-analyses (Keck et al. 2006 with 14 studies,
Mackey & Goo 2007 with 28) found large learning effects for learners who took part in
conversation. Speaking also shows you what you cannot say yet (Swain's output hypothesis).
The evidence for speaking practice without a partner is mixed.
*Consequence:* the salsa community is the strongest resource, stronger than any site. The
site should prepare real conversations and pick up what came out of them.
Sources: [Loewen & Sato 2018](https://doi.org/10.1017/S0261444818000125),
[output hypothesis](https://en.wikipedia.org/wiki/Comprehensible_output),
[Testing the output hypothesis](https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/abs/testing-the-output-hypothesis/8437C53035A5FD15BD985463E5428B36)

**4. Listening a lot helps, but waiting with speaking does not fit the goal.** Dreaming
Spanish, the best-known "input only" method, recommends starting to speak at its level 6,
about 1,000 hours of listening (help centre, updated September 2025).
*Consequence:* use easy listening material from the start, because workshops are listening
tasks and half of every conversation is listening. Speak from day one anyway.
Sources: [Dreaming Spanish on speaking](https://dreamingspanish.freshdesk.com/support/solutions/articles/158000407285-should-i-ever-practice-speaking-when-),
[FAQ](https://www.dreaming.com/faq)

### How to remember

**5. Recall from memory, spaced out over time.** Pulling an answer out of memory and
spacing the repetitions improves long-term retention of vocabulary. Two conditions: the
recall has to succeed most of the time, so a new item first needs a few repetitions close
together, and the benefit shows on later tests, not on the same day.
*Consequence:* introduce a few items with quick repetitions, then repeat them at growing
intervals. Prefer answers you have to produce over answers you pick.
For the timing there is an open algorithm, FSRS. Anki states that it needs fewer reviews
than the older SM-2 for the same retention, and RemNote estimates 20 to 30 percent fewer.
The author of SM-2 disputes the comparison.
Sources: [Nakata 2016](https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/does-repeated-practice-make-perfect-the-effects-of-withinsession-repeated-retrieval-on-second-language-vocabulary-learning/F14BA8A576CD2563D14CEA46E35D842E),
[repetition and spacing under time limits](https://par.nsf.gov/servlets/purl/10620812),
[Kim, thesis](https://ir.lib.uwo.ca/etd/8600/),
[Anki on FSRS](https://faqs.ankiweb.net/what-spaced-repetition-algorithm),
[RemNote on FSRS](https://help.remnote.com/en/articles/9124137-the-fsrs-spaced-repetition-algorithm),
[benchmark](https://expertium.github.io/Benchmark.html)

**6. A small core of words covers most of what people say.** The 3,000 most frequent
Spanish words cover about 94 percent of spoken texts (Davies 2005, as cited in a 2018
paper). The publisher's description of Davies' frequency dictionary gives about 85 percent
of speech for the first 1,000. I did not check either number in the original table.
*Consequence:* order vocabulary by how often it is spoken, plus the words of the dance
floor. School topics such as animals and colours can wait.
Sources: [Davies, Vocabulary range and text coverage](https://www.mark-davies.org/articles/davies_26.pdf),
[AAUSC 2018](https://scholarspace.manoa.hawaii.edu/bitstream/10125/69783/1/2018_05.pdf),
[A Frequency Dictionary of Spanish](https://routledge.com/9781138686540)

**7. Ready-made phrases make speech fluent.** Fluent speakers rely on phrases stored as
wholes. Studies link the use of such phrases to fluency in learners (Wood 2006, Tavakoli &
Uchihara 2020). The results are not uniform, and wrongly used phrases do not help.
*Consequence:* teach whole phrases as units next to single words, each tied to a situation,
for example "¿Quieres bailar?" or "Otra vez, por favor".
Sources: [Tavakoli & Uchihara 2020](https://centaur.reading.ac.uk/86157/3/06-09-2019%20Final%20draft%20manuscript.pdf),
[Wood, case study](https://journals.lib.unb.ca/index.php/CJAL/article/download/19898/21737),
[mixed results](https://pmc.ncbi.nlm.nih.gov/articles/PMC9501997)

### Techniques for speaking

**8. Islands.** Boris Shekhtman, a teacher at the US Foreign Service Institute, had learners
memorise and rehearse short speeches on topics that come up again and again. In a
conversation you can swim from island to island. This is a teaching method described by
its publisher, not a controlled study.
*Consequence:* early on, write and rehearse your own islands: who you are, how long you
have danced, why you learn Spanish, what you do for work.
Source: [MSI Press on language islands](https://msipressblog.blogspot.com/2025/04/tuesdays-tip-for-language-learners.html)

**9. Saying the same thing again makes you faster.** Among the forms of preparation,
repeating a speaking task has the most robust effect on fluency (Lambert, Kormos & Minn).
In the 4/3/2 exercise you give the same short talk three times, in four, three and two
minutes. Speech rate goes up and hesitations go down, though accuracy can suffer.
*Consequence:* fluency rounds with known material only: say it again, faster, with no new
words.
Sources: [Lambert, Kormos & Minn](https://eprints.lancs.ac.uk/78248/1/Taskrepetion_SSLA_Authorversion.pdf),
[4/3/2](https://tereomaori.tki.org.nz/Teacher-tools/Te-Whakaipurangi-Rauemi/Examples-of-second-language-learning-tasks/4-3-2-Maurice-1983),
[fluency development](https://contact.teslontario.org/fluency-how-to-develop-it/)

**10. Say it aloud, and shadow.** Words you say aloud are remembered better than words you
read silently (production effect, MacLeod and colleagues). That is laboratory research
with word lists. Shadowing means repeating a recording right behind the speaker. A
systematic review found it improves how understandable learners are, their rhythm and
parts of fluency. For single sounds the evidence is inconclusive.
*Consequence:* speak every answer aloud by default, and shadow whole sentences.
Sources: [MacLeod & Bodner 2017](https://journals.sagepub.com/doi/10.1177/0963721417691356),
[shadowing review](https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2),
[Hamada on shadowing](https://journals.sagepub.com/doi/10.1177/0033688218771380)

### This learner and this setting

**11. Which Spanish.** *Decided: Latin American Spanish, see Decisions.* Guides agree that you should learn the
variety you will hear and use most, and that you are understood either way. Latin America
does not use vosotros and pronounces c and z like s. If the friends and teachers come from
the Caribbean (Cuba, Dominican Republic, Puerto Rico), listening gets harder: the s at the
end of a syllable is weakened or dropped, d between vowels disappears, and r can turn
into l. In studies, learners understood Caribbean speakers clearly worse than Colombian
or Mexican ones, and tended to hear the weakened s as missing.
*Consequence:* if the community is mostly Latin American, switching the course to Latin
American Spanish is worth considering: ustedes forms, s-pronunciation, a Latin American
voice. Listening practice should then include the Caribbean features.
I do not know where the people in the community come from. That is the first open question.
Sources: [Spain and Latin America compared](https://www.fluentu.com/blog/spanish/differences-between-castilian-and-latin-american-spanish/),
[Omniglot](https://www.omniglot.com/language/articles/eurolatamspanish.htm),
[Caribbean Spanish](https://en.wikipedia.org/wiki/Caribbean_Spanish),
[learners and dialects](https://files.eric.ed.gov/fulltext/EJ1080233.pdf),
[perception of weakened s](https://journals.ku.edu/kwpl/article/download/17225/15500/41640)

**12. The starting position is good.** For English speakers Spanish is in the easiest group
of the US Foreign Service Institute: 600 to 750 class hours to professional working level.
Cambridge gives guided learning hours for English, counted from zero and meant as a
guideline: about 180 to 200 for A2, 350 to 400 for B1, 500 to 600 for B2, 700 to 800 for
C1 and 1,000 to 1,200 for C2. A1 is quoted at 90 to 100 hours in secondary sources. Guided
hours are lessons plus set tasks. At 5 hours a week, a year gives about 260 hours:
beyond A2, on the way to B1.
For Spanish itself the closest data are the course lengths of Instituto Cervantes
centres, which differ from centre to centre: 60 class hours for A1, 90 to 120 for A2,
120 to 150 for B1 and 150 to 180 for B2. Added up from zero that is about 150 to 180
hours for A2, 270 to 330 for B1 and 420 to 510 for B2, somewhat below the English
figures. These are class hours without homework, for learners of any first language.
Only the FSI figure is specific to English speakers, and it aims much higher. Research on
third languages shows that learners draw on the languages they already know. Which one
dominates is debated, and I found no study of German, then English, then Spanish.
My own assessment, not from a source: English supplies thousands of related words
(nation, nación), and German supplies grammatical gender and the difference between du
and Sie, which Spanish also has (tú, usted).
Sources: [FSI, archived](https://webarchive.library.unt.edu/web/20210105072258/https://www.state.gov/foreign-language-training),
[Cambridge, guided learning hours](https://support.cambridgeenglish.org/hc/en-gb/articles/202838506-Guided-learning-hours),
[Cervantes Leeds](https://leeds.cervantes.es/es/cursos_espanol/estudiantes_espanol/cursos_generales.htm),
[Cervantes New York](https://nyork.cervantes.es/es/clases_de_espanol/estudiantes_espanol/clases_generales_espanol/cursos_generales_espanol.htm),
[Cervantes Rabat](https://rabat.cervantes.es/es/cursos_espanol/estudiantes_espanol/cursos_generales_espanol.htm),
[CEFR global scale](https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale),
[third language transfer](https://pmc.ncbi.nlm.nih.gov/articles/PMC8443555),
[German and Spanish as third languages](https://hrcak.srce.hr/file/379591)

**13. Existing material that fits.** Language Transfer "Complete Spanish" is a free audio
course of 90 short lessons, about 14.5 hours. It builds Spanish sentences from English
step by step and makes you say them. Reviewers call it a strong base for speaking that
needs vocabulary and real listening next to it. Dreaming Spanish offers graded videos for
listening.
*Decided: no outside material in the plan, see Decisions.* The site adopts the idea of
building sentences step by step.
Sources: [Language Transfer](https://www.languagetransfer.org/),
[review](https://www.alllanguageresources.com/language-transfer/)

**14. The dance floor has its own vocabulary.** Teachers name what they show: counts, body
parts, directions (a la derecha, a la izquierda, adelante, atrás), commands (gira, da una
vuelta), and words such as el paso and la pareja. The calls in rueda de casino are Spanish
words (dame, pelota "ball", candela "flame").
*Consequence:* useful words for practising, and commands can come as fixed phrases long
before the grammar behind them, which school courses teach late.
*Decided: dance words stay a small part of the content, see Decisions.*
Meanings of the calls used in level 15: guapea comes from guapear, in Cuba "to act with
swagger"; enchufla is given as "plug"; setenta is seventy, sombrero is hat; vacílala is
given as "check her out". The lists are kept by dancers and do not always agree.
The lists are general vocabulary pages. Usage differs by teacher and style.
Sources: [dance vocabulary](https://www.spanish.academy/blog/80-dance-vocabulary-words-in-spanish/),
[dance terms](https://www.fluentu.com/blog/spanish/spanish-dance-terms/),
[Rueda de Casino](https://en.wikibooks.org/wiki/Rueda_de_Casino),
[rueda culture](https://rueda.casino/rueda/rueda-culture/),
[guapea](https://sonycasino.com/2023/10/19/rethinking-guapea-in-casino-dancing-from-meaning-to-musicality/),
[enchufla](https://ruedawiki.org/rueda/index.php/Enchufla_con_Mambo),
[term list](https://salsaselfie.com/list-of-dance-terms-in-cuban-salsa-casino/)

**15. Technical: checking speech in the browser.** Speech recognition works in Chrome,
where the audio is sent to a web service, and in Safari from 14.1 with Siri enabled, but
not when the site is added to the home screen. Firefox does not support it.
*Consequence:* automatic checking of spoken answers can only be an optional extra.
Sources: [caniuse](https://caniuse.com/speech-recognition),
[MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API)

### Longer, focused tasks

Researched on 2026-12-27 by web search, read as abstracts and summaries.

**16. The more a task makes you do with a word, the better it sticks.** A meta-analysis
(Yanagisawa & Webb) found the highest learning gains for writing a composition with the
target words, then writing single sentences, then filling in blanks. One small direct
comparison of gap-fill and sentence writing found no significant difference.
*Consequence:* gap-fills as a start, own sentences and texts as the goal.
Sources: [Yanagisawa & Webb](https://www.cambridge.org/core/product/5C5984B326F37FBF3A3DDA3C0EB2996C),
[systematic review](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9598591/),
[gap-fill and sentence writing compared](https://doaj.org/article/03544f6a19fe499e9fb6979e1eae8cfa)

**17. Translation with a look at the differences helps.** Laufer and Girsai (2008)
compared three ways of teaching vocabulary with equal time. The group that translated
and compared the two languages did best on all tests. A 2022 replication criticises the
method of that study. I did not get its results.
*Consequence:* translating a whole short text into Spanish is a reasonable task, more so
for a learner who works through English anyway.
Sources: [Laufer & Girsai 2008](https://cris.haifa.ac.il/en/publications/form-focused-instruction-in-second-language-vocabulary-learning-a/),
[replication](https://mextesol.net/journal/public/files/c5723aac98e0a05d67cf71cfd0e38c74.pdf)

**18. Translating there and back.** An old self-study technique (Vives and Ascham, 16th
century): translate a text into your language, later translate it back, compare with
the original. The original serves as the answer key. The aim is not to hit it word for
word, since a different wording can be right. I found no controlled studies of it.
Sources: [Kerr, Reverse translation](https://www.cambridge.org/core/books/translation-and-ownlanguage-activities/reverse-translation/8FBDA5998A24654CD2C3C32DF8EB9712),
[a self-study description](https://storylearning.com/blog/core-study-sequences-reverse-translation)

**19. Dictation and dictogloss.** Several small studies found that dictation improves
listening. Not all did. In dictogloss (Wajnryb 1990) learners hear a short text, take
notes and rebuild it. One study found it better than dictation for grammar. It works
better in groups than alone. Small studies throughout, no meta-analysis found.
Sources: [dictogloss](https://en.wikipedia.org/wiki/Dictogloss),
[dictogloss and dictation compared](https://www.jstage.jst.go.jp/article/jcrdajp/41/2/41_65/_article/-char/en),
[alone and in groups](https://jalt-publications.org/sites/default/files/pdf-article/jalt2025-pcp-023.pdf),
[dictation with reading](https://www.degruyterbrill.com/document/doi/10.1515/CJAL-2021-0026/html)

**20. Slow audio feels easier but is not shown to help.** Reviews of speech rate do not
agree. In one study learners chose slower playback, with no gain in understanding.
*Consequence:* normal speed and free replay as the default, slow as an option.
Source: [playback speed study](https://www.isca-archive.org/interspeech_2019/novak19_interspeech.html)

**21. Grammar practice: meaning and mixing.** Explaining rules works (Norris & Ortega
2000). Purely mechanical drills have little support (Wong & VanPatten 2003), though that
paper was contested, and one study found the type of practice makes little difference
once the rule was explained. For Spanish verb forms, mixing two tenses helped only when
practice was spread over several sessions (Pan and colleagues 2019).
*Consequence:* practise forms inside sentences that mean something, and mix topics from
earlier levels across sessions.
Sources: [Wong & VanPatten](https://web.pdx.edu/~fischerw/courses/advanced/methods_docs/pdf_doc/wbf_collection/0351_0400/0385_FLA_Wong_DrillsAreOUT.pdf),
[reply to it](https://web.pdx.edu/~fischerw/courses/advanced/methods_docs/pdf_doc/wbf_collection/0351_0400/0396_FLA_2004_ContComment.pdf),
[Norris & Ortega](https://www.deepdyve.com/lp/wiley/does-type-of-instruction-make-a-difference-substantive-findings-from-a-9dzVAhpcHv/),
[Pan and colleagues](https://sc-pan.github.io/pdf/PTLOR_2019W.pdf)

**22. Handwriting or typing.** In a study with 282 learners of French, handwriting and
typing did not differ for vocabulary. Both beat multiple choice for spelling. Handwriting
was better for writing the word, typing for accents. An EEG study found a stronger memory
signal for handwritten words. Three experiments on word lists found no advantage of
handwriting.
*Consequence:* offer both. Paper for the pleasure of it and for spelling, not because it
is proven to work better.
Sources: [Van Hove and colleagues](https://eric.ed.gov/?id=EJ1169181),
[EEG study](https://www.frontiersin.org/journals/human-neuroscience/articles/10.3389/fnhum.2021.679191/full),
[Richardson & Lacroix](https://www.jowr.org/jowr/article/download/963/930/3361)

**23. Feedback without a teacher.** Correction by a teacher has a moderate effect on
accuracy in most meta-analyses, and a small negative one in Truscott's. Model texts are
studied as a substitute: learners compare their text with a model and notice what they
could have written. The studies are mostly from classrooms. Learners' judgement of their
own level agrees only moderately with tests, and beginners tend to rate themselves too
high.
*Consequence:* give a model and a concrete checklist, not a general "how did it go?".
Sources: [models as feedback](https://cambridge.org/core/journals/annual-review-of-applied-linguistics/article/use-of-models-as-written-corrective-feedback-in-english-as-a-foreign-language-eflwriting/4ED84FB321C3C44107E6A6FE1C992802),
[model texts, 2023](https://www.frontiersin.org/articles/10.3389/fpsyg.2023.1156553/full),
[self-assessment](https://www.cambridge.org/core/journals/language-teaching/article/selfassessment-in-second-language-learning/00D73BD54F6227D484297EEAB8F51BC0),
[corrective feedback](https://scielo.sa.cr/j/edu/a/KmyDP5pMNGGSNRQCCt7z43h/?lang=en)

**24. Keeping a journal improves writing fluency** in several small studies, also with
weak learners. Whether the entries need feedback is not settled.
Source: [Liao & Wong](https://nus.edu.sg/celc/wp-content/uploads/2022/11/139to170_liao.pdf)

**25. Writing first helps speaking.** In one thesis, learners who rehearsed a story in
writing then told it more fluently and with more varied words than those who rehearsed
by speaking. Accuracy did not change.
Source: [written and oral rehearsal](https://d.lib.msu.edu/etd/48603)

**26. Reading while listening.** Results are mixed. One study with a graded reader found
the same gains in meaning and better recognition of word forms.
Source: [reading while listening](https://d.lib.msu.edu/etd/51331)

**27. What beginners can write.** The European framework describes A1 writing as simple
isolated phrases and sentences about oneself, and A2 as a series of simple sentences
linked with "and", "but" and "because". Quoted from memory of the Companion Volume, not
checked against it in this search.
Source: [CEFR Companion Volume](https://rm.coe.int/16809ea0d4)

**28. Copying by hand while speaking** (Arguelles' "scriptorium") is described by
learners. I found no controlled study of it.
Source: [scriptorium](https://learnanylanguage.fandom.com/wiki/Scriptorium)

**29. A night's sleep between two sessions helps.** In Mazza and colleagues (2016), two
groups practised foreign vocabulary in two sessions twelve hours apart. The group that
slept in between needed about half the practice in the second session and remembered
far more later. A weakness of the study: the two groups practised at different times of
day.
*Consequence:* recalls that count towards "learned" should be separated by a night.
Sources: [Mazza and colleagues 2016](https://www.psychologicalscience.org/journals/psychological-science/0956797616659930/),
[summary](https://www.psychologicalscience.org/news/releases/sleep-makes-relearning-faster-and-longer-lasting.html),
[Scientific American](https://www.scientificamerican.com/article/a-study-power-move-sleep-between-sessions/)
