import type { MetadataRoute } from 'next';
import { VISIBLE_APPS, appPath, getApp, privacyPath } from '@/lib/apps';
import { appLangs } from '@/lib/app-copy';
import { alternates, localizedUrl } from '@/lib/i18n';
import { writtenAlternates } from '@/lib/metadata';
import { GUIDES, guideAlternates, guideUrl } from '@/lib/guides';
import { moodUrls } from '@/lib/mood';
import { playUrls, tintaPlayUrls } from '@/lib/play';
import { DEFAULT_LANG, type AppData } from '@/lib/types';

const SITE = 'https://appcraft31.app';

/** Le site est exporté en statique : le sitemap est un fichier, pas une route. */
export const dynamic = 'force-static';

/**
 * Sitemap, engendré depuis le registre des produits.
 *
 * Remplace le `sitemap.xml` écrit à la main, qui se désynchronisait à chaque
 * app ajoutée. Chaque page est déclarée dans les six langues via `hreflang`.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  /**
   * La date de chaque page, pas celle du build.
   *
   * Une constante unique annonçait le 16 août 2026 pour les 47 URLs : uniforme
   * et périmée, elle ne dit rien de plus qu'une absence. `new Date()` serait
   * pire — elle changerait à chaque déploiement et signalerait 47 modifications
   * qui n'ont pas eu lieu. `privacyUpdated` est maintenu à la main, par
   * produit, et décrit justement la dernière révision de ce produit.
   */
  const dateOf = (app: AppData) => new Date(app.privacyUpdated);
  const latest = new Date(Math.max(...VISIBLE_APPS.map((app) => dateOf(app).getTime())));

  const withAlternates = (
    path: string,
    priority: number,
    changeFrequency: 'monthly' | 'yearly' | 'daily',
    lastModified: Date,
    table: Record<string, string> = alternates(path),
  ) => ({
    url: `${SITE}${localizedUrl(DEFAULT_LANG, path)}`,
    lastModified,
    changeFrequency,
    priority,
    alternates: {
      languages: Object.fromEntries(
        Object.entries(table).map(([lang, url]) => [lang, `${SITE}${url}`]),
      ),
    },
  });

  return [
    // L'accueil bouge dès qu'un produit bouge : il les liste tous.
    withAlternates('/', 1, 'monthly', latest),

    // Les jeux jouables dans le navigateur : la page française d'origine et
    // sa version anglaise statique (`scripts/build-play-locales.mjs`).
    ...(['meliz', 'binero', 'zellige'] as const).flatMap((game) => {
      const urls = playUrls(game);
      const lastModified = game === 'meliz' ? dateOf(getApp('meliz')!) : new Date('2026-12-04');
      const languages = { fr: `${SITE}${urls.fr}`, en: `${SITE}${urls.en}`, 'x-default': `${SITE}${urls.en}` };
      return [urls.fr, urls.en].map((url) => ({
        url: `${SITE}${url}`,
        lastModified,
        changeFrequency: 'daily' as const,
        priority: 0.9,
        alternates: { languages },
      }));
    }),
    // La grille du jour de Tinta : un chemin traduit par langue.
    {
      url: `${SITE}${tintaPlayUrls().en}`,
      lastModified: new Date('2026-10-14'),
      changeFrequency: 'daily' as const,
      priority: 0.9,
      alternates: {
        languages: Object.fromEntries([
          ...Object.entries(tintaPlayUrls()).map(([lang, url]) => [lang, `${SITE}${url}`]),
          ['x-default', `${SITE}${tintaPlayUrls().en}`],
        ]),
      },
    },
    // La page « humeur », lien des bios des réseaux sociaux.
    {
      url: `${SITE}${moodUrls().en}`,
      lastModified: new Date('2026-12-03'),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
      alternates: {
        languages: Object.fromEntries([
          ...Object.entries(moodUrls()).map(([lang, url]) => [lang, `${SITE}${url}`]),
          ['x-default', `${SITE}${moodUrls().en}`],
        ]),
      },
    },
    {
      url: `${SITE}/holdfire/event/`,
      lastModified: dateOf(getApp('holdfire')!),
      changeFrequency: 'monthly' as const,
      priority: 0.5,
    },

    // Les guides : une entrée par guide, ses langues rédigées en `hreflang`.
    ...GUIDES.map((guide) => {
      const table = guideAlternates(guide);
      return {
        url: `${SITE}${guideUrl(guide, guide.copy.en ? 'en' : 'fr')}`,
        lastModified: new Date(guide.updated),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
        alternates: {
          languages: Object.fromEntries(Object.entries(table).map(([l, u]) => [l, `${SITE}${u}`])),
        },
      };
    }),

    // Les outils internes (`unlisted`) sont volontairement absents : leurs
    // pages existent pour Google OAuth, pas pour la recherche.
    // Pages produit : seulement les langues rédigées (les autres adresses
    // reprennent l'anglais et pointent vers lui en canonique).
    ...VISIBLE_APPS.map((app) =>
      withAlternates(appPath(app), 0.8, 'monthly', dateOf(app), writtenAlternates(appPath(app), appLangs(app))),
    ),
    ...VISIBLE_APPS.map((app) => withAlternates(privacyPath(app), 0.3, 'yearly', dateOf(app))),
  ];
}
