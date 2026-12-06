// All 78 cards. Card ids match the cut-out file numbers ("00 The Fool.png" ... "77 King of Pentacles.png").
// Images are the web-sized copies made by build-images.py: cards/00.webp … cards/77.webp.
// keywords and `upright` / `reversed` meanings come from meanings.js (load that first).

const BACK_IMAGE = 'cards/back.webp';
const cardImage = (id) => `cards/${String(id).padStart(2, '0')}.webp`;

const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII',
  'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];

const MAJORS = ['The Fool', 'The Magician', 'The High Priestess', 'The Empress', 'The Emperor',
  'The Hierophant', 'The Lovers', 'The Chariot', 'Strength', 'The Hermit', 'Wheel of Fortune',
  'Justice', 'The Hanged Man', 'Death', 'Temperance', 'The Devil', 'The Tower', 'The Star',
  'The Moon', 'The Sun', 'Judgement', 'The World'];

const RANKS = ['Ace', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
  'Page', 'Knight', 'Queen', 'King'];

const SUITS = ['Wands', 'Cups', 'Swords', 'Pentacles'];

const CARDS = [];

MAJORS.forEach((name, i) => {
  CARDS.push({ id: i, name, numeral: ROMAN[i], arcana: 'major', image: cardImage(i), ...MEANINGS[name] });
});

SUITS.forEach((suit, s) => {
  RANKS.forEach((rank, r) => {
    CARDS.push({
      id: 22 + s * 14 + r,
      name: `${rank} of ${suit}`,
      numeral: r >= 1 && r <= 9 ? ROMAN[r + 1] : '',
      arcana: 'minor',
      suit,
      image: cardImage(22 + s * 14 + r),
      ...MEANINGS[`${rank} of ${suit}`],
    });
  });
});
