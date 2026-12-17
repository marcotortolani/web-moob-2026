import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/seo'
import { SLIDE_META } from './_components/data'
import { SLIDES } from './_components/slides'
import { WrappedPlayer } from './_components/wrapped-player'

/**
 * `/wrapped2026` — Marketing Wrapped 2026, Lean's story-style year recap of
 * the Media Moob marketing team, ported from his standalone HTML. Internal
 * team page: not indexed and not in `sitemap.ts`.
 */
export const metadata: Metadata = {
  title: 'Media Moob — Marketing Wrapped 2026',
  description: 'Un breve resumen de nuestro año.',
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE_URL}/wrapped2026` },
}

export default function Wrapped2026Page() {
  return <WrappedPlayer meta={SLIDE_META} slides={SLIDES} />
}
