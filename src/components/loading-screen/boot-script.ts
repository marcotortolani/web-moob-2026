import {
  LOADER_DEBUG_PARAM,
  LOADER_SAFETY_MS,
  LOADER_SKIP_FADE_MS,
  LOADER_STORAGE_KEY,
} from './constants'

/**
 * Corre inline en <head>, antes del primer paint y de la hidratación. Decide si
 * el loader se reproduce, marca `<html data-loader>` y registra el salto por
 * clic/tap/Esc (funciona aunque React todavía no haya hidratado).
 *
 * Se serializa con `Function.prototype.toString()`: tiene que ser autocontenida
 * (sin imports ni variables externas).
 */
function loaderBoot(
  storageKey: string,
  safetyMs: number,
  fadeMs: number,
  debugParam: string | null,
): void {
  const root = document.documentElement
  const get = () => root.getAttribute('data-loader')
  const set = (value: string) => root.setAttribute('data-loader', value)

  let debug = false
  let play = false
  try {
    debug =
      debugParam !== null &&
      new URLSearchParams(location.search).has(debugParam)
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (debug) {
      play = true
    } else if (!reduce && !sessionStorage.getItem(storageKey)) {
      sessionStorage.setItem(storageKey, '1')
      play = true
    }
  } catch {
    play = false
  }
  set(play ? 'play' : 'skip')
  if (!play) return

  const finish = () => {
    off()
    const state = get()
    if (state === 'play' || state === 'skipping') set('done')
  }
  const skip = () => {
    if (get() !== 'play') {
      off()
      return
    }
    off()
    set('skipping')
    setTimeout(finish, fadeMs)
  }
  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape') skip()
  }
  function off() {
    removeEventListener('keydown', onKey, true)
    removeEventListener('pointerdown', skip, true)
  }
  addEventListener('keydown', onKey, true)
  addEventListener('pointerdown', skip, { capture: true, passive: true })
  if (!debug) setTimeout(finish, safetyMs)
}

export function getLoaderBootScript(debug: boolean): string {
  const args = [
    JSON.stringify(LOADER_STORAGE_KEY),
    LOADER_SAFETY_MS,
    LOADER_SKIP_FADE_MS,
    JSON.stringify(debug ? LOADER_DEBUG_PARAM : null),
  ].join(',')
  return `(${loaderBoot.toString()})(${args})`
}
