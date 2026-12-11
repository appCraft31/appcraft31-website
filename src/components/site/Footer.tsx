import Link from 'next/link';
import { aboutPath, isAboutLang } from '@/lib/about';
import { GUIDES, guideUrl } from '@/lib/guides';
import { VISIBLE_APPS, appPath, privacyPath } from '@/lib/apps';
import { translator, localizedUrl } from '@/lib/i18n';
import { LANG_META, LANGS, type Lang } from '@/lib/types';
import { SocialLinks } from './SocialLinks';

/**
 * Adresse d'assistance affichée partout.
 *
 * L'ancien site en faisait cohabiter trois : `nicolas.zanette.nz@gmail.com`
 * (62 pages), `appcraft31@gmail.com` (5) et `appacraft31@gmail.com` (2, une
 * coquille). Ces pages servent d'URL de support dans les fiches store : elles
 * doivent toutes donner la même adresse, et c'est celle-ci.
 */
export const CONTACT_EMAIL = 'appcraft31@gmail.com';

const PLAY_LABELS: Record<Lang, { title: string; play: string }> = {
  fr: { title: 'Jouer en ligne · Guides', play: '{app} en ligne' },
  en: { title: 'Play online · Guides', play: '{app} online' },
  ja: { title: 'オンラインで遊ぶ · ガイド', play: '{app}（オンライン）' },
  ko: { title: '온라인 플레이 · 가이드', play: '{app} 온라인' },
  es: { title: 'Jugar en línea · Guías', play: '{app} en línea' },
  de: { title: 'Online spielen · Ratgeber', play: '{app} online' },
};

export function Footer({
  lang,
  path,
  langUrls,
}: {
  lang: Lang;
  path: string;
  /** Adresses par langue, quand le chemin se traduit (jeu web Tinta). */
  langUrls?: Record<Lang, string>;
}) {
  const t = translator(lang);
  const year = 2026;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="wordmark">
              <span className="wordmark-name">AppCraft</span>
              <span className="wordmark-num">31</span>
            </span>
            <p>{t('hero.tagline')}</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="footer-mail">
              {CONTACT_EMAIL}
            </a>
            <SocialLinks label={t('nav.follow')} />
          </div>

          <nav className="footer-col" aria-label={t('portfolio.title')}>
            <h2>{t('portfolio.title')}</h2>
            <ul>
              {VISIBLE_APPS.map((app) => (
                <li key={app.slug}>
                  <Link href={localizedUrl(lang, appPath(app))}>{app.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-col" aria-label={t('footer.privacy')}>
            <h2>{t('footer.privacy')}</h2>
            <ul>
              {VISIBLE_APPS.map((app) => (
                <li key={app.slug}>
                  <Link href={localizedUrl(lang, privacyPath(app))}>{app.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Jeux jouables en ligne et guides : un lien depuis chaque page,
              pour les pages qui répondent aux recherches « … en ligne »,
              « règles du … », « … à imprimer ». */}
          <nav className="footer-col footer-wide" aria-label={PLAY_LABELS[lang].title}>
            <h2>{PLAY_LABELS[lang].title}</h2>
            <ul>
              {VISIBLE_APPS.filter((app) => app.store.web).map((app) => (
                <li key={app.slug}>
                  <a href={typeof app.store.web === 'string' ? app.store.web : app.store.web![lang]}>
                    {PLAY_LABELS[lang].play.replace('{app}', app.name)}
                  </a>
                </li>
              ))}
              {GUIDES.map((guide) => {
                const guideLang = lang === 'fr' ? 'fr' : 'en';
                const copy = guide.copy[guideLang];
                return copy ? (
                  <li key={guide.id}>
                    <Link href={guideUrl(guide, guideLang)}>{copy.short}</Link>
                  </li>
                ) : null;
              })}
            </ul>
          </nav>
        </div>

        {/* Le seul chemin de crawl entre les langues.
            Le sélecteur du bandeau ne rendait ses liens qu'une fois ouvert —
            un état client : les 115 pages traduites n'avaient donc aucun lien
            entrant, et n'existaient que par le sitemap. Ici, ce sont six liens
            statiques, sur chacune des 138 pages. */}
        <nav className="footer-langs" aria-label={t('ui.lang_label')}>
          <ul>
            {LANGS.map((l) => (
              <li key={l}>
                <Link
                  href={langUrls?.[l] ?? localizedUrl(l, path)}
                  hrefLang={l}
                  lang={l}
                  aria-current={l === lang ? 'true' : undefined}
                  className={l === lang ? 'is-current' : undefined}
                >
                  {LANG_META[l].label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-bottom">
          <p>
            © {year} AppCraft31 — Toulouse ·{' '}
            {/* La page n'existe qu'en anglais et en français : les autres langues mènent à l'anglaise. */}
            <Link href={aboutPath(lang)} hrefLang={isAboutLang(lang) ? undefined : 'en'}>
              {t('footer.about')}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
