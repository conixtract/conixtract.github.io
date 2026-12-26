/* Vocabulary practice: setup → questions → result. */
import { h, icon, choiceGroup } from '../dom.js';
import { es, langTag, speakButton, plural } from '../components.js';
import { knownWords, knownSentences, settings, setSetting, statsOf, record } from '../progress.js';
import {
  SESSION_LENGTH, pickItems, buildChoices, checkTyped, spanishOf, translationOf,
} from '../practice.js';

const SPECIAL_LETTERS = ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ'];
const poolOf = (content) => (content === 'words' ? knownWords() : knownSentences());

/* Both languages are always in the page. The German is only visible while the
   toggle is on (class show-german), so it can be switched in mid-question. */
function translation(item) {
  const { en, de, hint } = translationOf(item);
  return h('span', { class: 'translation-pair' },
    h('span', { lang: 'en' }, langTag('en'), en, hint && h('small', null, ` (${hint.en})`)),
    h('span', { lang: 'de', class: 'german' }, langTag('de'), de, hint && h('small', null, ` (${hint.de})`)));
}

export function practiceView({ setInSession }) {
  const node = h('div', { class: 'page-narrow practice' });
  const show = (...children) => {
    node.replaceChildren(...children);
    window.scrollTo(0, 0);
  };

  const germanShown = () => settings().german === 'show';
  const applyGerman = () => node.classList.toggle('show-german', germanShown());
  const germanToggle = () => h('label', { class: 'check' },
    h('input', {
      type: 'checkbox', checked: germanShown(),
      onchange: (e) => { setSetting('german', e.target.checked ? 'show' : 'hide'); applyGerman(); },
    }),
    'Show German');
  applyGerman();

  // ── Setup ────────────────────────────────────────────────────────────────
  function showSetup() {
    setInSession(false);
    const chosen = settings();
    const group = (key, legend, options) => choiceGroup({
      legend, options, value: chosen[key], onchange: (value) => setSetting(key, value),
    });
    show(
      h('h1', { tabindex: '-1' }, 'Vocabulary practice'),
      h('form', { class: 'setup', onsubmit: (e) => { e.preventDefault(); start(pickFresh()); } },
        group('content', 'Practise', [
          ['words', `Single words (${knownWords().length})`],
          ['sentences', `Whole sentences (${knownSentences().length})`],
        ]),
        group('answer', 'Answer by', [['type', 'Typing'], ['choice', 'Multiple choice']]),
        group('direction', 'Translate', [['to-es', 'Into Spanish'], ['from-es', 'Into English']]),
        germanToggle(),
        h('button', { type: 'submit', class: 'button button-primary button-wide' }, 'Start practice'),
        h('p', { class: 'muted' }, `Up to ${SESSION_LENGTH} questions, all from what you have learned so far.`)));
  }

  function pickFresh() {
    const { content } = settings();
    return pickItems(poolOf(content), (item) => statsOf(content, item.id).streak);
  }

  // ── Questions ────────────────────────────────────────────────────────────
  function start(items) {
    // The settings of this session, independent of later changes.
    const { content, answer, direction } = settings();
    const results = [];
    setInSession(true);
    ask();

    function ask() {
      const item = items[results.length];
      const toSpanish = direction === 'to-es';
      const answerArea = h('div', { class: 'answer-area' });
      const feedback = h('div', { class: 'feedback', role: 'status' });

      show(
        h('div', { class: 'session-bar' },
          h('button', { type: 'button', class: 'button button-quiet', onclick: showSetup }, 'Stop'),
          h('progress', { max: items.length, value: results.length, 'aria-label': 'Progress' }),
          h('span', { class: 'muted' }, `${results.length + 1} of ${items.length}`)),
        h('div', { class: 'task-row' },
          h('p', { class: 'task' }, toSpanish
            ? 'Translate into Spanish'
            : ['Translate into English', h('span', { class: 'german' }, ' or German')]),
          germanToggle()),
        h('h1', { class: content === 'words' ? 'prompt' : 'prompt prompt-sentence', tabindex: '-1' },
          toSpanish ? translation(item) : [es(spanishOf(item)), speakButton(spanishOf(item))]),
        answerArea,
        feedback);

      if (answer === 'type') askTyped(); else askChoice();

      function askTyped() {
        const input = h('input', {
          type: 'text', class: 'field answer-input', lang: toSpanish ? 'es' : null, 'aria-label': 'Your answer',
          autocomplete: 'off', autocorrect: 'off', autocapitalize: 'none', spellcheck: 'false', enterkeyhint: 'done',
        });
        const insert = (letter) => {
          input.setRangeText(letter, input.selectionStart, input.selectionEnd, 'end');
          input.focus();
        };
        const buttons = h('div', { class: 'button-row' },
          h('button', { type: 'submit', class: 'button button-primary' }, 'Check'),
          h('button', { type: 'button', class: 'button', onclick: () => finish({ correct: false }) }, 'Show answer'));
        const letters = toSpanish && h('div', { class: 'letters', role: 'group', 'aria-label': 'Spanish letters' },
          SPECIAL_LETTERS.map((letter) => h('button', {
            type: 'button', class: 'letter', lang: 'es', onclick: () => insert(letter),
            onpointerdown: (e) => e.preventDefault(), // keeps the on-screen keyboard open
          }, letter)));
        const finish = (result) => {
          input.readOnly = true;
          buttons.remove();
          if (letters) letters.remove();
          showFeedback(result, { typed: input.value.trim() });
        };
        answerArea.append(h('form', {
          onsubmit: (e) => {
            e.preventDefault();
            if (input.readOnly) return;
            if (!input.value.trim()) return input.focus();
            finish(checkTyped(item, direction, input.value, germanShown() ? ['en', 'de'] : ['en']));
          },
        }, input, letters, buttons));
        input.focus();
      }

      function askChoice() {
        const options = buildChoices(item, poolOf(content), direction);
        const buttons = options.map((option, i) => h('button', {
          type: 'button', class: 'choice',
          onclick: () => {
            buttons.forEach((button, k) => {
              button.disabled = true;
              const mark = (className, iconName, label) => {
                button.classList.add(className);
                button.append(icon(iconName), h('span', { class: 'visually-hidden' }, label));
              };
              if (options[k] === item) mark('choice-right', 'check', '(correct answer)');
              else if (k === i) mark('choice-wrong', 'cross', '(your answer, not correct)');
            });
            showFeedback({ correct: option === item }, {});
          },
        }, toSpanish ? es(spanishOf(option)) : translation(option)));
        answerArea.append(h('div', { class: 'choices' }, buttons));
        node.querySelector('h1').focus({ preventScroll: true });
      }

      function showFeedback({ correct, note }, { typed }) {
        const change = record(content, item.id, correct, answer);
        const result = { item, correct };
        results.push(result);
        const verdict = h('p', { class: 'verdict' });
        const setVerdict = () => {
          verdict.replaceChildren(icon(result.correct ? 'check' : 'cross'), result.correct ? 'Correct' : 'Not correct');
          feedback.classList.toggle('feedback-right', result.correct);
          feedback.classList.toggle('feedback-wrong', !result.correct);
        };
        setVerdict();

        const hints = {
          accent: 'Watch the accents. This is the exact spelling:',
          article: 'Learn the noun with its article:',
        };
        const solution = h('p', { class: 'solution' },
          toSpanish ? [es(spanishOf(item)), speakButton(spanishOf(item))] : translation(item));
        // Several wordings can be right, and the lists of accepted answers are never complete.
        const accept = typed && !correct && h('button', {
          type: 'button', class: 'button',
          onclick: () => { change(true); result.correct = true; setVerdict(); accept.remove(); next.focus(); },
        }, 'Count as correct');
        const next = h('button', {
          type: 'button', class: 'button button-primary',
          onkeydown: (e) => { if (e.repeat) e.preventDefault(); }, // a held Enter key must not skip the feedback
          onclick: () => (results.length < items.length ? ask() : showResult()),
        }, results.length < items.length ? 'Next' : 'See result');

        feedback.append(...[
          verdict,
          note && h('p', null, hints[note]),
          // The choices already show the solution; repeat it only where it can be listened to.
          (answer === 'type' || toSpanish) && solution,
          h('div', { class: 'button-row' }, next, accept),
        ].filter(Boolean));
        next.focus({ preventScroll: true });
        feedback.scrollIntoView({ block: 'nearest' });
      }
    }

    // ── Result ───────────────────────────────────────────────────────────────
    function showResult() {
      setInSession(false);
      const missed = results.filter((r) => !r.correct).map((r) => r.item);
      show(
        h('h1', { tabindex: '-1' }, `${results.length - missed.length} of ${results.length} correct`),
        missed.length > 0 && h('section', null,
          h('h2', null, 'To repeat'),
          h('ul', { class: 'missed' }, missed.map((item) => h('li', null,
            speakButton(spanishOf(item)),
            h('div', null, h('p', null, es(spanishOf(item))), h('p', { class: 'muted' }, translation(item))))))),
        h('div', { class: 'button-row' },
          missed.length > 0 && h('button', { type: 'button', class: 'button button-primary', onclick: () => start(missed) },
            `Repeat ${plural(missed.length, 'mistake')}`),
          h('button', { type: 'button', class: missed.length ? 'button' : 'button button-primary', onclick: () => start(pickFresh()) }, 'New round'),
          h('button', { type: 'button', class: 'button', onclick: showSetup }, 'Change settings')));
      node.querySelector('h1').focus({ preventScroll: true });
    }
  }

  showSetup();
  return { title: 'Vocabulary practice', node };
}
