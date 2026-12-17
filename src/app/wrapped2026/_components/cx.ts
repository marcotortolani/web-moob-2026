import type { CSSProperties } from 'react'
import styles from '../wrapped.module.css'

/**
 * Maps Lean's original class names (space separated, e.g. `'t a cr'`) to the
 * hashed CSS Module classes, so the markup can keep his short names.
 * Throws on unknown names so a typo never ships an unstyled element.
 */
export function cx(...names: Array<string | false | null | undefined>): string {
  return names
    .filter((n): n is string => Boolean(n))
    .flatMap((n) => n.split(' '))
    .filter(Boolean)
    .map((n) => {
      const cls = styles[n]
      if (!cls) throw new Error(`wrapped2026: unknown CSS class "${n}"`)
      return cls
    })
    .join(' ')
}

/** Inline style that may also carry CSS custom properties (`--r`, `--i`…). */
export type Vars = CSSProperties & Record<`--${string}`, string | number>

/** Typed identity so object literals with custom properties fit `style`. */
export const sv = (style: Vars): CSSProperties => style

/** Lean's layout unit: `calc(var(--u)*x)`. */
export const u = (x: number): string => `calc(var(--u)*${x})`

/**
 * Lean numbered every `.a` element of a slide in document order (`--i`) to
 * stagger the pop-in. Call `next()` once per `.a` element, in markup order.
 */
export function seq(): () => number {
  let j = 0
  return () => j++
}
