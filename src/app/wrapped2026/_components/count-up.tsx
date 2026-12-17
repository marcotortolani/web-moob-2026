'use client'

import { createContext, useContext, useEffect, useRef } from 'react'
import { cx } from './cx'

/**
 * Increments every time its slide becomes the active one (0 = never shown).
 * Provided by `WrappedPlayer` around each slide.
 */
export const SlideRunContext = createContext(0)

/**
 * Port of Lean's `count()`: when the slide is shown, counts from 0 to `to`
 * (easeOutQuart, 1.3 s, after 450 ms) formatted with `es-AR` separators.
 * Writes the text directly to the DOM like the original, one rAF per frame.
 */
export function CountUp({ to }: { to: number }) {
  const run = useContext(SlideRunContext)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || run === 0) return
    const show = (v: number) => {
      el.textContent = Math.round(v).toLocaleString('es-AR')
    }
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) {
      show(to)
      return
    }
    const t0 = performance.now() + 450
    let raf = 0
    const step = (now: number) => {
      const p = Math.min(Math.max((now - t0) / 1300, 0), 1)
      show(to * (1 - Math.pow(1 - p, 4)))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    step(t0)
    return () => cancelAnimationFrame(raf)
  }, [run, to])

  return (
    <b ref={ref} className={cx('n')}>
      0
    </b>
  )
}
