import { LANGS, type Lang } from './types';

/**
 * Adresses du jeu web Tinta (grille du jour).
 *
 * Contrairement au reste du site, le chemin se traduit : `/jouer/tinta.html`
 * en français, `/<lang>/play/tinta.html` ailleurs. C'est une URL qu'on
 * partage dans un message (« Tinta #44 · ★★★ … »), donc elle doit se lire
 * dans la langue du joueur ; « play » est compris partout hors du français.
 * Le `.html` suit la règle du site (export statique sans `trailingSlash`) ;
 * `vercel.json` réécrit en plus la forme courte sans extension.
 */
export function tintaPlayPath(lang: Lang): string {
  return lang === 'fr' ? '/jouer/tinta.html' : `/${lang}/play/tinta.html`;
}

/** Les six adresses, pour le sélecteur de langue et les `hreflang`. */
export function tintaPlayUrls(): Record<Lang, string> {
  return Object.fromEntries(LANGS.map((l) => [l, tintaPlayPath(l)])) as Record<Lang, string>;
}

/** Fiche App Store de Tinta (lien court, sans storefront imposé). */
export const TINTA_APP_STORE = 'https://apps.apple.com/app/id6787122341';

/** Fiche Google Play de Tinta (en ligne, vérifié le 4 décembre 2026). */
export const TINTA_GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=com.appcraft31.tinta';

/**
 * Adresses d'un jeu web statique (`public/play/<jeu>/`) : la page française
 * d'origine, et la version anglaise écrite par `scripts/build-play-locales.mjs`
 * — servie aussi aux langues que le jeu ne parle pas.
 */
export function playUrls(game: 'binero' | 'zellige' | 'meliz'): Record<Lang, string> {
  const en = `/play/${game}/en.html`;
  return { fr: `/play/${game}/`, en, ja: en, ko: en, es: en, de: en };
}
