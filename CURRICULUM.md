# Curriculum and learning method

Working document for how the Spanish course should teach and in which order. Findings,
ideas and decisions from the chat are collected here. Tasks that follow from them go to
`TODO.md`.

## What is settled

- Complete beginner, no prior knowledge.
- German native speaker, fluent in English. Learns and practises through English, because
  it is closer to Spanish. German is available behind toggles.
- **Goal: applied speaking, not school Spanish.** The learner dances salsa in a community in
  Germany where almost everyone speaks Spanish. Most festivals and online workshops are in
  Spanish. Talking to friends is the second reason.
- Spanish of Spain was chosen before the goal was known. **Under review**, see finding 11
  and the open questions.
- The course is divided into levels. Each level unlocks new vocabulary and grammar, with
  increasing difficulty, once certain requirements are met.
- Daily exercises are the core: grammar and vocabulary exercises, new words, repetition.
- Sentences only use words that are already known.
- Typing is for serious practice, multiple choice for easy repetition.

## What the site can do

- No server: everything runs in the browser, and progress is stored per device.
- Audio comes from the Spanish voice of the device. Quality differs, and some devices have
  none. Devices usually offer several Spanish voices (Spain, Mexico, United States).
- Answers can only be checked against accepted answers stored in the content.
- Spoken answers cannot be checked reliably, see finding 15. The dependable way is: say it
  aloud, reveal the answer, rate yourself.
- Saved for each word and sentence: times practised, times correct, times correct by
  typing, correct answers in a row, and the last date.
- Current content is placeholder: 3 levels, 36 words, 20 sentences, 7 grammar topics.

## Findings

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

