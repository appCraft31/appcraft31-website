/*
 * Jeux web (public/play/*) : mesure des parties et liens vers le site.
 *
 * Mesure sans cookie ni identifiant, dans Vercel Web Analytics comme le reste
 * du site (voir campaign.js) : un événement `play_start` / `play_complete`, et
 * la même chose en page virtuelle `/play-event/<étape>/<jeu>/<provenance>`,
 * lisible dans l'onglet « Pages » de l'offre gratuite. La provenance
 * (`window.ac31Source`) vient de campaign.js : campagne, moteur de recherche,
 * assistant IA ou `site`.
 */

export function trackPlay(game, step, lang) {
  try {
    const source = window.ac31Source || 'site';
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    window.va('event', { name: `play_${step}`, data: { game, lang, source } });
    window.va('pageview', {
      route: '/play-event/[step]/[game]/[source]',
      path: `/play-event/${step}/${game}/${source}`,
    });
  } catch (error) {
    /* La mesure ne doit jamais gêner la partie. */
  }
}

const SITE_LANGS = ['fr', 'en', 'ja', 'ko', 'es', 'de'];

/**
 * Le HTML statique est en français : ses liens visent les pages françaises du
 * site (`/fr/apps/…`, `/fr/guides/…`). Quand le jeu s'affiche dans une autre
 * langue, ils suivent : page produit dans la langue du jeu, guide anglais
 * (`data-href-en`) hors français.
 */
export function localizeSiteLinks(game, lang) {
  const prefix = lang === 'en' || !SITE_LANGS.includes(lang) ? '' : `/${lang}`;
  document.querySelectorAll(`a[href$="apps/${game}.html"]`).forEach((link) => {
    link.href = `${prefix}/apps/${game}.html`;
  });
  document.querySelectorAll('a.ac31-gamebar-brand').forEach((link) => {
    link.href = prefix ? `${prefix}.html` : '/';
  });
  if (lang !== 'fr') {
    document.querySelectorAll('a[data-href-en]').forEach((link) => {
      link.href = link.dataset.hrefEn;
    });
  }
}
