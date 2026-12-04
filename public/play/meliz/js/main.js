/**
 * Câblage de la page : menu ↔ partie ↔ victoire.
 * Équivalent web de MelizApp.kt (navigation) et GameScreen.kt (assemblage).
 *
 * La version web ne propose que la grille du jour, jouable une fois par jour :
 * le reste (grilles à volonté, thèmes, mode histoire) est l'argument des apps,
 * mis en avant par le bloc #mobile-cta après la victoire.
 */

import { localizeSiteLinks, trackPlay } from '../../../assets/play-track.js';
import { Game, formatTime } from './game.js';
import { currentDates, themeForSeed, isCompletedToday, DAILY_DIFFICULTY } from './daily.js';
import * as store from './store.js';
import { detectLanguage, createTranslator } from './strings.js';
import { buildGrid, attachGestures, renderGrid, renderWords, renderHud, renderSelectionLine } from './ui.js';

const lang = detectLanguage();
const t = createTranslator(lang);
document.documentElement.lang = lang;

const el = (id) => document.getElementById(id);

const refs = {
  menu: el('menu'),
  board: el('board'),
  victory: el('victory'),
  grid: el('grid'),
  selectionLine: el('selection-line'),
  words: el('words'),
  timer: el('timer'),
  progress: el('progress'),
  hintButton: el('hint'),
  hintCount: el('hint-count'),
  pauseButton: el('pause'),
  quitButton: el('quit'),
  boardTitle: el('board-title'),
  pauseOverlay: el('pause-overlay'),
  mobileCta: el('mobile-cta'),
  menuCtaSlot: el('menu-cta-slot'),
};

let game = null;
let cells = [];
let dates = currentDates();

// ---------------------------------------------------------------- traduction

/** Traduit les nœuds porteurs d'un data-i18n (libellés statiques de la page). */
function translateStatic() {
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((node) => {
    node.alt = t(node.dataset.i18nAlt);
  });
}

// --------------------------------------------------------------------- menu

function isDailyDone() {
  return isCompletedToday(store.dailyState().lastCompletedKey, dates.todayKey);
}

/** Le bloc « disponible sur mobile » est un seul nœud, déplacé selon l'écran. */
function placeMobileCta(container) {
  container.appendChild(refs.mobileCta);
}

function renderDailyCard() {
  dates = currentDates(); // la page a pu rester ouverte après minuit
  const { streak } = store.dailyState();
  const done = isDailyDone();
  const theme = themeForSeed(dates.seed);

  el('daily-theme').textContent = t(`theme.${theme.id}`);
  el('daily-status').textContent = done ? t('menu.daily_done') : t('menu.daily_sub');
  el('daily-play').hidden = done;
  const streakNode = el('daily-streak');
  streakNode.textContent = t('menu.streak', { n: streak });
  streakNode.hidden = streak === 0;

  // Grille déjà faite : on invite à continuer sur mobile, sans bouton Jouer.
  placeMobileCta(done ? refs.menuCtaSlot : refs.victory);
}

// ------------------------------------------------------------------- partie

function show(screen) {
  refs.menu.hidden = screen !== 'menu';
  refs.board.hidden = screen !== 'board';
  refs.victory.hidden = screen !== 'victory';
}

async function startDaily() {
  if (game) game.destroy();
  trackPlay('meliz', 'start', lang);

  const theme = themeForSeed(dates.seed);
  game = new Game({
    theme,
    difficulty: DAILY_DIFFICULTY,
    languageCode: lang,
    isDaily: true,
    seed: dates.seed,
    onChange: render,
  });

  refs.boardTitle.textContent = `${t('menu.daily')} · ${t(`theme.${theme.id}`)}`;
  cells = [];
  refs.grid.innerHTML = `<p class="muted loading">${t('game.loading')}</p>`;
  refs.words.innerHTML = '';
  refs.pauseOverlay.hidden = true;
  show('board');

  await game.start();
  cells = buildGrid(refs.grid, game);
  render();
}

function render() {
  if (!game) return;
  if (cells.length) renderGrid(cells, game);
  renderSelectionLine(refs.selectionLine, game);
  renderWords(refs.words, game);
  renderHud(refs, game, t);
  refs.pauseOverlay.hidden = !game.isPaused;
  if (game.isFinished && refs.victory.hidden) showVictory();
}

function handleSelectionEnd(result) {
  if (result === 'invalid') {
    refs.grid.classList.add('shake');
    setTimeout(() => refs.grid.classList.remove('shake'), 300);
  }
}

// ------------------------------------------------------------------ victoire

function showVictory() {
  el('victory-time').textContent = formatTime(game.elapsedSeconds);
  el('victory-score').textContent = game.points;

  const streak = store.recordDailyCompletion(dates.todayKey, dates.yesterdayKey);
  trackPlay('meliz', 'complete', lang);
  el('victory-streak').textContent = streak;

  placeMobileCta(refs.victory);
  show('victory');
}

function shareText() {
  return t('share.text', {
    date: dates.todayKey,
    time: formatTime(game.elapsedSeconds),
    words: game.words.length,
    points: game.points,
  });
}

async function share() {
  const text = `${shareText()}\n${location.href}`;
  if (navigator.share) {
    try {
      await navigator.share({ title: 'Mêliz', text });
      return;
    } catch (e) {
      // Partage annulé : on retombe sur la copie.
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    const button = el('share');
    const label = button.textContent;
    button.textContent = t('victory.copied');
    setTimeout(() => { button.textContent = label; }, 2000);
  } catch (e) {
    window.prompt(t('victory.share'), text);
  }
}

// ------------------------------------------------------------------ écoutes

el('daily-play').addEventListener('click', () => {
  // Rafraîchit la date et refuse une grille déjà terminée (autre onglet…).
  renderDailyCard();
  if (isDailyDone()) return;
  startDaily();
});

refs.hintButton.addEventListener('click', () => game && game.revealHint());
refs.pauseButton.addEventListener('click', () => game && game.togglePause());
refs.pauseOverlay.addEventListener('click', () => game && game.togglePause());

function backToMenu() {
  if (game) game.destroy();
  game = null;
  cells = [];
  refs.pauseOverlay.hidden = true;
  refs.board.classList.remove('paused');
  renderDailyCard();
  show('menu');
}

refs.quitButton.addEventListener('click', backToMenu);
el('victory-menu').addEventListener('click', backToMenu);
el('share').addEventListener('click', share);

// Gestes branchés une seule fois : `() => game` fournit la partie courante.
attachGestures(refs.grid, () => game, { onSelectionEnd: handleSelectionEnd });

translateStatic();
localizeSiteLinks('meliz', lang);
renderDailyCard();
show('menu');
