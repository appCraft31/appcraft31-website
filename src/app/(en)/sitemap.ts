import type { MetadataRoute } from 'next';
import { VISIBLE_APPS, appPath, getApp, privacyPath } from '@/lib/apps';
import { appLangs } from '@/lib/app-copy';
import { aboutAlternates } from '@/lib/about';
import { alternates } from '@/lib/i18n';
import { writtenAlternates } from '@/lib/metadata';
import { GUIDES, guideAlternates } from '@/lib/guides';
import { moodUrls } from '@/lib/mood';
import { playUrls, tintaPlayUrls } from '@/lib/play';
import { storeVersion } from '@/lib/store-versions';
import { DEFAULT_LANG, type AppData } from '@/lib/types';
import pageDates from '@/content/page-dates.json';

const SITE = 'https://appcraft31.app';

/** Le site est exporté en statique : le sitemap est un fichier, pas une route. */
export const dynamic = 'force-static';

/**
 * Sitemap, engendré depuis le registre des produits.
 *
 * Remplace le `sitemap.xml` écrit à la main, qui se désynchronisait à chaque
 * app ajoutée.
 *
 * **Une entrée `<loc>` par page traduite.** Les versions traduites ne
 * figuraient qu'en `xhtml:link` sous l'adresse anglaise ; Google les suit,
 * Bing les ignore — `/fr.html` n'était donc jamais soumise. Chaque adresse a
 * désormais sa propre entrée, qui reprend la table `hreflang` complète du
 * groupe (c'est la forme que recommande Google : chaque URL liste toutes ses
 * versions, elle comprise). Les pages de repli (texte anglais sous `/ja/…`)
 * restent absentes : elles désignent une autre page en canonique.
 *
 * **`lastmod` = dernier vrai changement.** Ni la date du build, ni une date
 * commune : `src/content/page-dates.json` (écrit par
 * `scripts/update-page-dates.mjs` depuis l'historique git) donne la date du
 * dernier commit qui a touché les textes de chaque page ; les politiques ont
 * leur `privacyUpdated`, les guides leur `updated`.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const dates = pageDates as { pages: Record<string, string>; apps: Record<string, string> };
  const day = (iso: string) => new Date(`${iso}T00:00:00Z`);
  /** La plus récente de ces dates ISO (AAAA-MM-JJ, donc comparables en texte). */
  const latest = (isos: (string | undefined)[]) =>
    isos.filter((iso): iso is string => !!iso).sort().at(-1)!;

  /** Une page produit change avec ses textes, ou quand sa fiche technique suit une nouvelle version. */
  const appIso = (app: AppData) =>
    latest([dates.apps[app.slug] ?? app.privacyUpdated, storeVersion(app.slug)?.updated]);
  const pageDate = (key: string, fallback: string) => day(dates.pages[key] ?? fallback);

  /**
   * Un groupe de pages équivalentes : une entrée par adresse distincte, chacune
   * avec toute la table `hreflang` du groupe. `x-default` n'est pas une page
   * de plus : il désigne l'une d'elles.
   */
  const group = (
    table: Record<string, string>,
    priority: number,
    changeFrequency: 'monthly' | 'yearly' | 'daily',
    lastModified: Date,
  ) => {
    const languages = Object.fromEntries(Object.entries(table).map(([lang, url]) => [lang, `${SITE}${url}`]));
    const urls = [...new Set(Object.entries(table).filter(([lang]) => lang !== 'x-default').map(([, url]) => url))];
    return urls.map((url) => ({
      url: `${SITE}${url}`,
      lastModified,
      changeFrequency,
      priority,
      alternates: { languages },
    }));
  };

  const withDefault = (urls: Record<string, string>) => ({ ...urls, 'x-default': urls[DEFAULT_LANG] });

  return [
    // L'accueil bouge dès qu'un produit bouge : il les liste tous.
    ...group(alternates('/'), 1, 'monthly', day(latest([dates.pages.home, ...VISIBLE_APPS.map(appIso)]))),

    // Les jeux jouables dans le navigateur : la page française d'origine et
    // sa version anglaise statique (`scripts/build-play-locales.mjs`), qui
    // sert aussi les langues que le jeu ne parle pas.
    ...(['meliz', 'binero', 'zellige'] as const).flatMap((game) => {
      const urls = playUrls(game);
      return group({ fr: urls.fr, en: urls.en, 'x-default': urls.en }, 0.9, 'daily', pageDate(`play/${game}`, '2026-12-04'));
    }),
    // La grille du jour de Tinta : un chemin traduit par langue.
    ...group(withDefault(tintaPlayUrls()), 0.9, 'daily', pageDate('play/tinta', '2026-10-14')),
    // La page « humeur », lien des bios des réseaux sociaux.
    ...group(withDefault(moodUrls()), 0.7, 'monthly', pageDate('mood', '2026-12-03')),
    {
      url: `${SITE}/holdfire/event/`,
      lastModified: pageDate('holdfire/event', getApp('holdfire')!.privacyUpdated),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },

    // La page « À propos » : anglais et français.
    ...group(aboutAlternates(), 0.6, 'yearly', pageDate('about', '2026-12-11')),

    // Les guides : une entrée par langue rédigée.
    ...GUIDES.flatMap((guide) => group(guideAlternates(guide), 0.7, 'monthly', day(guide.updated))),

    // Les outils internes (`unlisted`) sont volontairement absents : leurs
    // pages existent pour Google OAuth, pas pour la recherche.
    // Pages produit : seulement les langues rédigées (les autres adresses
    // reprennent l'anglais et pointent vers lui en canonique).
    ...VISIBLE_APPS.flatMap((app) =>
      group(writtenAlternates(appPath(app), appLangs(app)), 0.8, 'monthly', day(appIso(app))),
    ),
    // Les politiques existent dans les six langues.
    ...VISIBLE_APPS.flatMap((app) => group(alternates(privacyPath(app)), 0.3, 'yearly', day(app.privacyUpdated))),
  ];
}
