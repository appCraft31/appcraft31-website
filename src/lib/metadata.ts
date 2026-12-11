/**
 * Construction des métadonnées, en un seul endroit.
 *
 * Next fusionne les métadonnées **champ de premier niveau par champ** : un
 * `openGraph` écrit dans une page remplace intégralement celui du layout. Vingt-
 * deux pages produit ont ainsi perdu `og:image`, `og:site_name` et `og:locale`
 * sans que rien ne le signale — et `twitter:card`, que Next déduit de la
 * présence d'une image, était retombé sur la vignette étroite.
 *
 * La parade n'est pas de se souvenir du piège : c'est que plus aucune page
 * n'écrive un `openGraph` à la main. Tout passe par ici.
 */

import type { Metadata } from 'next';
import { appCopy, appCopyLang, appLangs } from './app-copy';
import { aboutAlternates, aboutPath, type AboutLang } from './about';
import { appPath, getApp, privacyPath } from './apps';
import { guideAlternates, guideUrl, type Guide, type GuideLang } from './guides';
import { alternates, localizedUrl, translator } from './i18n';
import { DEFAULT_LANG, LANG_META, type AppData, type Lang } from './types';

const SITE_NAME = 'AppCraft31';

/** Image de partage par défaut : le logo du studio, déjà dimensionné. */
const DEFAULT_OG_IMAGE = { url: '/assets/logo.webp', width: 2816, height: 1536, alt: SITE_NAME };

/**
 * Consigne d'indexation.
 *
 * Une page non listée reste publique — l'écran de consentement OAuth de Google
 * doit pouvoir l'ouvrir — mais n'a rien à faire dans un index. Les autres
 * autorisent le grand aperçu d'image, que les pages de l'ancien site
 * déclaraient déjà et que les pages Next avaient perdu.
 */
function robots(unlisted: boolean | undefined): Metadata['robots'] {
  if (unlisted) return { index: false, follow: false };
  return {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  };
}

function base(
  lang: Lang,
  path: string,
  title: string,
  description: string,
  image?: string,
): Metadata {
  const url = localizedUrl(lang, path);
  return {
    title,
    description,
    alternates: { canonical: url, languages: alternates(path) },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: LANG_META[lang].ogLocale,
      type: 'website',
      images: [image ? { url: image } : DEFAULT_OG_IMAGE],
    },
  };
}

/** L'accueil, dans une langue. */
export function homeMetadata(lang: Lang): Metadata {
  const t = translator(lang);
  return {
    ...base(lang, '/', t('meta.home_title'), t('meta.home_description')),
    robots: robots(false),
  };
}

/**
 * Une page produit.
 *
 * Seules les langues réellement rédigées entrent dans la table `hreflang`. Une
 * adresse de repli (texte anglais sous `/ja/…`) désigne comme canonique la
 * page dont elle reprend le texte : c'est elle qui doit être indexée.
 */
export function appMetadata(app: AppData, lang: Lang): Metadata {
  const copy = appCopy(app, lang);
  const path = appPath(app);
  const meta = base(lang, path, copy.meta.title, copy.meta.description, app.ogImage);
  return {
    ...meta,
    alternates: {
      canonical: localizedUrl(appCopyLang(app, lang), path),
      languages: writtenAlternates(path, appLangs(app)),
    },
    robots: robots(app.unlisted),
  };
}

/** Table `hreflang` restreinte aux langues rédigées ; `x-default` suit l'anglais s'il existe. */
export function writtenAlternates(path: string, langs: Lang[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (const lang of langs) out[lang] = localizedUrl(lang, path);
  const fallback = langs.includes(DEFAULT_LANG) ? DEFAULT_LANG : langs[0];
  if (fallback) out['x-default'] = localizedUrl(fallback, path);
  return out;
}

/** Une politique de confidentialité. */
export function privacyMetadata(app: AppData, lang: Lang): Metadata {
  const t = translator(lang);
  const title = t('meta.privacy_title').replace('{app}', app.name);
  const description = t('meta.privacy_description').replace('{app}', app.name);
  return {
    ...base(lang, privacyPath(app), title, description, app.ogImage),
    robots: robots(app.unlisted),
  };
}

/**
 * Le jeu web Tinta (grille du jour). Son chemin se traduit (`/jouer/…`,
 * `/en/play/…`) : `base()` ne sait que préfixer, on pose donc les adresses
 * à la main — mais toujours ici, avec la même structure que les autres pages.
 */
export function tintaPlayMetadata(
  lang: Lang,
  copy: { metaTitle: string; metaDescription: string },
  urls: Record<Lang, string>,
): Metadata {
  const url = urls[lang];
  const image = {
    url: '/assets/tinta-play-og.png',
    width: 1200,
    height: 630,
    alt: copy.metaTitle,
  };
  return {
    // `absolute` : le titre se suffit, sans « · AppCraft31 » qui le tronquerait
    // dans un aperçu de message.
    title: { absolute: copy.metaTitle },
    description: copy.metaDescription,
    alternates: {
      canonical: url,
      languages: { ...urls, 'x-default': urls.en },
    },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      url,
      siteName: SITE_NAME,
      locale: LANG_META[lang].ogLocale,
      type: 'website',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [image.url],
    },
    robots: robots(false),
  };
}

/** Page « humeur » : même schéma que la grille de Tinta, avec le logo du studio en image. */
export function moodMetadata(
  lang: Lang,
  copy: { metaTitle: string; metaDescription: string },
  urls: Record<Lang, string>,
): Metadata {
  const url = urls[lang];
  return {
    title: { absolute: copy.metaTitle },
    description: copy.metaDescription,
    alternates: {
      canonical: url,
      languages: { ...urls, 'x-default': urls.en },
    },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      url,
      siteName: SITE_NAME,
      locale: LANG_META[lang].ogLocale,
      type: 'website',
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.metaTitle,
      description: copy.metaDescription,
      images: [DEFAULT_OG_IMAGE.url],
    },
    robots: robots(false),
  };
}

/** Un guide : chemin traduit, `hreflang` limité aux langues rédigées. */
export function guideMetadata(guide: Guide, lang: GuideLang): Metadata {
  const copy = guide.copy[lang]!;
  const app = getApp(guide.app);
  const url = guideUrl(guide, lang);
  return {
    title: copy.title,
    description: copy.description,
    alternates: { canonical: url, languages: guideAlternates(guide) },
    openGraph: {
      title: copy.title,
      description: copy.description,
      url,
      siteName: SITE_NAME,
      locale: LANG_META[lang].ogLocale,
      type: 'article',
      images: [app?.ogImage ? { url: app.ogImage } : DEFAULT_OG_IMAGE],
    },
    robots: robots(false),
  };
}

/** La page « À propos » : anglais et français, chemin traduit. */
export function aboutMetadata(lang: AboutLang, copy: { metaTitle: string; metaDescription: string }): Metadata {
  const url = aboutPath(lang);
  return {
    title: { absolute: copy.metaTitle },
    description: copy.metaDescription,
    alternates: { canonical: url, languages: aboutAlternates() },
    openGraph: {
      title: copy.metaTitle,
      description: copy.metaDescription,
      url,
      siteName: SITE_NAME,
      locale: LANG_META[lang].ogLocale,
      type: 'website',
      images: [DEFAULT_OG_IMAGE],
    },
    robots: robots(false),
  };
}
