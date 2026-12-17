// Pantalla de carga: constantes compartidas entre el boot script (inline en
// <head>), el motor de animación (inline tras el overlay) y los componentes React.

/** Clave de sessionStorage: si existe, la pantalla de carga ya se mostró en esta pestaña. */
export const LOADER_STORAGE_KEY = 'moob-loader-played'

/** Atributo de <html> con el estado del loader. */
export const LOADER_ATTRIBUTE = 'data-loader'

/**
 * Estados de `<html data-loader>`:
 * - `play`: se está reproduciendo (primera carga de la pestaña).
 * - `skipping`: el usuario lo saltó (clic/tap/Esc); el overlay hace fade-out.
 * - `skip`: no se reproduce (ya se vio en la pestaña o prefers-reduced-motion).
 * - `done`: terminó; el overlay se quita del DOM.
 */
export type LoaderState = 'play' | 'skipping' | 'skip' | 'done'

/** Duración total de la animación (ms), incluida la salida. */
export const LOADER_TOTAL_MS = 3000

/** Momento del final (todos los arcos encendidos + flash). */
export const LOADER_FINALE_MS = 2330

/** Comienzo de la salida (zoom al globo + fade del overlay). */
export const LOADER_EXIT_MS = 2620

/** Duración del fade-out cuando el usuario salta la animación. */
export const LOADER_SKIP_FADE_MS = 320

/** Corte de seguridad: pase lo que pase, a los 5 s el loader termina. */
export const LOADER_SAFETY_MS = 5000

/**
 * Solo en desarrollo: `?loader-at=<ms>` fuerza el loader y congela la animación
 * en ese instante (frames deterministas para revisiones visuales).
 */
export const LOADER_DEBUG_PARAM = 'loader-at'
