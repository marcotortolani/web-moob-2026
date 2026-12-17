'use client'

import { useSyncExternalStore } from 'react'
import { LOADER_ATTRIBUTE, type LoaderState } from './constants'

/**
 * `pending`: render del servidor / hidratación (todavía no se sabe).
 * `none`: la página no tiene boot script (fuera de `[locale]`).
 */
export type LoaderSnapshot = LoaderState | 'pending' | 'none'

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: [LOADER_ATTRIBUTE],
  })
  return () => observer.disconnect()
}

function getSnapshot(): LoaderSnapshot {
  const value = document.documentElement.getAttribute(LOADER_ATTRIBUTE)
  return value === 'play' ||
    value === 'skipping' ||
    value === 'skip' ||
    value === 'done'
    ? value
    : 'none'
}

function getServerSnapshot(): LoaderSnapshot {
  return 'pending'
}

/** Estado actual de la pantalla de carga (lee `<html data-loader>`). */
export function useLoaderState(): LoaderSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

/**
 * `true` cuando el overlay ya no tapa la página: terminó, se saltó o no se
 * reproduce. Sirve para arrancar las animaciones de entrada recién después del
 * loader. Si el loader no se reproduce, pasa a `true` en el primer render
 * post-hidratación (mismo comportamiento que sin loader).
 */
export function useLoaderDone(): boolean {
  const state = useLoaderState()
  return state === 'done' || state === 'skip' || state === 'none'
}
