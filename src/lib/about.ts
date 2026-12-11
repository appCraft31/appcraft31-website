import { localizedUrl } from './i18n';
import { LANGS, type Lang } from './types';

/**
 * Page « À propos » du studio : rédigée en anglais (langue par défaut) et en
 * français seulement. Comme les guides, le chemin se traduit et il n'y a pas
 * de page de repli dans les autres langues.
 */
export type AboutLang = 'fr' | 'en';

export function isAboutLang(lang: Lang): lang is AboutLang {
  return lang === 'fr' || lang === 'en';
}

/** `/about.html`, `/fr/a-propos.html` ; les autres langues mènent à la version anglaise. */
export function aboutPath(lang: Lang): string {
  return lang === 'fr' ? '/fr/a-propos.html' : '/about.html';
}

/** Table `hreflang` : les deux langues rédigées, l'anglais par défaut. */
export function aboutAlternates(): Record<string, string> {
  return { en: aboutPath('en'), fr: aboutPath('fr'), 'x-default': aboutPath('en') };
}

/** Sélecteur de langue : la page quand elle existe, l'accueil de la langue sinon. */
export function aboutLangUrls(): Record<Lang, string> {
  return Object.fromEntries(
    LANGS.map((lang) => [lang, isAboutLang(lang) ? aboutPath(lang) : localizedUrl(lang, '/')]),
  ) as Record<Lang, string>;
}
