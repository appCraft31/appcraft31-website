/**
 * Binero web : menu, partie, victoire. Le site ne propose qu'une grille : la
 * grille du jour Normal (10×10), jouable une fois par jour ; le reste (mode
 * libre, Facile et Expert du jour, mode histoire) est dans l'app. La logique de
 * partie suit `GameViewModel.swift` (cycle vide → 0 → 1 → vide, indices qui
 * révèlent une case juste, recommencer sans effacer les indices ni le chrono) ;
 * le moteur est dans engine.js.
 */

import { localizeSiteLinks, trackPlay } from '../../../assets/play-track.js';
import { DAILY_DIFFICULTIES, computeConflicts, currentDayKey, generateDaily } from './engine.js';
import { createTranslator, detectLanguage } from './strings.js';
import * as store from './store.js';

const lang = detectLanguage();
const t = createTranslator(lang);
document.documentElement.lang = lang;

const HINTS_PER_GAME = 3;
/** La seule grille du site. Le slot `daily.normal` reste celui des versions précédentes. */
const DAILY_ID = 'normal';
const DAILY_SLOT = `daily.${DAILY_ID}`;
const STORE_LINKS = {
  appStore: 'https://apps.apple.com/fr/app/binero-sudoku-binaire/id6782013644',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.appcraft31.binero',
};

const el = (id) => document.getElementById(id);
const refs = {
  menu: el('menu'), board: el('board'), victory: el('victory'),
  grid: el('grid'), timer: el('timer'), progress: el('progress'),
  title: el('board-title'), subtitle: el('board-subtitle'),
  hint: el('hint'), hintCount: el('hint-count'), undo: el('undo'), restart: el('restart'),
  pause: el('pause'), quit: el('quit'), pauseOverlay: el('pause-overlay'),
};

let game = null;
let cells = [];

const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

// ----------------------------------------------------------------- textes

function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
}

/** Prochain changement de grille : 7 h UTC, soit 8 h ou 9 h en France selon la saison. */
function nextReset() {
  const now = new Date();
  const reset = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 7));
  if (reset <= now) reset.setUTCDate(reset.getUTCDate() + 1);
  return reset;
}

/** Heure locale du changement de grille. */
function resetHour() {
  return nextReset().toLocaleTimeString(lang, { hour: 'numeric', minute: '2-digit' });
}

/** Vrai si la prochaine grille arrive avant minuit, heure locale (on joue entre 0 h et 8 h). */
function resetIsToday() {
  return nextReset().toDateString() === new Date().toDateString();
}

// ------------------------------------------------------------------- menu

function segmented(container, items, active, onPick) {
  container.innerHTML = '';
  for (const item of items) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'seg' + (item.id === active ? ' active' : '');
    button.innerHTML = `<strong>${item.label}</strong><span>${item.sub}</span>`;
    button.addEventListener('click', () => {
      container.querySelectorAll('.seg').forEach((b) => b.classList.remove('active'));
      button.classList.add('active');
      onPick(item.id);
    });
    container.appendChild(button);
  }
}

/** Bloc « Binero est disponible sur mobile » : écran de victoire et menu une fois la grille faite. */
function renderMobile(container) {
  container.innerHTML =
    `<h2>${t('mobile.title')}</h2>` +
    `<p class="muted">${t('mobile.sub')}</p>` +
    `<div class="badges" data-app="binero">` +
    `<a href="${STORE_LINKS.appStore}" target="_blank" rel="noopener">` +
    `<img src="/assets/app-store-badge.svg" alt="${t('mobile.app_store')}" width="150" height="50" /></a>` +
    `<a href="${STORE_LINKS.googlePlay}" target="_blank" rel="noopener">` +
    `<img src="/assets/google-play-badge.svg" alt="${t('mobile.google_play')}" width="169" height="50" /></a>` +
    `</div>`;
}

