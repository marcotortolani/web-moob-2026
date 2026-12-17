'use client'

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import { SlideRunContext } from './count-up'
import { cx, sv } from './cx'
import { CONFETTI, STAR_CLIP, slideStars, type SlideMeta } from './data'

type Origin = { x: string; y: string }

/**
 * Story-style player: port of the inline <script> of Lean's page.
 *
 * - `go(n, x, y)`: circular reveal from the tap point, previous slide kept
 *   under it for 900 ms, top bar colors switched after 350 ms, counters
 *   restarted, "Volver a ver" on the last slide.
 * - rAF `tick`: advances the progress bar of the current slide and moves on
 *   after its duration, unless paused or held.
 * - Tap left 30% = back, rest = next; press and hold (220 ms) pauses
 *   animations; ←/→ navigate; Space toggles pause.
 *
 * Progress fills are written to the DOM per frame (as in the original) to
 * avoid a React render per frame.
 */
export function WrappedPlayer({ meta, slides }: { meta: readonly SlideMeta[]; slides: ReactNode[] }) {
  const total = meta.length
  const last = total - 1

  const [cur, setCur] = useState(0)
  const [prev, setPrev] = useState<number[]>([])
  const [origins, setOrigins] = useState<Array<Origin | null>>(() =>
    meta.map((_, i) => (i === 0 ? { x: '50%', y: '50%' } : null)),
  )
  const [runs, setRuns] = useState<number[]>(() => meta.map((_, i) => (i === 0 ? 1 : 0)))
  const [chrome, setChrome] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hold, setHold] = useState(false)

  const appRef = useRef<HTMLElement>(null)
  const fillsRef = useRef<Array<HTMLElement | null>>([])
  const curRef = useRef(0)
  const elapsedRef = useRef(0)
  const pausedRef = useRef(false)
  const holdRef = useRef(false)
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const timersRef = useRef(new Set<ReturnType<typeof setTimeout>>())

  const later = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(() => {
      timersRef.current.delete(id)
      fn()
    }, ms)
    timersRef.current.add(id)
  }, [])

  const go = useCallback(
    (target: number, x = '85%', y = '90%') => {
      const n = Math.max(0, Math.min(last, target))
      const o = curRef.current
      if (n === o) return
      setPrev((p) => [...p.filter((i) => i !== o && i !== n), o])
      later(() => setPrev((p) => p.filter((i) => i !== o)), 900)
      setOrigins((list) => list.map((v, i) => (i === n ? { x, y } : v)))
      setCur(n)
      curRef.current = n
      elapsedRef.current = 0
      later(() => setChrome(n), 350)
      fillsRef.current.forEach((f, i) => {
        if (f) f.style.transform = `scaleX(${i < n ? 1 : 0})`
      })
      setRuns((r) => r.map((v, i) => (i === n ? v + 1 : v)))
    },
    [last, later],
  )

  const togglePause = useCallback(() => {
    pausedRef.current = !pausedRef.current
    setPaused(pausedRef.current)
  }, [])

  const release = useCallback(() => {
    clearTimeout(holdTimerRef.current)
    holdRef.current = false
    setHold(false)
  }, [])

  // Progress loop.
  useEffect(() => {
    let lastNow = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const dt = Math.min(now - lastNow, 100)
      lastNow = now
      const c = curRef.current
      const fill = fillsRef.current[c]
      if (!pausedRef.current && !holdRef.current && c < last) {
        elapsedRef.current += dt
        if (fill) fill.style.transform = `scaleX(${Math.min(elapsedRef.current / meta[c].d, 1)})`
        if (elapsedRef.current >= meta[c].d) go(c + 1)
      } else if (c === last && fill) {
        fill.style.transform = 'scaleX(1)'
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [go, last, meta])

  // Keyboard: ←/→ navigate, Space toggles pause.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(curRef.current + 1)
      else if (e.key === 'ArrowLeft') go(curRef.current - 1)
      else if (e.key === ' ') {
        e.preventDefault()
        togglePause()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, togglePause])

  // Pending timeouts on unmount.
  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach(clearTimeout)
      timers.clear()
      clearTimeout(holdTimerRef.current)
    }
  }, [])

  const onPointerDown = () => {
    holdTimerRef.current = setTimeout(() => {
      holdRef.current = true
      setHold(true)
    }, 220)
  }

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const was = holdRef.current
    release()
    if (was || !appRef.current) return
    const r = appRef.current.getBoundingClientRect()
    const fx = (e.clientX - r.left) / r.width
    const x = `${fx * 100}%`
    const y = `${((e.clientY - r.top) / r.height) * 100}%`
    if (fx < 0.3) go(curRef.current - 1, x, y)
    else go(curRef.current + 1, x, y)
  }

  return (
    <main
      ref={appRef}
      className={cx('app', hold && 'hold')}
      style={sv({ '--fg': meta[chrome].fg, '--cp': STAR_CLIP })}
    >
      <div className={cx('stage')}>
        <div className={cx('topbar')} style={sv({ '--bg': meta[chrome].bg })}>
          <div className={cx('bars')}>
            {meta.map((_, i) => (
              <b key={i}>
                <i
                  ref={(el) => {
                    fillsRef.current[i] = el
                  }}
                />
              </b>
            ))}
          </div>
          <div className={cx('bar2')}>
            <span>Media Moob · Marketing 2026</span>
            <button
              type="button"
              className={cx('pz')}
              aria-label={paused ? 'Reanudar' : 'Pausar'}
              onClick={(e) => {
                e.stopPropagation()
                togglePause()
              }}
            >
              {paused ? '▶' : '❚❚'}
            </button>
          </div>
        </div>

        <div>
          {meta.map((m, i) => {
            const origin = origins[i]
            return (
              <section
                key={i}
                className={cx('s', i === cur && 'on', prev.includes(i) && 'prev')}
                style={sv({
                  '--bg': m.bg,
                  '--fg': m.fg,
                  '--ac': m.ac,
                  ...(origin ? { '--x': origin.x, '--y': origin.y } : {}),
                })}
                aria-label={`Placa ${i + 1}`}
              >
                {slideStars(i).map(([w, left, top], k) => (
                  <i key={k} className={cx('st')} style={sv({ '--w': w * 2.4, left, top })} />
                ))}
                <SlideRunContext.Provider value={runs[i]}>{slides[i]}</SlideRunContext.Provider>
                {i === last &&
                  CONFETTI.map((c, k) => (
                    <i
                      key={`cf${k}`}
                      className={cx('cf')}
                      style={sv({ left: c.left, '--c': c.color, '--d': c.delay })}
                    />
                  ))}
              </section>
            )
          })}
        </div>

        <div
          className={cx('tap')}
          aria-hidden="true"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={release}
          onPointerLeave={release}
        />
        <button
          type="button"
          className={cx('again')}
          style={{ display: cur === last ? 'block' : 'none' }}
          onClick={() => go(0, '50%', '80%')}
        >
          Volver a ver
        </button>
      </div>
    </main>
  )
}
