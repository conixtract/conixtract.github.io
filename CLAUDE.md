# Working on this repository

Static GitHub Pages site, no build step and no server. See `README.md` for the structure.
`main` is what is online.

- **To-do list:** keep `TODO.md` current without being asked. Add what the user suggests
  in a prompt, including ideas for later, and check items off when they are done.
- **Curriculum:** collect findings (with sources), ideas and decisions about the course and
  the learning method in `CURRICULUM.md`. Read it before working on content or exercises.
- **Questions:** the user welcomes up to 5 clarifying questions before the work starts.
  Skip them when everything is clear.
- **Branches:** work and test on a feature branch. When the task is finished, merge to
  `main` so the user can test it online, and give the links.
- **Devices:** the CV and the language tool must stay usable on PC, tablet and phone.
- **Language tool:** the interface is English. German appears only where the user asked
  for it: the translations in an opened dictionary word, and behind toggles.
  The user learns Latin American Spanish and is a complete beginner. Keep it neutral, not
  tied to one country: c and z sound like s, ustedes for a group, tú for one person, no
  vosotros forms, no regional slang. Spain's forms are only mentioned for recognising them.
- **Course design:** the goal is general Spanish for speaking, not school Spanish. The salsa
  community is where it gets practised; dance vocabulary must stay a small part.
  Self-paced: no timetables, streaks, daily targets or deadlines. The site stands alone,
  with no outside material in the plan. Most practice is silent and on the go.
- **Colours of the language tool** (palette at the top of `style.css`, chosen by the user):
  use the accent only for clickable things and progress, ideally with one filled button
  per screen. Show green and red only after an answer, always with an icon or word (✓/✗).
  Show translations in the muted colour with a small EN/DE label, so the Spanish stands
  out. Do not colour-code gender for now. Do not add hues. One exception: the calendar of
  the track record (`--day-…`) has colours of its own, five shades of green and a gold,
  because the user asked for them. Use them nowhere else.
- **Level system:** the rules and their numbers are in `language-tool/js/schedule.js` and
  `js/session.js` (two days to learn in early levels, three later; the day changes at 4 in
  the morning; the next level's words can be met early), explained in `CURRICULUM.md` under "Built so far" and "Rules for progress".
- **Saved progress must never be lost.** The user does not want to start again when the
  curriculum changes. Never change a word `id` or a level `key` (a renamed word goes into
  `renamedIds` in `data/words.js`). When the save format changes, add a migration and a
  save file as described at the top of `language-tool/js/progress.js`, and run
  `node language-tool/tools/check-saves.mjs` before merging anything that touches progress.
- **Navigation:** on phones the bottom bar shows Home, the kind of exercise used last,
  Dictionary and Grammar. The user looks things up during an exercise, so a running
  exercise must survive leaving its page and coming back (see `app.js`), and the bar must
  stay visible during exercises.
- **Track record:** one small plain square per day, without numbers or weekdays, and no
  explaining text on the page. Its colour shows the effort in points: vocabulary practice 1
  for every ten questions, daily exercises 2, focused practice 5. No points is an empty square, and more points
  stand out more from it: a darker green in light mode, a brighter one in dark mode (agreed
  with the user). A passed level check makes the day gold and gives no
  points. Below the calendar: what was done on the chosen day, and the totals of the month
  (sessions, rounds, tasks, passed checks), without colours. A new kind of practice has to call
  `logDone` in `js/progress.js` when it is finished and needs points in `js/views/record.js`. No streaks and no targets there.
- **Focused practice:** each level has exercise sheets and two conversations.
  - Sheets are written and checked by Claude in the user's own chat. The site only draws 5 of
    the types in `js/sheets.js` and builds the prompt. All sheets go into one chat and must not
    repeat. When a level teaches new grammar, update `LATER` and `formsKnown` there, and try a
    changed prompt in a fresh chat before publishing it.
  - Conversations are in `data/texts.js`, may only use words up to their level, and are for
    listening: listen and read, dictation, listen and translate. Answers on paper and
    translations are checked by Claude through a prompt built in `js/focus.js`; keep it
    complete enough that a new chat needs no explanation.
  - Step ids and texts of older saves stay in the progress (`work`). Do not reuse the ids
    gaps, translate, change and write.
- **The past:** `language-tool/js/verbs.js` works out the simple past and the participle of a
  verb. Only irregular ones are in `data/words.js` (`past`, `participle`). An item that is
  itself one form of a verb (fui, visto) has `formOf`. Sentences may use any form, and open
  once the item that teaches its pattern is met. A sentence that compares names `que-than`
  or `como-like` in `needs`, because que and como are known earlier in another sense. Exception: vino is taken for wine, and
  pasado for "last", so do not use them as forms of venir and pasar.
- **Phonetic spelling** comes from `language-tool/js/phonetics.js`, not from the data. A word
  needs its own `ipa` only if the rules get it wrong.
- **Masculine and feminine:** a word with both forms gets `feminine` in `data/words.js`. Both
  are shown together where it is introduced and in the dictionary (el amigo / la amiga). A
  question asks for one of them, in turn, so that neither is favoured: `versionOf` in
  `js/progress.js` picks it. The question has to say which one, through `hints` (a woman, or
  a noun such as la cerveza) or a translation such as 'brother / sister'.
- **What counts as right:** never mark a correct answer wrong because the prompt was open.
  Every new sentence needs `accept` for its other right word orders. Where the English
  does not say whether a man or a woman is meant (my friend, I am tired), do not accept
  both: the user wants to be asked for one specific form. Give the sentence a `hint` (a
  woman says it) and an `other` version with its own hint; the two are asked in turn.
  A subject pronoun more or less is handled by the code.
  An accent that makes another word (trabajo for trabajó) is wrong, see `js/accents.js`;
  other missing accents are only pointed out.
- **Words before phrases:** the user wants to understand questions and phrases from their
  words, not learn them as wholes. A word that carries a phrase (a question word, a small
  word like más) is taught as a word of its own before or with that phrase, and sentences
  reuse it in new combinations.
- **Phrases:** every phrase in `data/words.js` needs `parts` (meaning and form of each word)
  and `literal` (word for word). The user wants to understand phrases, not memorise them.
  A verb form in a phrase that stands without yo, tú or nosotros gets `person`, which adds
  the hint and the link to the grammar topic `no-pronoun`. A verb lists its five present
  forms in the order yo, tú, él, nosotros, ellos.
- Run `node language-tool/tools/check-content.mjs` after changing `language-tool/data/`.
