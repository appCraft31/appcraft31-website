import Link from 'next/link';
import { GUIDES, guideUrl, type GuideLang } from '@/lib/guides';
import type { AppData, Lang } from '@/lib/types';
import styles from './universe.module.css';

/**
 * Les guides d'une app (règles, grilles à imprimer), en pied de page produit :
 * le maillage qui relie la page de l'app à ses pages d'apprentissage.
 * Seulement dans les langues où les guides sont rédigés.
 */
export function GuideLinks({ app, lang }: { app: AppData; lang: Lang }) {
  if (lang !== 'fr' && lang !== 'en') return null;
  const guideLang: GuideLang = lang;
  const guides = GUIDES.filter((guide) => guide.app === app.slug && guide.copy[guideLang]);
  if (!guides.length) return null;
  return (
    <section className={`${styles.section} ${styles.facts}`} aria-labelledby="guides-title">
      <div className={styles.inner}>
        <div className={styles.factsCard}>
          <h2 id="guides-title" className={styles.factsTitle}>
            {lang === 'fr' ? 'Guides et grilles à imprimer' : 'Guides and printable puzzles'}
          </h2>
          <ul className={styles.guideLinks}>
            {guides.map((guide) => (
              <li key={guide.id}>
                <Link href={guideUrl(guide, guideLang)}>{guide.copy[guideLang]!.h1}</Link>
                <span>{guide.copy[guideLang]!.description}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
