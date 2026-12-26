/* Levels, in order. Level ids must be 1, 2, 3, … without gaps.
   Words and grammar topics point to a level by its id.

   key:     the lasting name of the level. Saved progress refers to it, so that levels
            can be added, removed or reordered later. Never change or reuse a key. The plan for the levels
   that are not written yet is in ../../CURRICULUM.md.

   word:    Spanish word shown next to the level. Must be known by then: a word or
            a form of a word from this level or an earlier one.
   summary: one or two sentences for the overview of the level.
   mission: a small task for real life. Not required for moving up. */
export const levels = [
  {
    id: 1, key: 'hello', title: 'Hello', word: 'hola',
    summary: 'Greet people, say your name, say thanks and goodbye.',
    mission: 'Greet three people in Spanish at your next social, and ask one of them: ¿Bailamos?',
  },
  {
    id: 2, key: 'where-from', title: 'Where are you from?', word: 'soy',
    summary: 'Say and ask where someone is from, and rescue a conversation when you get stuck.',
    mission: 'Ask someone where they are from, and tell them where you are from.',
  },
  {
    id: 3, key: 'small-talk', title: 'Small talk', word: 'música',
    summary: 'Say how you are and what you like.',
    mission: 'Tell someone that you like the song that is playing.',
  },
];
