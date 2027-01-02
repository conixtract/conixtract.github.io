# conixtract.github.io

Personal site & resume of **Paul Kern** — software engineer working on geometry processing,
computer graphics, and physical simulation.

Live at **https://conixtract.github.io**.

## Pages

| URL | Source | What |
| --- | --- | --- |
| `/` | `index.html` + `cv/` | CV / personal site (landing page) |
| `/impressum.html`, `/privacy.html` | same files + `cv/` | legal pages of the CV site |
| `/language-tool/` | `language-tool/` | personal tool for learning Spanish |

Inside the language tool: daily exercises, vocabulary practice, focused practice (exercise
sheets written by Claude, and conversations to listen to), a dictionary and a grammar lookup.

## Stack

Static files only — no build step, no bundler.

CV site:

- HTML + CSS
- React 18 (loaded from unpkg)
- Babel Standalone (in-browser JSX transpile)
- Inter Tight + JetBrains Mono (Google Fonts)

Language tool: plain HTML + CSS + JS modules, independent of the CV site. Fonts are self-hosted.

## Structure

```
index.html                entry point of the CV site (landing page)
impressum.html            legal notice
privacy.html              privacy policy
cv/                       everything the CV site loads
  tokens.css              shared design tokens (colors, type, spacing, reveal animation)
  v3-spectrum.css         layout & component styles
  static-page.css         styles for impressum / privacy
  v3-spectrum.jsx         the React component that renders the page
  data.jsx                all content (about, career, projects, research, skills, hobbies, links)
  app.jsx                 mounts the React component
  assets/portrait.jpg     photo used in the hero
TODO.md                   open and finished items
CURRICULUM.md             findings, ideas and decisions about the Spanish course
CLAUDE.md                 working notes for Claude
language-tool/            the language tool, served at /language-tool/
  index.html              entry point
  app.js                  page frame and routing (#/dictionary/casa etc.)
  style.css               styles
  data/                   all learning content: levels, words and phrases, sentences, grammar,
                          and the conversations for focused practice
  js/schedule.js          the rules for progress: review gaps, learned, moving up, stepping back
  js/progress.js          the learner's saved state
  js/session.js           what a session and a level check contain
  js/exercises.js         the exercise screens
  js/focus.js             focused practice: the steps of a conversation, and the prompt to check them
  js/sheets.js            focused practice: the exercise types and the prompt for a new sheet
  js/phonetics.js         phonetic spelling (IPA), worked out from the Spanish spelling
  js/accents.js           accents that make another word (tu and tú), which count as mistakes
  js/verbs.js             the simple past and the participle, worked out from the verb
  js/                     further logic (content, practice, speech) and shared UI
  js/views/               one file per page
  tools/check-content.mjs checks the content in data/
  tools/check-saves.mjs   checks that saved progress of every format still loads
  tools/saves/            one or more save files per format that ever existed
  fonts/                  Alegreya, Alegreya Sans, phonetic symbols from Noto Serif
```

To change CV copy, edit **`cv/data.jsx`** — the rest of the code stays the same.

## Language tool content

Edit the files in `language-tool/data/`; the format is described at the top of each file.
Sentences have no level: they appear once every word in them is unlocked. After editing, run

```sh
node language-tool/tools/check-content.mjs
```

Progress is stored in the browser (`localStorage`, key `lt-progress`), the light/dark choice
separately under `lt-theme`.

Saved progress has to survive every change to the course and to the code. It refers to
words by `id` and to levels by `key`, so both can be added, removed, moved and reordered.
Older save formats are migrated when they are loaded. After changing how progress is
stored, run

```sh
node language-tool/tools/check-saves.mjs
```

The rules are at the top of `js/progress.js`. The numbers behind the level system are constants at the top of
`js/schedule.js` and `js/session.js`. The reasons for them are in `CURRICULUM.md`.

## Run locally

For the CV, open `index.html` in any modern browser. No server, no install.

The language tool needs a server, because browsers do not load JS modules via `file://`.
So does the CV if your browser blocks the inline Babel transpile. Any static server works, e.g.:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000 (CV) or http://localhost:8000/language-tool/
```

## License

Code is MIT. Content (text, photo, project descriptions) is © Paul Kern, all rights reserved.
