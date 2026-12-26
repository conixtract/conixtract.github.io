/* List with a search field and an entry view, shared by dictionary and grammar.
   Wide screens show both side by side, narrow screens one at a time (style.css). */
import { h, icon } from '../dom.js';
import { searchKey } from '../text.js';

/* config:
     base          route of the list, e.g. '#/dictionary'
     title         heading
     searchLabel
     entries       () => [{ id, group, terms: [string] , link: () => Node|[Node] }]
     footer        () => Node | null
     emptyDetail   text shown while nothing is selected
     detail(id, redraw)  => { title, node } */
export function lookupView(config, selectedId) {
  let current = selectedId;
  let listScroll = 0;

  const list = h('div', { class: 'lookup-results' });
  const search = h('input', {
    type: 'search', class: 'field', 'aria-label': config.searchLabel, placeholder: config.searchLabel,
    autocomplete: 'off', autocapitalize: 'none', spellcheck: 'false', oninput: () => drawList(),
  });
  const listPane = h('div', { class: 'lookup-list' },
    h('h1', { tabindex: '-1' }, config.title), search, list, config.footer());
  const detailPane = h('div', { class: 'lookup-detail' });
  const node = h('div', { class: 'lookup' }, listPane, detailPane);
  const view = { title: config.title, node, update };

  function drawList() {
    const query = searchKey(search.value.trim());
    const groups = new Map();
    for (const entry of config.entries()) {
      if (query && !entry.terms.some((t) => searchKey(t).includes(query))) continue;
      groups.set(entry.group, [...(groups.get(entry.group) ?? []), entry]);
    }
    list.replaceChildren(...(groups.size
      ? [...groups].map(([name, entries]) => h('section', null,
        h('h2', { class: 'group-name' }, name),
        h('ul', null, entries.map((entry) => h('li', null, entry.locked
          ? h('span', { class: 'entry entry-locked' }, entry.link())
          : h('a', { class: 'entry', href: `${config.base}/${entry.id}`, 'aria-current': entry.id === current ? 'true' : null }, entry.link()))))))
      : [h('p', { class: 'muted' }, `Nothing found for “${search.value.trim()}”.`)]));
  }

  function drawDetail() {
    node.classList.toggle('has-selection', Boolean(current));
    if (!current) {
      view.title = config.title;
      detailPane.replaceChildren(h('p', { class: 'muted lookup-empty' }, config.emptyDetail));
      return;
    }
    // Switching the explanation language changes the list titles as well.
    const redraw = () => {
      drawList();
      drawDetail();
      detailPane.querySelector('.segmented input:checked')?.focus();
    };
    const detail = config.detail(current, redraw);
    view.title = detail.title;
    detailPane.replaceChildren(
      h('a', { class: 'back', href: config.base }, icon('back'), config.title),
      detail.node);
  }

  /* Called when only the selected entry changes, so search text and position survive. */
  function update(id) {
    const cameFromList = !current;
    if (cameFromList) listScroll = window.scrollY;
    const previous = current;
    current = id;
    drawList();
    drawDetail();
    const oneAtATime = getComputedStyle(id ? listPane : detailPane).display === 'none';
    if (id) {
      if (oneAtATime) window.scrollTo(0, 0);
      detailPane.scrollTop = 0;
      detailPane.querySelector('h1')?.focus({ preventScroll: true });
    } else {
      if (oneAtATime) window.scrollTo(0, listScroll);
      list.querySelector(`a[href="${config.base}/${previous}"]`)?.focus({ preventScroll: true });
    }
  }

  drawList();
  drawDetail();
  return view;
}
