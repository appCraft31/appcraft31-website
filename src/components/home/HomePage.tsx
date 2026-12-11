import Link from 'next/link';
import { aboutPath, isAboutLang } from '@/lib/about';
import { VISIBLE_APPS } from '@/lib/apps';
import { JsonLd } from '@/components/site/JsonLd';
import { catalog, organization, website } from '@/lib/jsonld';
import { shortCopy } from '@/lib/copy';
import { translator } from '@/lib/i18n';
import { getTheme } from '@/content/themes';
import type { Lang } from '@/lib/types';
import { Footer } from '@/components/site/Footer';
import { Header } from '@/components/site/Header';
import { Reveal } from '@/components/site/Reveal';
import { AppCard } from './AppCard';
import { FeaturedHero } from './FeaturedHero';
import { Marquee } from './Marquee';
import { PortfolioFilters } from './PortfolioFilters';

/** Accueil, partagé par la version française et les cinq autres langues. */
export function HomePage({ lang }: { lang: Lang }) {
  const t = translator(lang);

  return (
    <>
      <JsonLd nodes={[organization(), website(lang), catalog(lang, VISIBLE_APPS)]} />
      <Header lang={lang} path="/" />

      <main id="content">
        <FeaturedHero lang={lang} />
        <Marquee />

        <section className="section" id="creations">
          {/* Ancres historiques : d'anciens liens pointent encore dessus. */}
          <span id="apps" className="anchor" aria-hidden="true" />
          <span id="jeux" className="anchor" aria-hidden="true" />

          <div className="container">
            <header className="section-head reveal">
              <h2 className="section-title">{t('portfolio.title')}</h2>
              <p className="section-sub">{t('portfolio.subtitle')}</p>
            </header>

            <PortfolioFilters
              labels={{
                all: t('portfolio.filter_all'),
                apps: t('portfolio.filter_apps'),
                games: t('portfolio.filter_games'),
              }}
            />

            <div className="apps-grid" id="apps-grid">
              {VISIBLE_APPS.map((app, i) => {
                const copy = shortCopy(app.slug, lang);
                return (
                  <AppCard
                    key={app.slug}
                    app={app}
                    theme={getTheme(app.slug)}
                    index={i}
                    lang={lang}
                    tagline={copy.tagline}
                    description={copy.description}
                    chips={copy.chips}
                  />
                );
              })}
            </div>
          </div>
        </section>

        <section className="section section--about" id="about">
          <div className="container about-grid">
            <div className="reveal">
              <h2 className="section-title">{t('about.title')}</h2>
              {/* Les nombres viennent du registre : une phrase qu'une IA peut citer telle quelle, jamais périmée. */}
              <p className="about-p">
                {t('about.p1')
                  .replace('{apps}', String(VISIBLE_APPS.filter((a) => a.category === 'app').length))
                  .replace('{games}', String(VISIBLE_APPS.filter((a) => a.category === 'game').length))}
              </p>
              {/* Le texte d'origine porte des <strong> : on le rend tel quel. */}
              <p className="about-p" dangerouslySetInnerHTML={{ __html: t('about.p2') }} />
              <p className="about-p">
                <Link href={aboutPath(lang)} hrefLang={isAboutLang(lang) ? undefined : 'en'}>
                  {t('about.more')} →
                </Link>
              </p>
            </div>
            <aside className="about-figures reveal">
              <p>
                <strong>{VISIBLE_APPS.filter((a) => a.category === 'app').length}</strong>
                {t('about.stat_app_label')}
              </p>
              <p>
                <strong>{VISIBLE_APPS.filter((a) => a.category === 'game').length}</strong>
                {t('about.stat_games_label')}
              </p>
            </aside>
          </div>
        </section>
      </main>

      <Footer lang={lang} path="/" />
      <Reveal />
    </>
  );
}
