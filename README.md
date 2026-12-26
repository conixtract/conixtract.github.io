# conixtract.github.io

Personal site & resume of **Paul Kern** — software engineer working on geometry processing,
computer graphics, and physical simulation.

Live at **https://conixtract.github.io**.

## Pages

| URL | Source | What |
| --- | --- | --- |
| `/` | `index.html` + `cv/` | CV / personal site (landing page) |
| `/impressum.html`, `/privacy.html` | same files + `cv/` | legal pages of the CV site |
| `/language-tool/` | `language-tool/` | personal language learning tool |

## Stack

Static files only — no build step, no bundler.

CV site:

- HTML + CSS
- React 18 (loaded from unpkg)
- Babel Standalone (in-browser JSX transpile)
- Inter Tight + JetBrains Mono (Google Fonts)

Language tool: plain HTML + CSS + JS, independent of the CV site.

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
language-tool/            the language tool, served at /language-tool/
  index.html              entry point
  style.css               styles
  app.js                  script
```

To change CV copy, edit **`cv/data.jsx`** — the rest of the code stays the same.

## Run locally

Open `index.html` in any modern browser. No server, no install.

If your browser blocks the inline Babel transpile when opened via `file://`, serve the
folder with any static server, e.g.:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000 (CV) or http://localhost:8000/language-tool/
```

## License

Code is MIT. Content (text, photo, project descriptions) is © Paul Kern, all rights reserved.
