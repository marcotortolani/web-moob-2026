'use client'

import Image from 'next/image'
import { useLoaderState } from './use-loader-state'

export interface LoadingScreenLabels {
  connecting: string
  tapToSkip: string
  clickToSkip: string
}

/**
 * Overlay de la pantalla de carga. Se renderiza en el HTML del servidor (así la
 * página nunca pinta antes que él) y lo anima `loaderEngine` (script inline que
 * va justo después). El CSS de `globals.css` lo oculta según `<html data-loader>`
 * y React lo quita del DOM cuando termina o no se reproduce.
 *
 * Los nodos que el motor modifica antes de hidratar llevan
 * `suppressHydrationWarning`.
 */
export function LoadingScreen({ labels }: { labels: LoadingScreenLabels }) {
  const state = useLoaderState()
  if (state === 'done' || state === 'skip' || state === 'none') return null

  return (
    <div
      id="moob-loader"
      className="moob-loader"
      aria-hidden="true"
      suppressHydrationWarning
    >
      <div className="moob-loader__glow" />
      <div className="relative flex w-[min(88vw,58svh,34rem)] flex-col items-center">
        <Image
          src="/images/media-moob-logo-large.webp"
          alt=""
          width={440}
          height={164}
          loading="eager"
          sizes="(min-width: 640px) 168px, 128px"
          className="moob-loader__logo h-auto w-32 sm:w-42"
        />
        <div className="relative mt-2 aspect-square w-full sm:mt-4">
          <div className="moob-loader__fallback" />
          <canvas
            id="moob-loader-canvas"
            className="absolute inset-0 h-full w-full"
            suppressHydrationWarning
          />
        </div>
        <div className="moob-loader__meta mt-1 w-full max-w-sm sm:mt-3">
          <div className="flex items-end justify-between gap-4">
            <span className="moob-loader__verb text-[10px] font-medium tracking-[0.28em] text-white/45 uppercase sm:text-[11px]">
              {labels.connecting}
            </span>
            <span
              id="moob-loader-pct"
              className="font-display min-w-[4ch] shrink-0 text-right text-2xl leading-none text-mint tabular-nums sm:text-3xl"
              suppressHydrationWarning
            >
              0%
            </span>
          </div>
          <span
            id="moob-loader-status"
            className="moob-loader__status font-display mt-1.5 block truncate text-lg leading-none tracking-[0.06em] text-white min-[375px]:text-xl sm:text-2xl"
            suppressHydrationWarning
          >
            {'\u00a0'}
          </span>
          <div className="mt-2 h-px w-full overflow-hidden bg-white/10">
            <div
              id="moob-loader-bar"
              className="moob-loader__bar h-full w-full origin-left bg-mint"
              suppressHydrationWarning
            />
          </div>
        </div>
      </div>
      <p className="moob-loader__hint absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] text-center text-[10px] tracking-[0.25em] text-white/35 uppercase">
        <span className="moob-loader__hint-touch">{labels.tapToSkip}</span>
        <span className="moob-loader__hint-mouse">{labels.clickToSkip}</span>
      </p>
    </div>
  )
}
