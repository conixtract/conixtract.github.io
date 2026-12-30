/* Vocabulary practice: setup → questions → result. */
import {
  h, icon, fill, choiceGroup,
} from '../dom.js';
import {
  es, speakButton, translationPair, ipaLine, germanControl, progressBar, toast, plural, thinkFirst, dictionaryLinks, checkbox,
} from '../components.js';
import {
  knownWords, knownSentences, settings, setSetting, recordOf, gradeItem, recordSentence,
  isPracticeLevelOn, setPracticeLevel, sentenceStreak, startPracticeRound, notePractice, isMissedInPractice, wasAskedLastRound, QUESTIONS,
} from '../progress.js';
import { levels, levelOfSentence } from '../content.js';
import {
  pickRound, buildChoices, checkTyped, spanishOf, spokenOf, formsOf, shuffle,
} from '../practice.js';
import { EXERCISES } from '../exercises.js';
import { canListen } from '../speech.js';
import { tokenize } from '../text.js';

const SPECIAL_LETTERS = ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ'];
/* With "I can listen" or "I can speak aloud" switched on, this share of the questions
   become listening tasks, and the same share are answered aloud. */
const MIXED_IN = 0.3;
const mixedInOf = (questions) => Math.round(questions * MIXED_IN);
const DICTATION_WORDS = 5; // a dictation is not longer than this
const listeningOn = () => settings().listen === 'on' && canListen();
const speakingOn = () => settings().speak === 'on';

/* What kind of question each item of a round becomes: 'normal' (as chosen on the setup
   page), 'listen' (hear it, choose what it means), 'dictation' (hear it, type it) or
   'speak' (say it aloud, then compare). */
function kindsOf(items) {
  const share = (on) => (on ? mixedInOf(items.length) : 0);
  const kinds = items.map(() => 'normal');
  const free = shuffle(items.map((_, i) => i));
  for (const i of free.splice(0, share(listeningOn()))) kinds[i] = 'listen';
  for (const i of free.splice(0, share(speakingOn()))) kinds[i] = 'speak';
  // As in the daily exercises, one listening task in three is a dictation, if enough of them are short.
  const short = kinds.flatMap((kind, i) => (kind === 'listen' && tokenize(items[i].es).length <= DICTATION_WORDS ? [i] : []));
  for (const i of short.slice(0, Math.ceil(share(listeningOn()) / 3))) kinds[i] = 'dictation';
  return kinds;
}
/* Everything the learner has met, for the wrong answers of multiple choice. */
const allOf = (content) => (content === 'words' ? knownWords() : knownSentences());
/* What can be asked: the same, without the levels that are switched off. */
const poolOf = (content) => (content === 'words'
  ? knownWords().filter((w) => isPracticeLevelOn(w.level))
  : knownSentences().filter((s) => isPracticeLevelOn(levelOfSentence(s))));

