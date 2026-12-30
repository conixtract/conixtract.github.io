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
  {
    id: 4, key: 'numbers-time', title: 'Numbers and time', word: 'ocho',
    summary: 'Count to twelve, say the time and the day, and ask when something starts.',
    mission: 'Count along in Spanish in your next class, and ask someone: ¿A qué hora empieza la clase?',
  },
  {
    id: 5, key: 'family-friends', title: 'Family and friends', word: 'familia',
    summary: 'Introduce the people around you and say what they are like.',
    mission: 'Introduce a friend to someone in Spanish: Este es mi amigo … / Esta es mi amiga …',
  },
  {
    id: 6, key: 'work-free-time', title: 'Work and free time', word: 'trabajo',
    summary: 'Talk about your job, what you do for fun, and how long you have done it.',
    mission: 'Tell someone how long you have been dancing: Bailo desde hace …',
  },
  {
    id: 7, key: 'my-day', title: 'My day', word: 'día',
    summary: 'Describe a normal day and week: what you do, when, and how often.',
    mission: 'Tell someone on which days you have class and how often you dance.',
  },
  {
    id: 8, key: 'places-directions', title: 'Places and directions', word: 'calle',
    summary: 'Ask the way, say where things are, and say what there is in a place.',
    mission: 'Ask someone where something is, for example: ¿Dónde está el baño?',
  },
  {
    id: 9, key: 'body-instructions', title: 'Body and instructions', word: 'mano',
    summary: 'Name parts of the body and follow simple instructions: look, wait, slower, again.',
    mission: 'In your next class, listen for three instructions in Spanish and follow them without the translation.',
  },
  {
    id: 10, key: 'eating-drinking', title: 'Eating and drinking', word: 'salud',
    summary: 'Order, offer someone a drink, ask for the price and pay.',
    mission: 'Offer someone a drink in Spanish: ¿Quieres tomar algo?',
  },
  {
    id: 11, key: 'when-where', title: 'When and where', word: 'vamos',
    summary: 'Say where you are going, and arrange a time and a place to meet.',
    mission: 'Arrange with someone in Spanish when and where you meet for the next party: Nos vemos a las …',
  },
  {
    id: 12, key: 'want-can-must', title: 'Want, can, must', word: 'puedo',
    summary: 'Invite someone, say yes or no, and say what you want, can, have to and are going to do.',
    mission: 'Invite someone to a class, a workshop or a party in Spanish: ¿Quieres venir?',
  },
  {
    id: 13, key: 'today-yesterday', title: 'Today and yesterday', word: 'ayer',
    summary: 'Say what you did, where you went and how it was.',
    mission: 'Tell someone how the last party or class was: Estuvo …',
  },
  {
    id: 14, key: 'have-you-ever', title: 'Have you ever?', word: 'mundo',
    summary: 'Talk about places you have been to, and things you have done or never done.',
    mission: 'Ask someone where they have danced: ¿Has bailado en otros países?',
  },
  {
    id: 15, key: 'dance-floor', title: 'On the dance floor', word: 'baile',
    summary: 'Get through a class, a social and a workshop in Spanish: ask for a dance, say that a step does not work, thank.',
    mission: 'Spend a whole evening with as much Spanish as possible. Start with ¿Bailas conmigo?',
  },
  {
    id: 16, key: 'reactions-questions', title: 'Reactions and questions', word: 'cuéntame',
    summary: 'React to what someone tells you, and ask back.',
    mission: 'Keep a chat in Spanish going between two songs: react once and ask back twice.',
  },
  {
    id: 17, key: 'opinions', title: 'Opinions', word: 'mejor',
    summary: 'Compare, say what you prefer and why, agree and disagree.',
    mission: 'Tell someone in Spanish what you thought of a workshop or a party: Me pareció …',
  },
];
