'use client';

import { useEffect, useRef, useState } from 'react';
import type { CollectionId, MoodId } from '@/lib/mood';
import type { MoodCopy } from './copy';
import styles from './mood.module.css';

export interface MoodGame {
  slug: string;
  name: string;
  icon: string;
  blurb: string;
  ios?: string;
  android?: string;
  page: string;
}

type Platform = 'ios' | 'android' | 'other';

interface Result {
  mood: MoodId | 'surprise';
  collection: CollectionId;
  order: string[];
}

export function MoodPicker({
  copy: t,
  games,
  moods,
  collections,
}: {
  copy: MoodCopy;
  games: Record<string, MoodGame>;
  moods: { id: MoodId; collection: CollectionId; order: string[] }[];
  collections: Record<CollectionId, { name: string; games: string[] }>;
}) {
  const [result, setResult] = useState<Result | null>(null);
  const [platform, setPlatform] = useState<Platform>('other');
  const resultRef = useRef<HTMLHeadingElement>(null);
  const firstMoodRef = useRef<HTMLButtonElement>(null);
  const picked = useRef(false);

  useEffect(() => {
    const ua = navigator.userAgent;
    const iPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    if (/iPhone|iPad|iPod/.test(ua) || iPadOS) setPlatform('ios');
    else if (/Android/.test(ua)) setPlatform('android');
  }, []);

  // Le focus suit le changement d'écran : utile au clavier et aux lecteurs d'écran.
  useEffect(() => {
    if (!picked.current) return;
    if (result) resultRef.current?.focus();
    else firstMoodRef.current?.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [result]);

  const choose = (r: Result) => {
    picked.current = true;
    setResult(r);
  };

  const surprise = () => {
    const ids = Object.keys(collections) as CollectionId[];
    const collection = ids[Math.floor(Math.random() * ids.length)];
    const list = collections[collection].games;
    const first = list[Math.floor(Math.random() * list.length)];
    choose({ mood: 'surprise', collection, order: [first, ...list.filter((s) => s !== first)] });
  };

  if (!result) {
    return (
      <div className={styles.page}>
        <p className={styles.kicker}>{t.kicker}</p>
        <h1 className={styles.title}>{t.title}</h1>
        <p className={styles.intro}>{t.intro}</p>
        <ul className={styles.moods}>
          {moods.map((m, i) => (
            <li key={m.id}>
              <button
                type="button"
                ref={i === 0 ? firstMoodRef : undefined}
                className={styles.mood}
                data-collection={m.collection}
                onClick={() => choose({ mood: m.id, collection: m.collection, order: m.order })}
              >
                <span className={styles.dot} aria-hidden="true" />
                <span className={styles.moodLabel}>{t.moods[m.id].label}</span>
                <span className={styles.moodHint}>{t.moods[m.id].hint}</span>
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className={styles.surprise} onClick={surprise}>
          <span aria-hidden="true">🎲 </span>
          {t.surprise}
        </button>
      </div>
    );
  }

  const [featuredSlug, ...rest] = result.order;
  const featured = games[featuredSlug];
  const heading = result.mood === 'surprise' ? t.surpriseResult : t.moods[result.mood].result;
  const moodLabel = result.mood === 'surprise' ? t.surprise : t.moods[result.mood].label;

  const stores = [
    featured.ios && platform !== 'android' ? { href: featured.ios, label: t.appStore } : null,
    featured.android && platform !== 'ios' ? { href: featured.android, label: t.googlePlay } : null,
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <div className={styles.page} data-collection={result.collection}>
      <p className={styles.kicker}>
        {t.yourMood} · {moodLabel}
      </p>
      <h1 className={styles.title} tabIndex={-1} ref={resultRef}>
        {heading}
      </h1>
      <p className={styles.badge}>{collections[result.collection].name}</p>
      <p className={styles.intro}>{t.collections[result.collection]}</p>

      <article className={styles.featured}>
        <a href={featured.page} className={styles.gameRow}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={featured.icon} alt="" width={64} height={64} className={styles.iconLg} />
          <span>
            <span className={styles.gameName}>{featured.name}</span>
            <span className={styles.gameBlurb}>{featured.blurb}</span>
          </span>
        </a>
        <div className={styles.ctas} data-app={featured.slug}>
          {stores.map((s) => (
            <a key={s.href} href={s.href} className={styles.cta} target="_blank" rel="noopener">
              {s.label}
            </a>
          ))}
          {stores.length === 0 && (
            <a href={featured.page} className={styles.cta}>
              {t.discover}
            </a>
          )}
        </div>
      </article>

      <h2 className={styles.more}>{t.more}</h2>
      <ul className={styles.list}>
        {rest.map((slug) => {
          const g = games[slug];
          return (
            <li key={slug}>
              <a href={g.page} className={styles.gameRow}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.icon} alt="" width={48} height={48} className={styles.icon} loading="lazy" />
                <span>
                  <span className={styles.gameName}>{g.name}</span>
                  <span className={styles.gameBlurb}>{g.blurb}</span>
                </span>
                <span className={styles.arrow} aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      <button type="button" className={styles.again} onClick={() => setResult(null)}>
        ↺ {t.again}
      </button>
    </div>
  );
}
