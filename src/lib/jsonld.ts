/**
 * Données structurées (schema.org), en JSON-LD.
 *
 * Le site n'en produisait aucune — alors que le registre porte déjà tout ce
 * qu'il faut : catégorie, icône, captures, liens store. Curieusement, la page
 * legacy `play/meliz` en avait, elle : l'ancien site était mieux équipé que le
 * nouveau sur ce point précis.
 *
 * Règle de fabrication : rien qui ne se lise dans `AppData` ou dans les textes
 * déjà écrits. En particulier **pas d'`aggregateRating`** : on n'a pas de
 * notes, et les inventer serait à la fois un mensonge et une violation des
 * règles de Google. Un balisage exact sans vignette vaut mieux qu'une vignette
 * fausse.
 *
 * Toutes les apps du studio sont gratuites au téléchargement : une app publiée
 * (avec au moins un lien store) déclare donc une `offers` à 0 €. C'est le prix
 * affiché sur sa fiche store, un fait vérifiable ; les achats intégrés
 * éventuels ne changent pas ce prix d'entrée (`free` dans le registre garde
 * son sens propre : gratuite *et* sans achat intégré).
 */

import { SOCIAL } from '@/components/site/social';
import { CONTACT_EMAIL } from '@/components/site/Footer';
import { APP_FACTS } from '@/content/app-facts';
import { appPath, getApp, privacyPath } from './apps';
import { guideUrl, type Guide, type GuideLang } from './guides';
import { storeVersion } from './store-versions';
import { localizedUrl, translator } from './i18n';
import { DEFAULT_LANG, LANG_META, type AppCopy, type AppData, type Lang } from './types';

const SITE = 'https://appcraft31.app';
const STUDIO_ID = `${SITE}/#studio`;

/**
 * Les pages éditeur du studio sur les stores : le signal le plus sûr, pour un
 * moteur ou une IA, que ces apps et ce site ont le même auteur. Absentes de
 * `SOCIAL`, qui alimente les icônes du pied de page.
 */
export const STORE_PROFILES = {
  // Identifiant seul, sans le nom de personne que porte l'adresse longue :
  // le studio reste anonyme sur le site. Apple redirige vers la page.
  appStore: 'https://apps.apple.com/developer/id1889444367',
  googlePlay: 'https://play.google.com/store/apps/dev?id=4620702038985708352',
};

/** L'élément Wikidata du studio (créé le 11/12/2026), qui renvoie au site et aux stores. */
export const WIKIDATA = 'https://www.wikidata.org/wiki/Q142464335';

export function absolute(path: string): string {
  return path.startsWith('http') ? path : `${SITE}${path}`;
}

/** Le studio — référencé par toutes les autres entités. */
export function organization() {
  return {
    '@type': 'Organization',
    '@id': STUDIO_ID,
    name: 'AppCraft31',
    url: SITE,
    logo: absolute('/assets/logo.webp'),
    // Les faits de la page « À propos », sans personne nommée : le studio
    // reste anonyme (ni `founder`, ni `Person`).
    description:
      'Independent studio making mobile games and apps for iPhone and Android, started in 2026 in Toulouse, France, and run by one person.',
    foundingDate: '2026',
    foundingLocation: { '@type': 'Place', name: 'Toulouse, France' },
    email: CONTACT_EMAIL,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Toulouse',
      addressRegion: 'Haute-Garonne',
      addressCountry: 'FR',
    },
    sameAs: [...SOCIAL.map((account) => account.href), ...Object.values(STORE_PROFILES), WIKIDATA],
  };
}

/** La page « À propos » : elle décrit le studio, et rien d'autre. */
export function aboutPage(lang: Lang, options: { name: string; description: string; path: string }) {
  return {
    '@type': 'AboutPage',
    '@id': `${absolute(options.path)}#page`,
    name: options.name,
    description: options.description,
    url: absolute(options.path),
    inLanguage: LANG_META[lang].htmlLang,
    isPartOf: { '@id': `${SITE}/#website` },
    about: { '@id': STUDIO_ID },
    mainEntity: { '@id': STUDIO_ID },
    publisher: { '@id': STUDIO_ID },
  };
}

/** Le site lui-même, publié par le studio. */
export function website(lang: Lang) {
  return {
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    name: 'AppCraft31',
    url: absolute(localizedUrl(lang, '/')),
    inLanguage: LANG_META[lang].htmlLang,
    publisher: { '@id': STUDIO_ID },
  };
}

/**
 * Le catalogue de l'accueil : une entrée par produit listé, dans l'ordre de la
 * page, pointant vers sa page produit.
 */
export function catalog(lang: Lang, apps: AppData[]) {
  return {
    '@type': 'ItemList',
    name: 'AppCraft31',
    numberOfItems: apps.length,
    itemListElement: apps.map((app, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: app.name,
      url: absolute(localizedUrl(lang, appPath(app))),
    })),
  };
}

