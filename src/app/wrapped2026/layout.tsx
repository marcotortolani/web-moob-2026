import type { Metadata, Viewport } from 'next'
import { Anton, Bricolage_Grotesque } from 'next/font/google'
import styles from './wrapped.module.css'

/**
 * Root layout for `/wrapped2026` (Marketing Wrapped 2026, internal team page).
 *
 * Like `/co-tyc`, this route lives outside the `[locale]` tree: no i18n, no
 * site header/footer and no `globals.css` (Lean's page brings its own styles,
 * scoped in `wrapped.module.css`). Without a shared `src/app/layout.tsx`, this
 * sibling segment renders its own `<html>`/`<body>`. See `src/proxy.ts` for the
 * matcher exclusion.
 */

const anton = Anton({
  variable: '--font-anton',
  subsets: ['latin'],
  weight: '400',
})

// Lean's original requested opsz 12..96, wdth 75..100 and wght 500..800.
const bricolage = Bricolage_Grotesque({
  variable: '--font-bricolage',
  subsets: ['latin'],
  axes: ['opsz', 'wdth'],
})

export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#15121f',
}

export default function Wrapped2026Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${anton.variable} ${bricolage.variable} ${styles.html}`}>
      <body className={styles.body}>{children}</body>
    </html>
  )
}