export function practiceView({ setInSession }) {
  const node = h('div', { class: 'page-narrow practice' });
  const show = (...children) => {
    fill(node, children);
    window.scrollTo(0, 0);
  };

  const { isShown: germanShown, toggle: germanToggle } = germanControl(node);

  // ── Setup ────────────────────────────────────────────────────────────────
  /* refocus: the level whose checkbox keeps the focus when the page is drawn again. */
  function showSetup({ levelsOpen = false, refocus = null } = {}) {
    setInSession(false);
    if (knownWords().length === 0) {
      return show(
        h('h1', { tabindex: '-1' }, 'Vocabulary practice'),
        h('p', null, 'There is nothing to practise yet. The daily exercises introduce your first words.'),
        h('p', null, h('a', { href: '#/daily', class: 'button button-primary' }, 'Go to the daily exercises')));
    }
    const chosen = settings();
    const group = (key, legend, options) => choiceGroup({
      legend, options, value: chosen[key], onchange: (value) => setSetting(key, value),
    });
    // The levels the learner has words from. Each can be left out of the practice.
    const met = levels.filter((level) => knownWords().some((w) => w.level === level.id));
    const on = met.filter((level) => isPracticeLevelOn(level.id));
    const setLevels = (list, value, focus) => {
      list.forEach((level) => setPracticeLevel(level.id, value));
      showSetup({ levelsOpen: true, refocus: focus }); // the counts above change with the choice
    };
    const levelChoice = met.length > 1 && h('details', { class: 'level-choice', open: levelsOpen },
      h('summary', null, on.length === met.length ? 'Levels: all' : `Levels: ${on.length} of ${met.length}`),
      h('div', { class: 'button-row' },
        h('button', { type: 'button', class: 'button', 'data-levels': 'all', onclick: () => setLevels(met, true, 'all') }, 'All'),
        h('button', { type: 'button', class: 'button', 'data-levels': 'none', onclick: () => setLevels(met, false, 'none') }, 'None')),
      h('div', { class: 'level-checks' }, met.map((level) => h('label', { class: 'check' },
        h('input', {
          type: 'checkbox', 'data-levels': level.id, checked: isPracticeLevelOn(level.id),
          onchange: (e) => setLevels([level], e.target.checked, level.id),
        }),
        `${level.id}. ${level.title}`))));
    const words = poolOf('words').length;
    const sentences = poolOf('sentences').length;
    // Says what the two switches add to a round. Rewritten when one of them changes.
    const mix = h('p', { class: 'muted mix-note' });
    const describeMix = () => {
      const { questions } = settings();
      const parts = [
        listeningOn() && `${mixedInOf(questions)} are listening tasks`,
        speakingOn() && `${mixedInOf(questions)} are answered aloud`,
      ].filter(Boolean);
      const noVoice = settings().listen === 'on' && !canListen() && 'This browser cannot read Spanish aloud, so there are no listening tasks.';
      mix.textContent = [parts.length > 0 && `Of ${questions} questions, ${parts.join(' and ')}.`, noVoice].filter(Boolean).join(' ');
      mix.hidden = !mix.textContent;
    };
    describeMix();
    // How many questions a round has. The number next to the label and the notes follow the slider.
    const amount = h('output', { for: 'questions' }, String(chosen.questions));
    const lengthNote = h('span', null, String(chosen.questions));
    const slider = h('div', { class: 'slider' },
      h('p', { class: 'slider-label', id: 'questions-label' }, 'Questions: ', amount),
      h('input', {
        type: 'range', id: 'questions', 'aria-labelledby': 'questions-label', min: QUESTIONS.min, max: QUESTIONS.max, step: QUESTIONS.step, value: chosen.questions,
        oninput: (e) => {
          setSetting('questions', Number(e.target.value));
          amount.textContent = e.target.value;
          lengthNote.textContent = e.target.value;
          describeMix();
        },
      }),
      h('div', { class: 'slider-ends muted', 'aria-hidden': 'true' }, h('span', null, QUESTIONS.min), h('span', null, QUESTIONS.max)));
    show(
      h('h1', { tabindex: '-1' }, 'Vocabulary practice'),
      h('form', { class: 'setup', onsubmit: (e) => { e.preventDefault(); start(pickFresh()); } },
        group('content', 'Practise', [
          ['words', `Words and phrases (${words})`],
          ['sentences', `Whole sentences (${sentences})`],
        ]),
        levelChoice,
        group('answer', 'Answer by', [['type', 'Typing'], ['choice', 'Multiple choice']]),
        group('direction', 'Translate', [['to-es', 'Into Spanish'], ['from-es', 'Into English']]),
        slider,
        h('fieldset', { class: 'switches' },
          h('legend', null, 'Right now'),
          checkbox('I can speak aloud', speakingOn(), (on) => { setSetting('speak', on ? 'on' : 'off'); describeMix(); }),
          checkbox('I can listen', settings().listen === 'on', (on) => { setSetting('listen', on ? 'on' : 'off'); describeMix(); }),
          germanToggle()),
        mix,
        h('button', { type: 'submit', class: 'button button-primary button-wide' }, 'Start practice'),
        h('p', { class: 'muted' }, 'Up to ', lengthNote, ` questions, all from what you have met so far${on.length < met.length ? ' in the chosen levels' : ''}. What you missed comes back in the next round. Words you type or say in Spanish count towards your progress.`)));
    if (refocus !== null) node.querySelector(`[data-levels="${refocus}"]`)?.focus({ preventScroll: true });
  }

  function pickFresh() {
    const { content } = settings();
    return pickRound(poolOf(content), {
      // Weaker items are more likely: a word by its place on the review ladder, a sentence by its right answers in a row.
      streakOf: (item) => (content === 'words' ? recordOf(item.id).step : Math.min(sentenceStreak(item), 6)),
      isMissed: isMissedInPractice,
      wasJustAsked: (item) => wasAskedLastRound(item, content),
    }, settings().questions);
  }

  // ── Questions ────────────────────────────────────────────────────────────
  function start(items) {
    if (!items.length) {
      const { content } = settings();
      if (!allOf(content).length) return toast('No sentences yet. They appear as you learn more words.');
      return toast(content === 'words' ? 'Nothing to practise: choose at least one level.' : 'No sentences in the chosen levels.');
    }
    // The settings of this session, independent of later changes.
    const { content, answer, direction } = settings();
    const results = [];
    const kinds = kindsOf(items);
    setInSession(true);
    startPracticeRound(content);
    ask();

    function bar() {
      return h('div', { class: 'session-bar' },
        h('button', { type: 'button', class: 'button button-quiet', onclick: () => showSetup() }, 'Stop'),
        progressBar(results.length, items.length, 'Progress'),
        h('span', { class: 'muted' }, `${results.length + 1} of ${items.length}`));
    }

    /* A listening or speaking task, with the exercises of the daily sessions. */
    function askMixedIn(item, kind) {
      const ctx = {
        german: { toggle: germanToggle },
        speaking: true,
        listening: listeningOn(),
        done: ({ correct = false }) => {
          results.push({ item, correct });
          if (content === 'sentences') recordSentence(item, correct);
          else if (kind === 'speak') gradeItem(item, correct); // said aloud counts like typed, as in the daily exercises
          notePractice(item, correct, content);
          if (results.length < items.length) ask(); else showResult();
        },
      };
      const oneForm = () => { const forms = formsOf(item); return forms.length > 1 ? forms[Math.floor(Math.random() * forms.length)] : null; };
      const exercise = {
        speak: () => (content === 'words' ? EXERCISES.recall({ item }, ctx) : EXERCISES.say({ sentence: item }, ctx)),
        dictation: () => EXERCISES.dictation({ target: item, form: oneForm() }, ctx),
        listen: () => EXERCISES.meaning({ target: item, options: buildChoices(item, allOf(content), 'from-es'), audio: true }, ctx),
      }[kind]();
      show(bar(), exercise);
      (node.querySelector('[data-autofocus]') ?? node.querySelector('[data-next]') ?? node.querySelector('h1'))?.focus({ preventScroll: true });
    }

    function ask() {
      const item = items[results.length];
      if (kinds[results.length] !== 'normal') return askMixedIn(item, kinds[results.length]);
      const toSpanish = direction === 'to-es';
      const answerArea = h('div', { class: 'answer-area' });
      const feedback = h('div', { class: 'feedback', role: 'status' });

      show(
        bar(),
        h('div', { class: 'task-row' },
          h('p', { class: 'task' }, toSpanish
            ? 'Translate into Spanish'
            : ['Translate into English', h('span', { class: 'german' }, ' or German')]),
          germanToggle()),
        h('h1', { class: content === 'words' ? 'prompt' : 'prompt prompt-sentence', tabindex: '-1' },
          toSpanish ? translationPair(item) : [es(spanishOf(item)), speakButton(spokenOf(item))]),
        !toSpanish && ipaLine(item),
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
        const options = buildChoices(item, allOf(content), direction);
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
        }, toSpanish ? es(spanishOf(option)) : translationPair(option)));
        const hidden = thinkFirst(buttons, () => node.querySelector('h1'));
        answerArea.append(hidden);
        hidden.querySelector('button').focus({ preventScroll: true });
      }

      function showFeedback({ correct, note }, { typed }) {
        const result = { item, correct };
        results.push(result);
        const verdict = h('p', { class: 'verdict' });
        const setVerdict = () => {
          fill(verdict, icon(result.correct ? 'check' : 'cross'), result.correct ? 'Correct' : 'Not correct');
          feedback.classList.toggle('feedback-right', result.correct);
          feedback.classList.toggle('feedback-wrong', !result.correct);
        };
        setVerdict();

        const hints = {
          accent: 'Watch the accents. This is the exact spelling:',
          article: 'Learn the noun with its article:',
          pronoun: 'Right with and without the pronoun. This is the version here:',
        };
        const solution = h('p', { class: 'solution' },
          toSpanish ? [es(spanishOf(item)), speakButton(spokenOf(item))] : translationPair(item));
        // Several wordings can be right, and the lists of accepted answers are never complete.
        const accept = typed && !correct && h('button', {
          type: 'button', class: 'button',
          onclick: () => { result.correct = true; setVerdict(); accept.remove(); next.focus(); },
        }, 'Count as correct');
        const next = h('button', {
          type: 'button', class: 'button button-primary',
          onkeydown: (e) => { if (e.repeat) e.preventDefault(); }, // a held Enter key must not skip the feedback
          onclick: () => {
            // Saved when moving on, because "Count as correct" can still change the result.
            if (content === 'sentences') recordSentence(item, result.correct);
            else if (answer === 'type' && toSpanish) gradeItem(item, result.correct);
            notePractice(item, result.correct, content); // a miss comes back in the next round
            if (results.length < items.length) ask(); else showResult();
          },
        }, results.length < items.length ? 'Next' : 'See result');

        feedback.append(...[
          verdict,
          note && h('p', null, hints[note]),
          // The choices already show the solution; repeat it only where it can be listened to.
          (answer === 'type' || toSpanish) && solution,
          toSpanish && ipaLine(item),
          dictionaryLinks(item),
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
            speakButton(spokenOf(item)),
            h('div', null, h('p', null, es(spanishOf(item))), h('p', { class: 'muted' }, translationPair(item)))))),
          h('p', { class: 'muted' }, missed.length === 1 ? 'It comes back in your next round.' : 'They come back in your next rounds.')),
        h('div', { class: 'button-row' },
          missed.length > 0 && h('button', { type: 'button', class: 'button button-primary', onclick: () => start(missed) },
            `Repeat ${plural(missed.length, 'mistake')}`),
          h('button', { type: 'button', class: missed.length ? 'button' : 'button button-primary', onclick: () => start(pickFresh()) }, 'New round'),
          h('button', { type: 'button', class: 'button', onclick: () => showSetup() }, 'Change settings')));
      node.querySelector('h1').focus({ preventScroll: true });
    }
  }

  showSetup();
  return { title: 'Vocabulary practice', node };
}