/** Type schema.org d'une app : `VideoGame` s'ajoute pour les jeux. */
function appType(app: AppData): string | string[] {
  return app.category === 'game' ? ['MobileApplication', 'VideoGame'] : 'MobileApplication';
}

/** Une application ou un jeu. */
export function softwareApplication(
  app: AppData,
  copy: AppCopy,
  lang: Lang,
  /** Langue réelle du texte, si la page reprend une autre langue. */
  copyLang: Lang = lang,
) {
  const platforms = [
    app.store.ios ? 'iOS' : null,
    app.store.android ? 'Android' : null,
  ].filter(Boolean);
  const stores = [app.store.ios, app.store.android].filter((url): url is string => !!url);
  const live = storeVersion(app.slug);

  const facts = APP_FACTS[app.slug];
  const devices = [
    app.store.ios ? 'iPhone' : null,
    app.store.ios && live?.ipad ? 'iPad' : null,
    app.store.android ? 'Android' : null,
  ].filter((device): device is string => !!device);
  const url = absolute(localizedUrl(copyLang, appPath(app)));

  return {
    // `GameApplication` n'est qu'une valeur d'`applicationCategory`, pas un
    // type schema.org : un jeu est une application mobile ET un jeu vidéo.
    '@type': appType(app),
    // Identifiant stable, que les guides citent par `about`.
    '@id': `${absolute(localizedUrl(DEFAULT_LANG, appPath(app)))}#app`,
    name: app.name,
    description: copy.meta.description,
    // L'adresse canonique : celle de la langue du texte (une page /ja/ sans
    // traduction reprend l'anglais et désigne la page anglaise).
    url,
    image: absolute(rasterImage(app)),
    applicationCategory: app.category === 'game' ? 'GameApplication' : 'UtilitiesApplication',
    // Une app sans lien store n'est pas encore publiée : ne rien affirmer de
    // ses plateformes plutôt que d'en inventer.
    ...(platforms.length ? { operatingSystem: platforms.join(', ') } : {}),
    ...(devices.length ? { availableOnDevice: devices } : {}),
    ...(facts ? { genre: facts.genre[copyLang] ?? facts.genre.en } : {}),
    // Faits de la fiche App Store (`npm run update:versions`).
    ...(live?.minimumOs ? { softwareRequirements: `iOS ${live.minimumOs}+` } : {}),
    ...(live?.contentRating ? { contentRating: live.contentRating } : {}),
    ...(stores.length && (live?.price ?? 0) === 0 ? { isAccessibleForFree: true } : {}),
    ...(app.screenshots.length
      ? { screenshot: app.screenshots.map((shot) => absolute(shot.src)) }
      : {}),
    inLanguage: LANG_META[copyLang].htmlLang,
    // Les fiches store sont la même œuvre à une autre adresse.
    ...(stores.length ? { sameAs: stores } : {}),
    // Le lien store est l'adresse de téléchargement et d'installation.
    ...(stores.length
      ? { downloadUrl: one(stores), installUrl: one(stores) }
      : {}),
    ...(stores.length
      ? {
          offers: {
            '@type': 'Offer',
            price: 0,
            priceCurrency: 'EUR',
            availability: 'https://schema.org/InStock',
            ...(stores.length ? { url: stores[0] } : {}),
          },
        }
      : {}),
    ...(copy.schema?.alternateName?.length
      ? { alternateName: one(copy.schema.alternateName) }
      : {}),
    ...(copy.schema?.featureList?.length ? { featureList: copy.schema.featureList } : {}),
    // Version et date de la fiche App Store, relevées par `update:versions`.
    ...(live ? { softwareVersion: live.version, dateModified: live.updated } : {}),
    publisher: { '@id': STUDIO_ID },
    privacyPolicy: absolute(localizedUrl(lang, privacyPath(app))),
  };
}

/** Référence courte à la fiche d'une app : son `@id`, son type, son nom et sa page. */
function appRef(app: AppData, lang: Lang) {
  return {
    '@id': `${absolute(localizedUrl(DEFAULT_LANG, appPath(app)))}#app`,
    '@type': appType(app),
    name: app.name,
    url: absolute(localizedUrl(lang, appPath(app))),
  };
}

/**
 * Un jeu jouable dans le navigateur (la grille du jour de Tinta).
 *
 * Une seule entité pour toutes les langues (`@id` de l'adresse anglaise), qui
 * renvoie à l'app dont elle reprend les grilles (`isBasedOn`) et au studio.
 */