**11. Which Spanish: this needs a second look.** Guides agree that you should learn the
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
Third-party tables give about 90 to 100 hours for A1 and 190 to 250 in total for A2. I
could not confirm these with the Council of Europe or the Instituto Cervantes. Research on
third languages shows that learners draw on the languages they already know. Which one
dominates is debated, and I found no study of German, then English, then Spanish.
My own assessment, not from a source: English supplies thousands of related words
(nation, nación), and German supplies grammatical gender and the difference between du
and Sie, which Spanish also has (tú, usted).
Sources: [FSI, archived](https://webarchive.library.unt.edu/web/20210105072258/https://www.state.gov/foreign-language-training),
[third language transfer](https://pmc.ncbi.nlm.nih.gov/articles/PMC8443555),
[German and Spanish as third languages](https://hrcak.srce.hr/file/379591)

**13. Existing material that fits.** Language Transfer "Complete Spanish" is a free audio
course of 90 short lessons, about 14.5 hours. It builds Spanish sentences from English
step by step and makes you say them. Reviewers call it a strong base for speaking that
needs vocabulary and real listening next to it. Dreaming Spanish offers graded videos for
listening.
*Consequence:* both could run next to the site, which then does not have to do everything.
Sources: [Language Transfer](https://www.languagetransfer.org/),
[review](https://www.alllanguageresources.com/language-transfer/)

**14. The dance floor has its own vocabulary.** Teachers name what they show: counts, body
parts, directions (a la derecha, a la izquierda, adelante, atrás), commands (gira, da una
vuelta), and words such as el paso and la pareja. The calls in rueda de casino are Spanish
words (dame, pelota "ball", candela "flame").
*Consequence:* a salsa track from the first level. Commands come as fixed phrases long
before the grammar behind them, which school courses teach late.
The lists are general vocabulary pages. Usage differs by teacher and style.
Sources: [dance vocabulary](https://www.spanish.academy/blog/80-dance-vocabulary-words-in-spanish/),
[dance terms](https://www.fluentu.com/blog/spanish/spanish-dance-terms/),
[Rueda de Casino](https://en.wikibooks.org/wiki/Rueda_de_Casino),
[rueda culture](https://rueda.casino/rueda/rueda-culture/)

**15. Technical: checking speech in the browser.** Speech recognition works in Chrome,
where the audio is sent to a web service, and in Safari from 14.1 with Siri enabled, but
not when the site is added to the home screen. Firefox does not support it.
*Consequence:* automatic checking of spoken answers can only be an optional extra.
Sources: [caniuse](https://caniuse.com/speech-recognition),
[MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API)

## Ideas

Proposals that follow from the findings. Nothing here is decided.

### Method in short

Learn what you will say and hear this month, in whole phrases, aloud, and take it to the
dance floor every week. The site handles deliberate study, recall and fluency drills.
Listening comes from outside material, and real speaking from the community.

### What a daily session could contain

1. **Review:** items that are due, by recall. See the English, say the Spanish aloud, then
   check. Typing as the strict variant.
2. **New:** a short dialogue or a handful of phrases from one situation, with audio. Each
   new item is repeated a few times within the session.
3. **Listen:** hear a sentence without seeing it, then say or pick what it means.
4. **Build:** make new sentences from known pieces, in the style of Language Transfer:
   "You know quiero and bailar. How do you say: I want to dance with you?"
5. **Fluency:** a fast round with old material only, or shadowing a few sentences.

Once a week, a **mission** for real life, for example: ask two people where they are from.
Afterwards, note what you wanted to say and could not. Those gaps become new items.

### Order by situations, not by school topics

A draft from my own judgment, to be discussed:

1. **First contact:** greetings, name, where you are from, "I'm learning Spanish", "more
   slowly, please", "how do you say …?", asking for a dance, thanks and compliments.
   Sounds and stress.
2. **In class:** numbers one to eight, body parts, directions, commands as fixed phrases,
   "again", "I don't understand".
3. **About me:** first islands. Work, home, how long you have danced, why Spanish. Present
   tense, ser, estar, tener, "me gusta".
4. **Making plans:** voy a + verb for the future, quiero, puedo and tengo que + verb, days
   and times, invitations, festivals.
5. **What happened:** a past tense, "how was the party?". Which past tense comes first
   depends on the variety.
6. **Keeping a conversation going:** questions, reactions (¿en serio?, claro, qué bien),
   opinions, connecting words.

Grammar is chosen by leverage: structures that let you say much with few forms come first.
Verb + infinitive is the best example, because one conjugated verb opens up every other verb.

### Further ideas

- Phrases as their own kind of content next to words and sentences.
- A place for your own islands, with audio and a timer.
- "Learned" could mean: recalled correctly on several different days. A level could unlock
  when most of its items are in that state and you tick off its can-do list, for example
  "I can introduce myself without notes".
- Listening with other voices and speeds, and with Caribbean pronunciation if that is what
  the community speaks.
- Salsa songs as a source of phrases. Lyrics are copyrighted, so the site can teach single
  phrases and link to songs, but not host lyrics.

### Outside the site

- Listening: Dreaming Spanish beginner videos, or any easy material you enjoy.
- Language Transfer for the first weeks, as a base for building sentences.
- The community: a few minutes of Spanish at every social, with the weekly mission.
- Optional: a tutor or tandem partner for a regular longer conversation.

## Open questions

Most important first.

- [ ] Where do the Spanish speakers in the community come from? This decides between
      Spain and Latin American Spanish (finding 11).
- [ ] How much time per day is realistic?
- [ ] Which dance styles: Cuban salsa with rueda, salsa en línea, bachata? This decides
      the dance vocabulary.
- [ ] Can you speak aloud while practising, or do you mostly practise where you cannot?
- [ ] Should outside material (audio course, videos) be part of the plan, or should the
      site stand alone?
- [ ] How far should the first complete curriculum go: A1, A2 or B1?
- [ ] How many new items per day, and how are they introduced?
- [ ] When does a word count as learned? For now: as soon as its level is unlocked.
- [ ] When is an item repeated? Candidate: FSRS (finding 5).
- [ ] What unlocks the next level? For now: a debug button.

## Decisions

- **2026-12-26, goal:** applied speaking for the salsa community, workshops and friends.
  Not a school-style or exam curriculum. Reason: stated by the learner.
- **2026-12-26, base language:** learn and practise through English, German behind toggles.
  Reason: English is closer to Spanish, and the learner is fluent.
