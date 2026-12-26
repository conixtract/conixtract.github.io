import { h } from '../dom.js';

export const dailyView = () => ({
  title: 'Daily exercises',
  node: h('div', { class: 'page-narrow' },
    h('h1', null, 'Daily exercises'),
    h('p', null, 'There are no daily exercises yet. This page will hold the curriculum: grammar and vocabulary exercises, new words, and repetition of older ones.'),
    h('p', null, h('a', { href: '#/practice', class: 'button' }, 'Go to vocabulary practice'))),
});
