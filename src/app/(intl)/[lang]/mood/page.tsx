import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MOOD_COPY } from '@/components/mood/copy';
import { MoodPage } from '@/components/mood/MoodPage';
import { isLang } from '@/lib/i18n';
import { moodMetadata } from '@/lib/metadata';
import { moodUrls } from '@/lib/mood';
import { LANGS } from '@/lib/types';

/** `/<lang>/mood.html` — la page « humeur », hors français (`/humeur.html`, `/jouer/tinta.html`). */
export function generateStaticParams() {
  return LANGS.filter((l) => l !== 'fr').map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return moodMetadata(lang, MOOD_COPY[lang], moodUrls());
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang) || lang === 'fr') notFound();
  return <MoodPage lang={lang} />;
}
