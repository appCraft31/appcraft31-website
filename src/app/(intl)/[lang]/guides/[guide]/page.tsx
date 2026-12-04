import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GuidePage } from '@/components/guides/GuidePage';
import { GUIDES, guideBySlug } from '@/lib/guides';
import { guideMetadata } from '@/lib/metadata';

/**
 * `/fr/guides/<slug>.html` — les guides traduits. Seul le français est rédigé :
 * aucune page de repli n'est produite pour les autres langues.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.filter((guide) => guide.copy.fr).map((guide) => ({ lang: 'fr', guide: guide.slugs.fr }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; guide: string }>;
}): Promise<Metadata> {
  const { lang, guide: slug } = await params;
  if (lang !== 'fr') return {};
  const guide = guideBySlug('fr', slug);
  return guide ? guideMetadata(guide, 'fr') : {};
}

export default async function Page({ params }: { params: Promise<{ lang: string; guide: string }> }) {
  const { lang, guide: slug } = await params;
  if (lang !== 'fr') notFound();
  const guide = guideBySlug('fr', slug);
  if (!guide) notFound();
  return <GuidePage guide={guide} lang="fr" />;
}
