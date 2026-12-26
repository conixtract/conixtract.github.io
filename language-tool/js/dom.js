/* Small helpers for building the page. Text is always inserted as text, never as HTML. */

const SVG_NS = 'http://www.w3.org/2000/svg';

function build(element, props, children) {
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value === null || value === undefined || value === false) continue;
    if (key.startsWith('on')) element.addEventListener(key.slice(2), value);
    else element.setAttribute(key, value === true ? '' : value);
  }
  element.append(...children.flat(Infinity).filter((c) => c !== null && c !== undefined && c !== false));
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
  backup: 'M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14',
  speaker: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11',
  back: 'M14.5 5.5 8 12l6.5 6.5',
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
