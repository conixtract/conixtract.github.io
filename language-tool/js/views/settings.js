import { h, choiceGroup } from '../dom.js';
import { toast, backLink } from '../components.js';
import { exportJson, parseBackup, replaceState, reset, isSaveFailing } from '../progress.js';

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

export function settingsView() {
  async function load(event) {
    const input = event.target;
    const file = input.files[0];
    if (!file) return;
    const backup = parseBackup(await file.text());
    input.value = '';
    if (!backup) return toast('This file is not a progress backup. Nothing was changed.');
    if (!confirm(`Replace the progress on this device with the backup (level ${backup.level})?`)) return;
    replaceState(backup);
    toast(`Backup loaded. You are on level ${backup.level}.`);
  }

  function clear() {
    if (!confirm('Delete all progress on this device and start again at level 1?')) return;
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
          h('button', { type: 'button', class: 'button button-danger', onclick: clear }, 'Delete progress')))),
  };
}
