# Working on this repository

Static GitHub Pages site, no build step and no server. See `README.md` for the structure.
`main` is what is online.

- **To-do list:** keep `TODO.md` current without being asked. Add what the user suggests
  in a prompt, including ideas for later, and check items off when they are done.
- **Questions:** the user welcomes up to 5 clarifying questions before the work starts.
  Skip them when everything is clear.
- **Branches:** work and test on a feature branch. When the task is finished, merge to
  `main` so the user can test it online, and give the links.
- **Devices:** the CV and the language tool must stay usable on PC, tablet and phone.
- **Language tool:** the interface is English. German appears only where the user asked
  for it: the translations in an opened dictionary word, and behind toggles.
  The user learns the Spanish of Spain and is a complete beginner.
- Run `node language-tool/tools/check-content.mjs` after changing `language-tool/data/`.