function renderMenu() {
  const prefs = store.prefs();
  const dayKey = currentDayKey();
  const { size } = DAILY_DIFFICULTIES[DAILY_ID];
  const result = store.dailyResult(dayKey, DAILY_ID);
  const saved = store.loadGame(DAILY_SLOT, dayKey);

  el('daily-sub').textContent = result
    ? t(resetIsToday() ? 'menu.daily_done_soon' : 'menu.daily_done_long', { time: formatTime(result.time), hour: resetHour() })
    : t('menu.daily_sub', { hour: resetHour() });
  el('daily-date').textContent = new Date(`${dayKey}T12:00:00Z`).toLocaleDateString(lang, {
    weekday: 'long', day: 'numeric', month: 'long',
  });
  el('daily-size').textContent = `${t('daily.normal')} · ${size}×${size}`;

  const status = el('daily-status');
  status.textContent = result
    ? t('menu.daily_done', { time: formatTime(result.time) })
    : t(saved ? 'menu.daily_resume' : 'menu.daily_todo');
  status.hidden = Boolean(result); // le sous-titre donne déjà le temps

  const streak = store.activeStreak(dayKey);
  el('daily-streak').textContent = t('menu.streak', { n: streak });
  el('daily-streak').hidden = streak === 0;

  // Une seule partie par jour : grille faite, plus de bouton Jouer, place aux stores.
  el('daily-play').hidden = Boolean(result);
  el('daily-play').textContent = saved ? t('menu.resume') : t('menu.play');
  el('menu-mobile').hidden = !result;
  if (result) renderMobile(el('menu-mobile'));

  el('opt-help').checked = prefs.help;
  segmented(
    el('look-list'),
    ['digits', 'colors', 'bw'].map((id) => ({ id, label: t(`look.${id}`), sub: lookSample(id) })),
    prefs.look,
    (id) => { store.savePrefs({ look: id }); applyLook(); },
  );
  applyLook();
}

function lookSample(id) {
  const tile = (v) => `<i class="sample look-${id} v${v}">${id === 'digits' ? v : ''}</i>`;
  return `${tile(0)}${tile(1)}`;
}

function applyLook() {
  const look = store.prefs().look;
  refs.grid.dataset.look = look;
  document.querySelectorAll('.legend').forEach((node) => { node.dataset.look = look; });
}

function show(screen) {
  refs.menu.hidden = screen !== 'menu';
  refs.board.hidden = screen !== 'board';
  refs.victory.hidden = screen !== 'victory';
  window.scrollTo({ top: 0 });
}

// ----------------------------------------------------------------- partie

function startGame() {
  const dayKey = currentDayKey();
  // Déjà faite aujourd'hui (autre onglet, retour arrière) : on reste au menu.
  if (store.dailyResult(dayKey, DAILY_ID)) { renderMenu(); show('menu'); return; }
  const saved = store.loadGame(DAILY_SLOT, dayKey);
  const puzzle = saved ? saved.puzzle : generateDaily(dayKey, DAILY_ID);
  if (!saved) trackPlay('binero', 'start', lang);

  game = {
    difficulty: DAILY_ID, dayKey, slot: DAILY_SLOT, context: dayKey, puzzle,
    board: saved ? saved.board : puzzle.givens.slice(),
    elapsed: saved ? saved.elapsed : 0,
    hintsUsed: saved ? saved.hintsUsed : 0,
    history: [],
    paused: false,
    finished: false,
    cursor: -1,
    flash: -1,
  };

  const n = puzzle.size;
  refs.title.textContent = t('game.daily_title');
  refs.subtitle.textContent = `${t('daily.normal')} · ${n}×${n}`;

  buildGrid(n);
  show('board');
  persist();
  render();
}

function persist() {
  if (!game || game.finished) return;
  store.saveGame(game.slot, {
    context: game.context, puzzle: game.puzzle, board: game.board,
    elapsed: game.elapsed, hintsUsed: game.hintsUsed,
  });
}

function buildGrid(n) {
  refs.grid.innerHTML = '';
  refs.grid.style.setProperty('--n', n);
  refs.grid.classList.toggle('dense', n >= 12);
  cells = [];
  for (let i = 0; i < n * n; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.dataset.index = i;
    // Délai de la vague de victoire : en diagonale, depuis le coin haut gauche.
    cell.style.setProperty('--d', (Math.floor(i / n) + (i % n)) * 35);
    cell.setAttribute('role', 'gridcell');
    refs.grid.appendChild(cell);
    cells.push(cell);
  }
}

