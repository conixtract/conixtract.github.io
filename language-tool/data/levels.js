/* Levels, in order. Level ids must be 1, 2, 3, … without gaps.
   Words and grammar topics point to a level by its id.
   word:    Spanish word shown next to the level. Must be known by then, so from
            this level or an earlier one.
   summary: one or two sentences for the overview of the level. */
export const levels = [
  {
    id: 1, title: 'First words', word: 'hola',
    summary: 'Greet people, say who you are, and name a few things.',
  },
  {
    id: 2, title: 'People and home', word: 'casa',
    summary: 'Talk about people, pets and your home: what you have, what it is like and where it is.',
  },
  {
    id: 3, title: 'Eating and drinking', word: 'pan',
    summary: 'Order something, say what you eat and drink, and ask politely.',
  },
];