export function webGame(options: {
  app: AppData;
  lang: Lang;
  name: string;
  description: string;
  /** Adresse de la page, dans la langue affichée. */
  path: string;
  /** Adresse anglaise : elle fonde l'`@id`, commun aux six langues. */
  idPath: string;
  image: string;
}) {
  return {
    '@type': ['VideoGame', 'WebApplication'],
    '@id': `${absolute(options.idPath)}#game`,
    name: options.name,
    description: options.description,
    url: absolute(options.path),
    image: absolute(options.image),
    inLanguage: LANG_META[options.lang].htmlLang,
    applicationCategory: 'GameApplication',
    browserRequirements: 'Requires JavaScript',
    operatingSystem: 'Any (web browser)',
    playMode: 'SinglePlayer',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' },
    isBasedOn: appRef(options.app, options.lang),
    author: { '@id': STUDIO_ID },
    publisher: { '@id': STUDIO_ID },
  };
}

/**
 * Une page qui rassemble des jeux du catalogue (la page « humeur ») : une
 * `CollectionPage` dont l'entité principale est la liste de ces jeux.
 */
export function collectionPage(options: {
  lang: Lang;
  name: string;
  description: string;
  path: string;
  apps: AppData[];
}) {
  return {
    '@type': 'CollectionPage',
    '@id': `${absolute(options.path)}#page`,
    name: options.name,
    description: options.description,
    url: absolute(options.path),
    inLanguage: LANG_META[options.lang].htmlLang,
    isPartOf: { '@id': `${SITE}/#website` },
    publisher: { '@id': STUDIO_ID },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: options.apps.length,
      itemListElement: options.apps.map((app, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: appRef(app, options.lang),
      })),
    },
  };
}

/**
 * Un guide (règles, grilles à imprimer) : un article du studio, qui parle d'un
 * jeu du catalogue (`about` → l'`@id` de sa fiche).
 */
export function guideArticle(guide: Guide, lang: GuideLang) {
  const copy = guide.copy[lang]!;
  const app = getApp(guide.app)!;
  return {
    '@type': 'Article',
    '@id': `${absolute(guideUrl(guide, lang))}#article`,
    headline: copy.h1,
    description: copy.description,
    url: absolute(guideUrl(guide, lang)),
    inLanguage: LANG_META[lang].htmlLang,
    datePublished: guide.updated,
    dateModified: guide.updated,
    author: { '@id': STUDIO_ID },
    publisher: { '@id': STUDIO_ID },
    image: absolute(rasterImage(app)),
    about: appRef(app, lang),
    isAccessibleForFree: true,
  };
}

/** La FAQ visible d'un guide, balisée telle quelle. */
export function guideFaq(guide: Guide, lang: GuideLang) {
  const copy = guide.copy[lang]!;
  return {
    '@type': 'FAQPage',
    url: absolute(guideUrl(guide, lang)),
    inLanguage: LANG_META[lang].htmlLang,
    mainEntity: (copy.faq ?? []).map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: { '@type': 'Answer', text: entry.answer },
    })),
  };
}

/**
 * Image d'une app pour le JSON-LD. Google n'accepte pas le SVG dans les
 * résultats enrichis : quand l'icône est vectorielle et qu'il n'y a pas
 * d'image de partage, on prend la première capture (WebP).
 */
function rasterImage(app: AppData): string {
  if (app.ogImage) return app.ogImage;
  if (app.icon.endsWith('.svg') && app.screenshots.length) return app.screenshots[0].src;
  return app.icon;
}

/** Une valeur seule n'a pas à être emballée dans un tableau. */
function one<T>(values: T[]): T | T[] {
  return values.length === 1 ? values[0] : values;
}

/**
 * Les questions fréquentes d'une page.
 *
 * Construit depuis `copy.faq`, le même tableau que rend le bloc `faq` : le
 * balisage ne peut donc pas diverger du texte visible, ce que Google exige.
 */
export function faqPage(copy: AppCopy, lang: Lang, path: string, copyLang: Lang = lang) {
  if (!copy.faq?.length) return null;
  return {
    '@type': 'FAQPage',
    url: absolute(localizedUrl(copyLang, path)),
    // Les questions sont dans la langue du texte, pas forcément dans celle de
    // l'adresse : une page /ja/ sans traduction reprend l'anglais.
    inLanguage: LANG_META[copyLang].htmlLang,
    mainEntity: copy.faq.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: { '@type': 'Answer', text: entry.answer },
    })),
  };
}

/** Le fil d'Ariane d'une page, libellé dans la langue de la page. */
export function breadcrumbList(
  lang: Lang,
  trail: { name: string; path: string }[],
) {
  const t = translator(lang);
  const items = [{ name: t('nav.home'), path: '/' }, ...trail];

  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      // Un chemin déjà traduit (`/jouer/tinta.html`) se passe en adresse complète.
      item: item.path.startsWith('http') ? item.path : absolute(localizedUrl(lang, item.path)),
    })),
  };
}

/**
 * Sérialise un graphe pour l'insérer dans un `<script>`.
 *
 * `<` est échappé : un `alt` de capture contenant un chevron fermerait la
 * balise et casserait la page.
 */
export function serialize(nodes: object[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replace(
    /</g,
    '\\u003c',
  );
}
