(() => {
  // ---------- Settings ----------
  const FAN_SIZE = 22;          // most cards shown in the fan (fewer on narrow screens)
  const REVERSE_CHANCE = 0.2;   // chance each card comes out reversed (1 in 5)
  const DECK_STACK = 6;         // card backs drawn in the deck pile

  // Pacing in ms, all in one place. Same feel as the opening: soft ease-out, no bounce.
  const PACE = {
    fadeOut: 400,      // things leaving (quicker than arriving)
    fadeIn: 600,       // things arriving (fade up 14px)
    step: 80,          // stagger between things arriving
    stepOut: 40,       // stagger between things leaving
    deckShrink: 900,   // phones only: deck easing down to the capped table size
    shuffle: 1600,     // two gentle riffles
    fan: 900,          // each card's travel out into the fan
    fanStagger: 30,    // gap between cards leaving the deck
    collapse: 700,     // fan gathering back into the deck
    pick: 800,         // picked card travelling to its slot
    rise: 1000,        // chosen cards rising and growing into the reading
    riseStagger: 120,
    meaningDelay: 500, // meaning fades in once the flip is past halfway
  };

  // ---------- Setup ----------
  const $ = (s) => document.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const stage = $('#stage');
  const layer = $('#cards');
  const deckEl = $('#deck');
  const slotsEl = $('#slots');
  const seatsEl = $('#seats');
  const chooseEl = $('#choose');
  const tableEl = $('#table');
  const revealEl = $('#reveal');
  const heroWrap = $('#hero-wrap');
  const backEl = $('#back');

  // Always plays the full animations, even with the system "reduce motion" setting on.
  // Add ?motion=reduced to the URL to see the quick, low-motion version.
  const reduced = new URLSearchParams(location.search).get('motion') === 'reduced';
  const touch = matchMedia('(hover: none)').matches;
  if (reduced) document.body.classList.add('reduced');
  const T = (ms) => (reduced ? Math.min(ms, 150) : ms);   // durations
  const D = (ms) => (reduced ? 0 : ms);                   // delays and staggers
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  let spread = null;
  let remaining = [];   // {card, reversed} still in the deck
  let picked = [];      // {entry, el} in position order
  let fan = [];         // {entry, el} currently fanned out
  let fanCount = 0;     // how many cards the current fan started with
  let fanned = false;
  let busy = false;
  let phase = 'choose'; // choose | table | reveal
  let lifted = null;    // touch: card lifted by the first tap

  for (let i = 0; i < DECK_STACK; i++) {
    const s = document.createElement('div');
    s.className = 'stack face-back';   // stacked exactly, like the opening deck, so it reads as one clean card
    deckEl.appendChild(s);
  }

  // ---------- Fade-ups ----------
  // Shows elements one after another (each fades up 14px)
  function fxIn(els, start = 0, step = PACE.step) {
    els = els.filter(Boolean);
    els.forEach((e, i) => {
      e.style.transitionDelay = `${D(start + i * step)}ms`;
      e.classList.add('shown');
    });
    const total = D(start + Math.max(0, els.length - 1) * step) + T(PACE.fadeIn);
    setTimeout(() => els.forEach((e) => { e.style.transitionDelay = ''; }), total + 30);
    return sleep(total);
  }
  // Hides elements, last one first
  async function fxOut(els, step = PACE.stepOut) {
    els = els.filter(Boolean);
    const n = els.length;
    els.forEach((e, i) => {
      e.style.transitionDelay = `${D((n - 1 - i) * step)}ms`;
      e.classList.remove('shown');
    });
    await sleep(D(Math.max(0, n - 1) * step) + T(PACE.fadeOut));
    els.forEach((e) => { e.style.transitionDelay = ''; });
  }
  // Hides elements instantly (when setting up a screen before it appears)
  function fxHideNow(els) {
    els = els.filter(Boolean);
    els.forEach((e) => { e.style.transition = 'none'; e.classList.remove('shown'); });
    void stage.offsetWidth;
    els.forEach((e) => { e.style.transition = ''; });
  }
  const chooseFx = () => [$('.choose-bottom h1'), ...$$('.spread-tile')];
  const tableFx = () => [backEl, $('#intention'), $('#table .controls'), $('#table-title'), slotsEl];

  // ---------- Randomness: Fisher–Yates with secure random numbers ----------
  function randInt(n) {
    const limit = Math.floor(0x100000000 / n) * n; // reject to avoid modulo bias
    const buf = new Uint32Array(1);
    do crypto.getRandomValues(buf); while (buf[0] >= limit);
    return buf[0] % n;
  }
  function randFloat() {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return buf[0] / 0x100000000;
  }
  // 100 different starting arrangements of the deck. Each new reading picks one at random,
  // so the deck never starts from the same order (e.g. The Fool on top) before you shuffle.
  const STARTING_ORDERS = 100;
  function startingOrder(k) {
    // Small seeded generator (mulberry32): arrangement k is always the same, and all 100 differ
    let t = (k + 1) * 0x9E3779B9 >>> 0;
    const rand = () => {
      t = (t + 0x6D2B79F5) >>> 0;
      let x = Math.imul(t ^ (t >>> 15), 1 | t);
      x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
      return ((x ^ (x >>> 14)) >>> 0) / 0x100000000;
    };
    const a = CARDS.map((card) => ({ card, reversed: false }));
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  let startIndex = null;   // which starting arrangement this reading used

  function shuffleDeck(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = randInt(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    a.forEach((e) => { e.reversed = randFloat() < REVERSE_CHANCE; });
    return a;
  }

  // ---------- Geometry ----------
  function rectOf(el) {
    const s = stage.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { x: r.left - s.left, y: r.top - s.top, w: r.width, h: r.height };
  }
  // Moves a card; `ms` sets how long this move takes
  function place(el, { x, y, w, h }, rot = 0, ms) {
    if (ms != null) el.style.setProperty('--move', `${T(ms)}ms`);
    el.style.width = `${w}px`;
    el.style.height = `${h}px`;
    el.style.setProperty('--w', `${w}px`);
    el.style.transform = `translate(${x}px, ${y}px) rotate(${rot}deg)`;
  }
  // Deck sits centred on the hero line at the top of the table area
  function deckRect() {
    const r = rectOf($('#table-top'));
    const w = deckEl.offsetWidth, h = deckEl.offsetHeight;
    return { x: r.x + (r.w - w) / 2, y: r.y, w, h };
  }
  // The fan is fitted to the screen: the outermost cards (including their tilted corners)
  // stay at least FAN_EDGE px from the left and right edges of the window.
  const FAN_EDGE = 30;
  const FAN_MIN_STEP = 14;      // narrowest sliver of each card left showing; fewer cards if needed
  const fanAngle = (n) => (n > 1 ? Math.min(12, 4 + n * 0.4) * Math.PI / 180 : 0);   // shallow arc for big cards
  function fanSpan(n) {
    const top = $('#table-top').getBoundingClientRect();
    const w = deckEl.offsetWidth, h = deckEl.offsetHeight;
    const cx = top.left + top.width / 2;
    const room = Math.min(cx, document.documentElement.clientWidth - cx) - FAN_EDGE;   // centre to edge, minus margin
    const a = fanAngle(n);
    const reach = (w / 2) * Math.cos(a) + (h / 2) * Math.sin(a);   // tilted card's half-width
    return Math.max(0, Math.min(2 * (room - reach), 1000));
  }
  // How many cards fit with each still showing at least FAN_MIN_STEP px
  function fanFit(max) {
    let n = max;
    while (n > 2 && fanSpan(n) / (n - 1) < FAN_MIN_STEP) n--;
    return n;
  }
  function fanTargets(n) {
    const top = rectOf($('#table-top'));
    const w = deckEl.offsetWidth, h = deckEl.offsetHeight;
    const span = fanSpan(n);
    const maxA = fanAngle(n);
    const R = maxA ? (span / 2) / Math.sin(maxA) : 0;
    const cx = top.x + top.w / 2;
    const y0 = top.y;   // middle card's top edge sits on the hero line
    return Array.from({ length: n }, (_, i) => {
      const t = n > 1 ? -maxA + (2 * maxA * i) / (n - 1) : 0;
      return { x: cx + R * Math.sin(t) - w / 2, y: y0 + R * (1 - Math.cos(t)), w, h, rot: (t * 180) / Math.PI };
    });
  }
  const seatBox = (container, i) => container.querySelector(`.seat[data-i="${i}"] .box`);
  const seatEl = (container, i) => container.querySelector(`.seat[data-i="${i}"]`);

  // ---------- Layout rendering ----------
  function renderLayout(container, sp, kind) {
    container.innerHTML = '';
    sp.rows.forEach((row) => {
      const r = document.createElement('div');
      r.className = 'row';
      row.forEach((group) => {
        const g = document.createElement('div');
        g.className = 'group';
        group.forEach((i) => {
          const seat = document.createElement('div');
          seat.className = 'seat';
          seat.dataset.i = i;
          seat.style.setProperty('--o', i);   // phones list the cards in reading order (see styles.css)
          const fx = kind === 'large' ? ' fx' : '';
          seat.innerHTML = '<div class="box"></div>'
            + (kind === 'large' ? '<div class="meaning fx" hidden></div>' : '');
          g.appendChild(seat);
        });
        r.appendChild(g);
      });
      container.appendChild(r);
    });
  }
  // Reveal cards: as large as the opening deck, unless the width (or a second row) needs them smaller
  function sizeSeats() {
    const cs = getComputedStyle(seatsEl);
    const pad = parseFloat(cs.getPropertyValue('--pad')) || 16;
    const g = parseFloat(cs.getPropertyValue('--g')) || 24;
    const rg = parseFloat(cs.getPropertyValue('--rg')) || 48;
    const avail = stage.clientWidth - 32;
    // On phones every card sits on its own line (see styles.css), so each only has to fit the width alone
    const stacked = matchMedia('(max-width: 599px)').matches;
    const fit = stacked ? [avail - pad] : spread.rows.map((row) => {
      const cols = row.flat().length, groups = row.length;
      return (avail - (cols - groups) * g - (groups - 1) * rg) / cols - pad;
    });
    const heroW = Math.min(420, Math.max(200, innerHeight * 0.4)) * 2 / 3;
    // Every card in the reading is the same size: as big as the opening deck unless the widest row
    // needs them narrower to fit (Five Cards' row of four sets the size for its top card too)
    const w = Math.max(56, Math.floor(Math.min(...fit, heroW)));
    seatsEl.style.setProperty('--sw', `${w}px`);
  }

  // ---------- Cards ----------
  function makeCard(entry) {
    const c = entry.card;
    const el = document.createElement('div');
    el.className = 'card' + (entry.reversed ? ' reversed' : '');
    // The back is a shared CSS background (styles.css). The front picture has no src yet:
    // it only downloads once this card is picked (see loadFront), so the fan costs nothing extra.
    el.innerHTML = `<div class="inner">
      <div class="face back"></div>
      <div class="face front${c.image ? ' art' : ''}">${c.image
        ? '<img alt="" decoding="async" draggable="false">'
        : `<span class="num">${c.numeral}</span><span class="name">${c.name}</span>`}</div>
    </div>`;
    layer.appendChild(el);
    return el;
  }

  // Starts downloading a picked card's front; entry.ready resolves once it's decoded and safe to show
  function loadFront(entry, el) {
    const img = el.querySelector('.face.front img');
    if (!img || entry.ready) return;
    img.src = entry.card.image;
    entry.ready = img.decode().catch(() => {});   // a failed load still lets the card turn
  }

  // ---------- Hint text ----------
  function updateHint(msg) {
    const h = $('#hint');
    if (msg != null) { h.textContent = msg; return; }
    if (!fanned) { h.textContent = picked.length ? 'Shuffle again to fan out the cards' : ''; return; }
    const left = spread.positions.length - picked.length;
    // No position names on screen: just how many cards are still to pick
    const n = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five' }[left];
    h.textContent = !left ? ''
      : picked.length ? (left === 1 ? 'Pick one more card' : `Pick ${n} more cards`)
      : (left === 1 ? 'Pick a card' : `Pick ${n} cards`);
  }

  // ---------- Shuffle animation: two gentle riffles ----------
  async function shuffleAnim() {
    const kids = [...deckEl.children];
    const out = deckEl.offsetWidth * 0.55;
    const anims = kids.map((k, i) => {
      const side = i % 2 ? 1 : -1;
      const away = `translate(${reduced ? 0 : side * out}px, 0) rotate(${side * 4}deg)`;
      const frames = [];
      for (let r = 0; r < 2; r++) frames.push({ transform: 'none' }, { transform: away });
      frames.push({ transform: 'none' });
      return k.animate(frames, { duration: T(PACE.shuffle), easing: 'cubic-bezier(.25,.1,.25,1)', delay: D((i % 2) * 70) });
    });
    await Promise.all(anims.map((a) => a.finished));
  }

  // ---------- Fan ----------
  async function fanOut() {
    const n = fanFit(Math.min(FAN_SIZE, remaining.length));
    const start = deckRect();
    const targets = fanTargets(n);
    fanCount = n;
    fan = remaining.slice(0, n).map((entry, i) => {
      const el = makeCard(entry);
      el.classList.add('fan', 'instant');
      el.dataset.where = 'fan';
      el.dataset.fi = i;
      el.style.zIndex = i;
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', 'Face-down card');
      el.addEventListener('click', () => onFanClick(el, entry));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(el, entry); }
      });
      place(el, start);
      return { entry, el };
    });
    void layer.offsetWidth; // commit start positions before animating
    // The front card (top of the deck, right-hand end of the fan) leaves first and leads the sweep;
    // each card beneath follows a beat behind it, so the fan unrolls right to left
    const step = PACE.fanStagger / 2;   // half the old gap, so the whole sweep takes about as long as before
    fan.forEach(({ el }, i) => {
      el.classList.remove('instant');
      el.style.transitionDelay = `${D(Math.round((n - 1 - i) * step))}ms`;
      place(el, targets[i], targets[i].rot, PACE.fan);
    });
    deckEl.classList.add('gone');
    await sleep(T(PACE.fan) + D(Math.round((n - 1) * step)) + 50);
    fan.forEach(({ el }) => { el.style.transitionDelay = '0ms'; });
    fanned = true;
    updateHint();
  }

  async function collapseFan() {
    fanned = false;
    if (!fan.length) { deckEl.classList.remove('gone'); return; }
    const d = deckRect();
    // Drop the fan's hover lift first, so no card stays raised under the mouse as they gather
    fan.forEach(({ el }) => { el.classList.remove('lifted', 'fan'); place(el, d, 0, PACE.collapse); });
    lifted = null;
    await sleep(T(PACE.collapse) + 30);
    deckEl.classList.remove('gone');
    fan.forEach(({ el }) => el.remove());
    fan = [];
  }

  // ---------- Pick ----------
  function onFanClick(el, entry) {
    if (!fanned || busy) return;
    if (touch && lifted !== el) {           // phones: first tap lifts, second tap picks
      if (lifted) lifted.classList.remove('lifted');
      el.classList.add('lifted');
      lifted = el;
      return;
    }
    pick(el, entry);
  }

  function pick(el, entry) {
    if (!fanned || busy || el.dataset.where !== 'fan') return;
    const i = picked.length;
    picked.push({ entry, el });
    remaining = remaining.filter((e) => e !== entry);
    fan = fan.filter((f) => f.el !== el);

    el.classList.remove('fan', 'lifted');
    lifted = null;
    el.dataset.where = 'slot';
    el.tabIndex = -1;
    el.removeAttribute('role');
    el.setAttribute('aria-label', `${spread.positions[i]}: chosen card`);
    el.style.zIndex = 500 + i;
    loadFront(entry, el);   // 2–3s of animation before it can be turned: plenty of time to arrive
    place(el, rectOf(seatBox(slotsEl, i)), 0, PACE.pick);
    // The outline stays while the card slots into it, then fades once the card has landed
    const seat = seatEl(slotsEl, i);
    seat.classList.add('filled');
    setTimeout(() => seat.classList.add('landed'), T(PACE.pick));

    if (picked.length === spread.positions.length) {
      busy = true;
      updateHint('');
      setTimeout(startReveal, T(PACE.pick) + D(300));
    } else {
      updateHint();
    }
  }

  // ---------- Shuffle button ----------
  async function doShuffle() {
    if (busy || phase !== 'table') return;
    busy = true;
    const oval = $('#intention');
    if (oval.classList.contains('shown')) await fxOut([oval]);
    await collapseFan();
    remaining = shuffleDeck(remaining);
    updateHint('Shuffling…');
    await shuffleAnim();
    await fanOut();
    $('#shuffle').textContent = 'Shuffle again';
    busy = false;
  }

  // ---------- Reveal ----------
  async function startReveal() {
    // 1. Leftover fan gathers into the deck, then the table fades away (chosen cards stay)
    await collapseFan();
    deckEl.classList.add('gone');
    await fxOut([backEl, $('#table .controls'), $('#table-title'), slotsEl]);

    // 2. Switch to the reading; the chosen cards rise to the top and grow
    phase = 'reveal';
    tableEl.hidden = true;
    revealEl.hidden = false;
    $('#reveal-title').textContent = spread.name;
    $('#reveal-hint').textContent = spread.positions.length === 1
      ? 'Click the card to turn it over' : 'Click each card to turn it over';
    $('#again').hidden = true;
    fxHideNow([$('#reveal-hint'), $('#again')]);
    renderLayout(seatsEl, spread, 'large');
    sizeSeats();
    picked.forEach(({ el }, i) => {
      el.dataset.where = 'seat';
      el.classList.add('big');
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', `Turn over the ${spread.positions[i]} card`);
      el.addEventListener('click', () => flip(i));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(i); }
      });
      el.style.transitionDelay = `${D(i * PACE.riseStagger)}ms`;
      place(el, rectOf(seatBox(seatsEl, i)), 0, PACE.rise);
    });
    // 3. Position names and the hint fade up as the cards land
    const landing = T(PACE.rise) + D((picked.length - 1) * PACE.riseStagger);
    fxIn([backEl, $('#reveal-hint')], landing - D(250));
    await sleep(landing);
    picked.forEach(({ el }) => { el.style.transitionDelay = '0ms'; });
    busy = false;
  }

  async function flip(i) {
    if (busy || phase !== 'reveal') return;
    const { entry, el } = picked[i];
    if (el.classList.contains('flipped') || el.dataset.turning) return;
    // Never turn to a blank face: wait for the picture if it's still on its way
    el.dataset.turning = '1';
    await entry.ready;
    delete el.dataset.turning;
    el.classList.add('flipped');
    const c = entry.card;
    el.setAttribute('aria-label', `${spread.positions[i]}: ${c.name}${entry.reversed ? ', reversed' : ''}`);

    const m = seatEl(seatsEl, i).querySelector('.meaning');
    // The card's name, its keywords and its meaning (the reversed one if it came up reversed)
    const text = entry.reversed ? c.reversed : c.upright;
    m.innerHTML = `<p class="m-name">${esc(c.name).replace(' of ', ' <i>of</i> ')}${entry.reversed ? ' <span class="tag">Reversed</span>' : ''}</p>`
      + `<p class="m-keys">${c.keywords.map(esc).join('\u00a0· ')}</p>`
      + `<p class="m-text">${esc(text)}</p>`;
    setTimeout(() => {
      m.hidden = false;
      relayout(400);
      requestAnimationFrame(() => fxIn([m]));
    }, D(PACE.meaningDelay));

    // The hint fades away as soon as the first card is turned
    const hint = $('#reveal-hint');
    if (!hint.hidden && !hint.dataset.leaving) {
      hint.dataset.leaving = '1';
      fxOut([hint]).then(() => { hint.hidden = true; delete hint.dataset.leaving; });
    }
    // Once every card is turned, New reading appears
    if (picked.every((p) => p.el.classList.contains('flipped'))) {
      setTimeout(async () => {
        $('#again').hidden = false;
        fxIn([$('#again')]);
      }, D(PACE.meaningDelay + 300));
    }
  }

  // ---------- Opening ----------
  // How far the deck must move down to sit in the middle of the screen
  function centreIntro() {
    if (!chooseEl.classList.contains('intro')) return;
    const prev = heroWrap.style.transition;
    heroWrap.style.transition = 'none';
    chooseEl.style.setProperty('--intro-y', '0px');
    const r = heroWrap.getBoundingClientRect();
    const dy = innerHeight / 2 - (r.top + r.height / 2);
    chooseEl.style.setProperty('--intro-y', `${Math.max(0, dy)}px`);
    void heroWrap.offsetWidth;
    heroWrap.style.transition = prev;
  }

  async function openDeck() {
    if (!chooseEl.classList.contains('intro') || chooseEl.classList.contains('uncovered')) return;
    chooseEl.classList.add('uncovered');          // 1. box cover lifts straight up, then away; one card showing
    await sleep(T(1300));
    chooseEl.classList.add('splayed');            // 2. the two cards behind ease out, logo fades in
    stage.classList.add('logo-on');
    await sleep(T(650));
    chooseEl.classList.remove('intro');           // 3. deck moves up to the top
    chooseEl.classList.add('open');
    fxIn(chooseFx(), 550);                        // 4. options fade up once the deck is most of the way
  }

  // ---------- Screens ----------
  function renderChoose() {
    const list = $('#spread-list');
    list.innerHTML = '';
    SPREADS.forEach((sp) => {
      const b = document.createElement('button');
      b.className = 'spread-tile fx';
      b.innerHTML = `<div class="layout mini" aria-hidden="true"></div>
        <span class="t-name">${sp.name}</span>
        ${sp.about.map((t) => `<span class="t-good">${t}</span>`).join('')}`;
      renderLayout(b.querySelector('.layout'), sp, 'mini');
      b.addEventListener('click', () => startTable(sp));
      list.appendChild(b);
    });
  }

  // Choose -> table: options fade down, the big deck shrinks into the table deck, the table fades up
  async function startTable(sp) {
    if (busy || !chooseEl.classList.contains('open')) return;
    busy = true;
    chooseEl.classList.remove('splayed');   // the two side cards tuck back behind the top one
    await Promise.all([fxOut(chooseFx()), sleep(T(700))]);
    const from = $('#deck-hero').getBoundingClientRect();

    spread = sp;
    startIndex = randInt(STARTING_ORDERS);           // pick one of the 100 starting arrangements at random
    remaining = startingOrder(startIndex);
    picked = []; fan = []; fanned = false; phase = 'table';
    layer.innerHTML = '';
    chooseEl.hidden = true;
    revealEl.hidden = true;
    tableEl.hidden = false;
    backEl.hidden = false;
    fxHideNow(tableFx());
    $('#table-title').textContent = sp.name;
    $('#shuffle').textContent = 'Shuffle';
    deckEl.classList.remove('gone');
    // The table's slots keep the spread's full shape, the same as the spread tile and the reading
    renderLayout(slotsEl, sp, 'small');
    updateHint();

    // Deck stays where it was; on narrow screens it eases down to the table size
    const to = deckEl.getBoundingClientRect();
    if (Math.abs(from.width - to.width) > 1 || Math.abs(from.top - to.top) > 1) {
      deckEl.animate([
        { transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})` },
        { transform: 'none' },
      ], { duration: T(PACE.deckShrink), easing: 'cubic-bezier(.2,.7,.2,1)' });
    }
    await fxIn(tableFx(), D(450));
    busy = false;
  }

  // Table or reading -> choose: everything fades, then the deck and options fade back up
  async function reset() {
    if (busy || phase === 'choose') return;
    busy = true;
    const els = phase === 'table'
      ? tableFx()
      : [backEl, ...$$('.meaning', seatsEl), $('#reveal-hint'), $('#again')];
    layer.classList.add('fading');
    await fxOut(els);

    layer.innerHTML = '';
    layer.classList.remove('fading');
    picked = []; fan = []; fanned = false; phase = 'choose'; spread = null;
    backEl.hidden = true;
    tableEl.hidden = true;
    revealEl.hidden = true;
    $('#reveal-hint').hidden = false;
    chooseEl.hidden = false;
    fxHideNow(chooseFx());
    scrollTo(0, 0);
    chooseEl.classList.remove('splayed');
    heroWrap.animate([
      { opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' },
    ], { duration: T(PACE.fadeIn), easing: 'cubic-bezier(.2,.7,.2,1)' });
    setTimeout(() => chooseEl.classList.add('splayed'), D(250));
    await fxIn(chooseFx(), D(200));
    busy = false;
  }

  // Keep cards in place when the window size (or the layout under them) changes
  function relayout(ms = 0) {
    if (phase === 'table') {
      if (fanned) {
        const t = fanTargets(fanCount);
        fan.forEach(({ el }) => { const k = +el.dataset.fi; place(el, t[k], t[k].rot, ms); });
      }
      picked.forEach(({ el }, i) => place(el, rectOf(seatBox(slotsEl, i)), 0, ms));
    } else if (phase === 'reveal') {
      sizeSeats();
      picked.forEach(({ el }, i) => place(el, rectOf(seatBox(seatsEl, i)), 0, ms));
    }
  }
  let resizeTimer;
  addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { relayout(0); centreIntro(); }, 100);
  });

  $('#begin').addEventListener('click', openDeck);
  $('#shuffle').addEventListener('click', doShuffle);
  // "← Spreads" and "New reading →": once any card has been chosen, ask before throwing the reading away.
  // Same pop-up for both; only the heading and the leave button's wording change.
  const confirmEl = $('#confirm');
  let confirmResolve = null;
  const LEAVE_TEXT = {
    back: { title: 'Leave this reading?', leave: 'Leave' },
    again: { title: 'Start a new reading?', leave: 'Start a new reading' },
  };
  function askToLeave(kind = 'back') {
    $('#confirm-title').textContent = LEAVE_TEXT[kind].title;
    $('#confirm-leave').textContent = LEAVE_TEXT[kind].leave;
    return new Promise((resolve) => {
      confirmResolve = resolve;
      confirmEl.hidden = false;
      void confirmEl.offsetWidth;
      confirmEl.classList.add('shown');
      $('#confirm-stay').focus();
    });
  }
  async function closeConfirm(leave) {
    if (!confirmResolve) return;
    const resolve = confirmResolve;
    confirmResolve = null;
    confirmEl.classList.remove('shown');
    await sleep(T(PACE.fadeOut));
    confirmEl.hidden = true;
    resolve(leave);
  }
  $('#confirm-stay').addEventListener('click', () => closeConfirm(false));
  $('#confirm-leave').addEventListener('click', () => closeConfirm(true));
  confirmEl.addEventListener('click', (e) => { if (e.target === confirmEl) closeConfirm(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeConfirm(false); });

  backEl.addEventListener('click', async () => {
    if (busy || confirmResolve) return;
    if (picked.length && !(await askToLeave())) { backEl.focus(); return; }
    reset();
  });
  $('#again').addEventListener('click', async () => {
    if (busy || confirmResolve) return;
    if (!(await askToLeave('again'))) { $('#again').focus(); return; }
    reset();
  });

  function esc(t) { return String(t).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch])); }

  renderChoose();
  chooseEl.classList.add('no-anim');
  centreIntro();
  void chooseEl.offsetWidth;
  chooseEl.classList.remove('no-anim');

  // Exposed for testing in the console
  window.tarot = { shuffleDeck, startingOrder, state: () => ({ spread, remaining, picked, fan, phase, busy, fanned, startIndex }) };
})();
