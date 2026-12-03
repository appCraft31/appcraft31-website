/*
 * Suivi de campagne, sans cookie ni stockage ni identifiant.
 *
 * Chargé par toutes les pages du site (SiteShell) et par les jeux jouables
 * (public/play/*). Trois rôles :
 *  1. reporter la campagne de l'adresse (utm_source, utm_campaign…) sur les
 *     liens App Store (`pt` + `ct`, lus par App Store Connect) et Google Play
 *     (`referrer`, lu par la Play Console) ;
 *  2. la conserver quand le visiteur passe d'une page du site à l'autre, en
 *     la recopiant dans l'adresse du lien (rien n'est mémorisé) ;
 *  3. compter dans Vercel Web Analytics les arrivées de campagne (page
 *     virtuelle `/from/<source>/<page>`) et les clics vers les boutiques
 *     (événement `store_click` et page virtuelle `/go/<boutique>/<app>/<source>`).
 *
 * Sans campagne dans l'adresse, les liens sont marqués `site` : cela mesure ce
 * que le site apporte de lui-même.
 */
(function () {
  'use strict';

  // Jeton fournisseur App Store Connect du compte AppCraft31 (public : il figure dans chaque lien de campagne).
  var PROVIDER_TOKEN = '118004395';
  var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];

  var query = new URLSearchParams(location.search);
  var campaign = {};
  KEYS.forEach(function (key) {
    // Jeu de caractères restreint : rien de saisi par un tiers ne part tel quel vers les boutiques.
    var value = (query.get(key) || '').toLowerCase().replace(/[^a-z0-9_.-]/g, '').slice(0, 40);
    if (value) campaign[key] = value;
  });
  var hasCampaign = !!campaign.utm_source;
  var source = campaign.utm_source || 'site';

  // File d'attente de Vercel Web Analytics, si son script n'est pas encore chargé.
  window.va =
    window.va ||
    function () {
      (window.vaq = window.vaq || []).push(arguments);
    };

  // Arrivée depuis une campagne : une page virtuelle `/from/<source>/<page>`,
  // lisible dans l'onglet « Pages » (le panneau UTM de Vercel est payant).
  if (hasCampaign) {
    try {
      window.va('pageview', {
        route: '/from/[source]',
        path: '/from/' + source + location.pathname,
      });
    } catch (error) {
      /* Sans conséquence pour le visiteur. */
    }
  }

  function appOf(link, fallback) {
    var holder = link.closest('[data-app]');
    return (holder && holder.getAttribute('data-app')) || fallback;
  }

  function count(store, app) {
    try {
      window.va('event', {
        name: 'store_click',
        data: { app: app, store: store, source: source, campaign: campaign.utm_campaign || '' },
      });
      window.va('pageview', {
        route: '/go/[store]/[app]/[source]',
        path: '/go/' + store + '/' + app + '/' + source,
      });
    } catch (error) {
      /* La mesure ne doit jamais empêcher d'ouvrir la boutique. */
    }
  }

  function onClick(event) {
    var target = event.target;
    var link = target && target.closest ? target.closest('a[href]') : null;
    if (!link) return;

    var url;
    try {
      url = new URL(link.href, location.href);
    } catch (error) {
      return;
    }

    if (url.hostname === 'apps.apple.com') {
      var id = (url.pathname.match(/id\d+/) || [])[0];
      if (!id) return;
      // Sans vitrine imposée (`/fr/`) : l'App Store ouvre celle du visiteur.
      link.href =
        'https://apps.apple.com/app/apple-store/' + id +
        '?pt=' + PROVIDER_TOKEN +
        '&ct=' + encodeURIComponent(campaign.utm_campaign || (hasCampaign ? 'bio_' + source : 'site')) +
        '&mt=8';
      count('ios', appOf(link, id));
      return;
    }

    if (url.hostname === 'play.google.com') {
      var pkg = url.searchParams.get('id') || '';
      if (!url.searchParams.has('referrer')) {
        var referrer = new URLSearchParams();
        referrer.set('utm_source', hasCampaign ? source : 'appcraft31.app');
        referrer.set('utm_medium', campaign.utm_medium || (hasCampaign ? 'social' : 'website'));
        if (campaign.utm_campaign) referrer.set('utm_campaign', campaign.utm_campaign);
        if (campaign.utm_content) referrer.set('utm_content', campaign.utm_content);
        url.searchParams.set('referrer', referrer.toString());
        link.href = url.toString();
      }
      count('android', appOf(link, pkg.split('.').pop() || 'app'));
      return;
    }

    // Lien interne : la campagne suit le visiteur, dans l'adresse.
    if (!hasCampaign || url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.hash) return;
    if (!/^https?:$/.test(url.protocol)) return;

    KEYS.forEach(function (key) {
      if (campaign[key] && !url.searchParams.has(key)) url.searchParams.set(key, campaign[key]);
    });
    // Les jeux jouables suivent la langue de la page d'où l'on vient.
    var pageLang = document.documentElement.lang || '';
    if (url.pathname.indexOf('/play/') === 0 && !url.searchParams.has('lang') && pageLang && pageLang !== 'fr') {
      url.searchParams.set('lang', pageLang.slice(0, 2));
    }
    link.href = url.toString();

    // Un lien géré par le routeur du site ignorerait l'adresse modifiée :
    // pour un clic simple, on navigue nous-mêmes.
    var plainClick =
      event.type === 'click' && event.button === 0 &&
      !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey &&
      (!link.target || link.target === '_self') && !link.hasAttribute('download');
    if (plainClick) {
      event.preventDefault();
      event.stopPropagation();
      location.assign(link.href);
    }
  }

  document.addEventListener('click', onClick, true);
  document.addEventListener('auxclick', onClick, true);
})();