function render() {
  if (!game) return;
  const { puzzle, board } = game;
  const conflicts = store.prefs().help ? computeConflicts(board, puzzle.size) : new Set();

  for (let i = 0; i < cells.length; i++) {
    const cell = cells[i];
    const v = board[i];
    const given = puzzle.givens[i] !== -1;
    let cls = 'cell';
    if (v !== -1) cls += ` v${v}`;
    if (given) cls += ' given';
    if (conflicts.has(i)) cls += ' bad';
    if (i === game.cursor) cls += ' cursor';
    if (i === game.flash) cls += ' hinted';
    if (cell.className !== cls) cell.className = cls;
    const text = v === -1 ? '' : String(v);
    if (cell.textContent !== text) cell.textContent = text;
  }

  const editable = puzzle.givens.filter((v) => v === -1).length;
  const filled = puzzle.givens.reduce((sum, v, i) => sum + (v === -1 && board[i] !== -1 ? 1 : 0), 0);
  refs.progress.textContent = t('game.progress', { n: editable ? Math.floor((filled * 100) / editable) : 0 });
  refs.timer.textContent = formatTime(game.elapsed);

  const hintsLeft = HINTS_PER_GAME - game.hintsUsed;
  refs.hintCount.textContent = Math.max(0, hintsLeft);
  refs.hint.disabled = hintsLeft <= 0 || game.finished;
  refs.hint.title = t('game.hints_left', { n: Math.max(0, hintsLeft) });
  refs.undo.disabled = game.history.length === 0;

  const pauseLabel = game.paused ? t('game.resume') : t('game.pause');
  refs.pause.querySelector('.sr').textContent = pauseLabel;
  refs.pause.title = pauseLabel;
  refs.pause.classList.toggle('is-paused', game.paused);
  refs.board.classList.toggle('paused', game.paused);
  refs.pauseOverlay.hidden = !game.paused;
}

function setCell(index, value, { record = true } = {}) {
  if (!game || game.finished || game.paused) return;
  if (game.puzzle.givens[index] !== -1) return;
  const previous = game.board[index];
  if (previous === value) return;
  if (record) game.history.push({ index, previous });
  game.board[index] = value;
  afterMove();
}

function cycle(index, backwards = false) {
  const v = game.board[index];
  const next = backwards ? (v === -1 ? 1 : v === 1 ? 0 : -1) : (v === -1 ? 0 : v === 0 ? 1 : -1);
  setCell(index, next);
}

function afterMove() {
  const { board, puzzle } = game;
  // Grille pleine et sans infraction : c'est la solution (elle est unique).
  if (!board.includes(-1) && computeConflicts(board, puzzle.size).size === 0) {
    finish();
    return;
  }
  persist();
  render();
}

function useHint() {
  if (!game || game.finished || game.paused) return;
  if (game.hintsUsed >= HINTS_PER_GAME) return;
  const { board, puzzle } = game;
  const candidates = [];
  for (let i = 0; i < board.length; i++) {
    if (puzzle.givens[i] === -1 && board[i] !== puzzle.solution[i]) candidates.push(i);
  }
  if (!candidates.length) return;
  const pick = candidates[Math.floor(Math.random() * candidates.length)];
  game.hintsUsed++;
  game.flash = pick;
  setTimeout(() => { if (game && game.flash === pick) { game.flash = -1; render(); } }, 1400);
  setCell(pick, puzzle.solution[pick]);
}

function undo() {
  if (!game || game.finished || game.paused) return;
  const last = game.history.pop();
  if (!last) return;
  game.board[last.index] = last.previous;
  afterMove();
}

/** Recommencer : cases vidées ; les indices restent comptés, le chrono continue. */
function restart() {
  if (!game || game.finished) return;
  game.board = game.puzzle.givens.slice();
  game.history = [];
  game.paused = false;
  persist();
  render();
}

function togglePause() {
  if (!game || game.finished) return;
  game.paused = !game.paused;
  render();
}

function backToMenu() {
  persist();
  game = null;
  renderMenu();
  show('menu');
}

// --------------------------------------------------------------- victoire

