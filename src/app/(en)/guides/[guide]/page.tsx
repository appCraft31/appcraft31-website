import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GuidePage } from '@/components/guides/GuidePage';
import { GUIDES, guideBySlug } from '@/lib/guides';
import { guideMetadata } from '@/lib/metadata';

/** `/guides/<slug>.html` — les guides en anglais (langue par défaut). */
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.filter((guide) => guide.copy.en).map((guide) => ({ guide: guide.slugs.en }));
}

export async function generateMetadata({ params }: { params: Promise<{ guide: string }> }): Promise<Metadata> {
  const guide = guideBySlug('en', (await params).guide);
  return guide ? guideMetadata(guide, 'en') : {};
}

export default async function Page({ params }: { params: Promise<{ guide: string }> }) {
  const guide = guideBySlug('en', (await params).guide);
  if (!guide) notFound();
  return <GuidePage guide={guide} lang="en" />;
}
