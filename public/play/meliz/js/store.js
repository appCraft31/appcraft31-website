/**
 * Persistance locale (localStorage) : série de la grille du jour.
 * Équivalent web de DailyRepository.kt.
 * Tout reste sur l'appareil, rien n'est envoyé à un serveur.
 */

import { nextStreak } from './daily.js';

const DAILY_KEY = 'meliz.web.daily';

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // Navigation privée ou quota plein : le jeu reste jouable sans persistance.
  }
}

// -------------------------------------------------------------------- daily

export function dailyState() {
  const s = read(DAILY_KEY, {});
  return { streak: s.streak || 0, lastCompletedKey: s.lastCompletedKey || null };
}

/**
 * Idempotent : ne compte que la première victoire d'une journée donnée.
 * Retourne la série résultante.
 */
export function recordDailyCompletion(todayKey, yesterdayKey) {
  const { streak, lastCompletedKey } = dailyState();
  if (lastCompletedKey === todayKey) return streak;
  const next = nextStreak(lastCompletedKey, todayKey, yesterdayKey, streak);
  write(DAILY_KEY, { streak: next, lastCompletedKey: todayKey });
  return next;
}