function finish() {
  game.finished = true;
  game.cursor = -1;
  store.clearGame(game.slot);
  render();
  refs.grid.classList.add('solved');

  const streak = store.completeDaily(game.dayKey, game.difficulty, game.elapsed, game.hintsUsed);
  trackPlay('binero', 'complete', lang);

  el('victory-time').textContent = formatTime(game.elapsed);
  el('victory-hints').textContent = game.hintsUsed;
  el('victory-streak').textContent = streak;
  renderMobile(el('victory-mobile'));

  // Un temps pour voir la grille résolue s'illuminer avant l'écran de fin.
  setTimeout(() => {
    refs.grid.classList.remove('solved');
    show('victory');
  }, 900);
}

async function share() {
  const d = DAILY_DIFFICULTIES[game.difficulty];
  const date = new Date(`${game.dayKey}T12:00:00Z`).toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' });
  const streak = store.activeStreak(game.dayKey);
  const lines = [
    t('share.title', { date }),
    t('share.line', { difficulty: t(`daily.${d.id}`), size: d.size, time: formatTime(game.elapsed), hints: game.hintsUsed }),
  ];
  if (streak > 1) lines.push(t('share.streak', { n: streak }));
  lines.push(`https://appcraft31.app/play/binero/${lang === 'fr' ? '' : 'en.html'}`);
  const text = lines.join('\n');

  if (navigator.share) {
    try { await navigator.share({ title: 'Binero', text }); return; } catch { /* annulé : on copie */ }
  }
  try {
    await navigator.clipboard.writeText(text);
    const button = el('share');
    const label = button.textContent;
    button.textContent = t('victory.copied');
    setTimeout(() => { button.textContent = label; }, 2000);
  } catch { /* presse-papiers refusé */ }
}

// ------------------------------------------------------------- événements

refs.grid.addEventListener('click', (e) => {
  const cell = e.target.closest('.cell');
  if (!cell || !game) return;
  game.cursor = Number(cell.dataset.index);
  cycle(game.cursor);
});

refs.grid.addEventListener('contextmenu', (e) => {
  const cell = e.target.closest('.cell');
  if (!cell || !game) return;
  e.preventDefault();
  game.cursor = Number(cell.dataset.index);
  cycle(game.cursor, true);
});

refs.grid.addEventListener('keydown', (e) => {
  if (!game || game.finished) return;
  const n = game.puzzle.size;
  if (game.cursor < 0) game.cursor = 0;
  const r = Math.floor(game.cursor / n);
  const c = game.cursor % n;
  const moves = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
  if (moves[e.key]) {
    e.preventDefault();
    const [dr, dc] = moves[e.key];
    game.cursor = Math.min(n - 1, Math.max(0, r + dr)) * n + Math.min(n - 1, Math.max(0, c + dc));
    render();
  } else if (e.key === '0' || e.key === '1') {
    e.preventDefault();
    setCell(game.cursor, Number(e.key));
  } else if (e.key === 'Backspace' || e.key === 'Delete') {
    e.preventDefault();
    setCell(game.cursor, -1);
  } else if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    cycle(game.cursor);
  } else if ((e.key === 'z' || e.key === 'Z') && (e.metaKey || e.ctrlKey)) {
    e.preventDefault();
    undo();
  }
});

refs.hint.addEventListener('click', useHint);
refs.undo.addEventListener('click', undo);
refs.restart.addEventListener('click', restart);
refs.pause.addEventListener('click', togglePause);
refs.pauseOverlay.addEventListener('click', togglePause);
refs.quit.addEventListener('click', backToMenu);

el('daily-play').addEventListener('click', startGame);
el('opt-help').addEventListener('change', (e) => store.savePrefs({ help: e.target.checked }));
el('victory-menu').addEventListener('click', backToMenu);
el('share').addEventListener('click', share);

// Le chrono ne tourne que partie visible, active et non en pause.
setInterval(() => {
  if (!game || game.finished || game.paused || document.hidden || refs.board.hidden) return;
  game.elapsed++;
  refs.timer.textContent = formatTime(game.elapsed);
  if (game.elapsed % 5 === 0) persist();
}, 1000);

document.addEventListener('visibilitychange', () => { if (document.hidden) persist(); });
window.addEventListener('pagehide', persist);

applyI18n();
localizeSiteLinks('binero', lang);
renderMenu();
show('menu');
