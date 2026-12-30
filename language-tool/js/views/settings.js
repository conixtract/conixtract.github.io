import { h, choiceGroup } from '../dom.js';
import {
  toast, backLink, checkbox, slider, plural,
} from '../components.js';
import {
  exportJson, parseBackup, replaceState, reset, isSaveFailing, settings, setSetting, currentLevel,
  stepBackInfo, stepBackManually, returnFromStepBack, NEW_PER_DAY, metToday,
} from '../progress.js';

function download() {
  const url = URL.createObjectURL(new Blob([exportJson()], { type: 'application/json' }));
  const now = new Date();
  const two = (n) => String(n).padStart(2, '0');
  const date = `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
  const link = h('a', { href: url, download: `spanish-progress-${date}.json` });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

export function settingsView({ refresh }) {
  const onOff = (key, label, on, off) =>
    checkbox(label, settings()[key] === on, (checked) => setSetting(key, checked ? on : off));
  const back = stepBackInfo();
  const changeLevel = (action, message) => () => { action(); refresh(); toast(message()); };

  async function load(event) {
    const input = event.target;
    const file = input.files[0];
    if (!file) return;
    const backup = parseBackup(await file.text());
    input.value = '';
    if (!backup) return toast('This file is not a progress backup. Nothing was changed.');
    if (!confirm(`Replace the progress on this device with the backup (level ${backup.level})?`)) return;
    replaceState(backup.state);
    toast(`Backup loaded. You are on level ${backup.level}.`);
  }

  function clear() {
    if (!confirm('Delete all progress on this device and start again at level 1? Your settings are kept.')) return;
    reset();
    toast('Progress deleted. You are on level 1.');
  }

  return {
    title: 'Settings',
    node: h('div', { class: 'page-narrow settings' },
      h('div', null, backLink('#/', 'Home'), h('h1', null, 'Settings')),
      h('section', null, choiceGroup({
        legend: 'Appearance',
        options: [['system', 'Same as device'], ['light', 'Light'], ['dark', 'Dark']],
        value: window.siteTheme.get(),
        onchange: window.siteTheme.set,
      })),
      h('fieldset', { class: 'switches' },
        h('legend', null, 'Practice'),
        onOff('speak', 'I can speak aloud', 'on', 'off'),
        onOff('listen', 'I can listen', 'on', 'off'),
        onOff('german', 'Show German next to the English', 'show', 'hide')),
      h('section', null,
        slider({
          id: 'per-day', label: 'New words a day', scale: NEW_PER_DAY, value: settings().perDay,
          show: (n) => (n === NEW_PER_DAY.max ? `up to ${n}, no limit of your own` : `up to ${n}`),
          oninput: (n) => setSetting('perDay', n),
        }),
        h('p', { class: 'muted' }, `The daily exercises stop introducing words once this many were met. Reviews go on as usual. Met today: ${plural(metToday(), 'word')}.`)),
      h('section', null,
        h('h2', null, 'Level'),
        back
          ? h('p', null, `You are refreshing level ${currentLevel()}. `, back.manual
            ? `Level ${back.from} stays open for you.`
            : `Level ${back.from} opens again by itself once this one is solid.`)
          : h('p', null, `You are on level ${currentLevel()}. If an earlier level feels shaky, step back: new words pause and nothing is lost.`),
        h('div', { class: 'button-row' },
          back?.manual && h('button', {
            type: 'button', class: 'button',
            onclick: changeLevel(returnFromStepBack, () => `Back on level ${currentLevel()}.`),
          }, `Return to level ${back.from}`),
          h('button', {
            type: 'button', class: 'button', disabled: currentLevel() === 1,
            onclick: changeLevel(stepBackManually, () => `Stepped back to level ${currentLevel()}.`),
          }, 'Step back a level'))),
      h('section', null,
        h('h2', null, 'Backup'),
        h('p', null, 'Your progress is saved in this browser on this device. To continue on another device, save a backup file here and load it there.'),
        isSaveFailing() && h('p', { class: 'warning' }, 'This browser is blocking storage, so progress is lost when you close the page.'),
        h('div', { class: 'button-row' },
          h('button', { type: 'button', class: 'button button-primary', onclick: download }, 'Save backup file'),
          h('label', { class: 'button file-button' }, 'Load backup file',
            h('input', { type: 'file', accept: '.json,application/json', onchange: load }))),
        h('p', { class: 'muted' }, 'Loading a backup replaces the progress on this device. The two are not combined.')),
      h('section', null,
        h('h2', null, 'Start again'),
        h('p', null, 'This deletes your level and all practice results on this device.'),
        h('div', { class: 'button-row' },
          h('button', { type: 'button', class: 'button', onclick: clear }, 'Delete progress')))),
  };
}
