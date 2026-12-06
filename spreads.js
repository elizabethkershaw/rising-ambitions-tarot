// Each spread lists its positions in pick order.
// `rows` describes the layout: rows -> groups -> position indexes.
// Groups in the same row get a wider gap between them (used by "Five Cards").

const SPREADS = [
  {
    id: 1, name: 'Single Card',
    about: ['Get a direct answer to a particular question.',
            'Pull a card to set your intentions and guide your day.'],
    positions: ['The card'],
    rows: [[[0]]],
  },
  {
    id: 2, name: 'Two Cards',
    about: ['Understand a situation and what you should do about it.',
            'Reflect on where you are now and where you\'re heading next.'],
    positions: ['Situation', 'Advice'],
    rows: [[[0, 1]]],
  },
  {
    id: 3, name: 'Three Cards',
    about: ['Explore your past, present and future on yourself or a situation.',
            'Break down a problem, get a solution and see the potential outcome.'],
    positions: ['Past', 'Present', 'Future'],
    rows: [[[0, 1, 2]]],
  },
  {
    id: 4, name: 'Four Cards',
    about: ['Discover your untapped potential, where it lies, what\'s holding it back and how to unlock it.',
            'See what you\'re missing across four key areas.'],
    positions: ['Situation', 'Obstacle', 'Advice', 'Outcome'],
    rows: [[[0, 1, 2, 3]]],
  },
  {
    id: 5, name: 'Five Cards',
    about: ['Compare two decisions and explore where each could lead.',
            'Explore a conflict through both sides\' perspectives and blocks.'],
    // Picked in this order: the top card, then the inner pair below it (left, right), then the outer pair (left, right)
    positions: ['Current situation', 'Option 1', 'Option 2', 'Option 1 outcome', 'Option 2 outcome'],
    rows: [[[0]], [[3, 1], [2, 4]]],
  },
];
