/**
 * Version en ligne et date de dernière mise à jour sur l'App Store, relevées
 * par `npm run update:versions` (voir `scripts/update-store-versions.mjs`).
 *
 * Signal de fraîcheur pour les moteurs (`softwareVersion`, `dateModified`) et
 * pour le visiteur. Une app absente du relevé (Android seul, pas encore
 * publiée) n'affiche rien plutôt qu'une valeur devinée.
 */

import versions from '@/content/store-versions.json';
import { LANG_META, type Lang } from './types';

export interface StoreVersion {
  version: string;
  /** Date ISO (AAAA-MM-JJ) de la version en ligne. */
  updated: string;
}

const VERSIONS: Record<string, StoreVersion> = versions;

export function storeVersion(slug: string): StoreVersion | undefined {
  return VERSIONS[slug];
}

/** « 1 décembre 2026 », « December 1, 2026 »… dans la langue de la page. */
export function formatUpdated(lang: Lang, iso: string): string {
  return new Intl.DateTimeFormat(LANG_META[lang].htmlLang, {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));
}
