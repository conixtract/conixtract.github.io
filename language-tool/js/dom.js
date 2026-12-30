/* Small helpers for building the page. Text is always inserted as text, never as HTML. */

const SVG_NS = 'http://www.w3.org/2000/svg';

/* Children may be nested lists and may contain null, undefined or false, which are left
   out. That allows  condition && h(...)  everywhere. */
const clean = (children) => children.flat(Infinity).filter((c) => c !== null && c !== undefined && c !== false);

/* Replaces what an element contains. Use this and never replaceChildren directly:
   the browser would print a left-out child as the word "false". */
export function fill(element, ...children) {
  element.replaceChildren(...clean(children));
  return element;
}

function build(element, props, children) {
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value === null || value === undefined || value === false) continue;
    if (key.startsWith('on')) element.addEventListener(key.slice(2), value);
    else element.setAttribute(key, value === true ? '' : value);
  }
  element.append(...clean(children));
  return element;
}

/* h('a', { href: '#/' }, 'Home') */
export const h = (tag, props, ...children) => build(document.createElement(tag), props, children);
export const svg = (tag, props, ...children) => build(document.createElementNS(SVG_NS, tag), props, children);

const ICONS = {
  home: 'M4 11 12 4l8 7M6 9.5V20h12V9.5M10 20v-6h4v6',
  daily: 'M5 6h14v14H5zM5 10.5h14M9 3.5V8M15 3.5V8M9 15.5l2 2 4-4',
  practice: 'M4 8h12v12H4zM8 8V4h12v12h-4M7.5 14h5',
  dictionary: 'M12 6.5C10 5 7 4.5 4 5v13.5c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5V20',
  grammar: 'M4 6h16M4 12h10M4 18h13',
  record: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  settings: 'M10.2 5.5L10.4 2.9L13.6 2.9L13.8 5.5L15.3 6.2L17.3 4.5L19.5 6.7L17.8 8.7L18.5 10.2L21.1 10.4L21.1 13.6L18.5 13.8L17.8 15.3L19.5 17.3L17.3 19.5L15.3 17.8L13.8 18.5L13.6 21.1L10.4 21.1L10.2 18.5L8.7 17.8L6.7 19.5L4.5 17.3L6.2 15.3L5.5 13.8L2.9 13.6L2.9 10.4L5.5 10.2L6.2 8.7L4.5 6.7L6.7 4.5L8.7 6.2ZM9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0z',
  speaker: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11',
  back: 'M14.5 5.5 8 12l6.5 6.5',
  forward: 'M9.5 5.5 16 12l-6.5 6.5',
  flag: 'M6 21V4h12l-3.5 4.5L18 13H6',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  cross: 'M6.5 6.5l11 11M17.5 6.5l-11 11',
  focus: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4',
  copy: 'M9 9h10v11H9zM5 15V4h10',
  lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
};
export const icon = (name) =>
  svg('svg', { viewBox: '0 0 24 24', class: 'icon', 'aria-hidden': 'true' }, svg('path', { d: ICONS[name] }));

/* A group of options where exactly one is active.
   options: [[value, label, lang?]] */
let groupCount = 0;
export function choiceGroup({ legend, options, value, onchange, compact = false }) {
  const name = `group-${++groupCount}`;
  return h('fieldset', { class: compact ? 'segmented segmented-compact' : 'segmented' },
    h('legend', { class: compact ? 'visually-hidden' : null }, legend),
    h('div', { class: 'segmented-options' },
      options.map(([optionValue, label, lang]) =>
        h('label', { lang },
          h('input', {
            type: 'radio', name, value: optionValue, checked: optionValue === value,
            onchange: () => onchange(optionValue),
          }),
          h('span', null, label)))));
}
