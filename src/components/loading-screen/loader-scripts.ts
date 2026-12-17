// Solo servidor: arma los scripts inline de la pantalla de carga. La máscara de
// tierra se calcula acá a partir de los mismos datos del globo 3D, así que esos
// ~97 KB de JSON nunca viajan en el bundle del cliente (en el HTML va una
// máscara de bits de ~4 KB).
import landCoords from '@/data/globe-land-coordinates.json'
import { OPERATION_LOCATIONS } from '@/lib/countries'
import { getLoaderBootScript } from './boot-script'
import {
  LOADER_DEBUG_PARAM,
  LOADER_EXIT_MS,
  LOADER_FINALE_MS,
  LOADER_TOTAL_MS,
} from './constants'
import {
  loaderEngine,
  type LoaderEngineConfig,
  type LoaderEnginePoint,
} from './engine-script'

const STEP = 1.5

function buildLandMask() {
  const coords = landCoords as [number, number][]
  let minLat = Infinity
  let maxLat = -Infinity
  for (const [lat] of coords) {
    if (lat < minLat) minLat = lat
    if (lat > maxLat) maxLat = lat
  }
  const lng0 = -180
  const rows = Math.round((maxLat - minLat) / STEP) + 1
  const cols = Math.round(360 / STEP)
  const bytes = new Uint8Array(Math.ceil((rows * cols) / 8))
  for (const [lat, lng] of coords) {
    const r = Math.round((lat - minLat) / STEP)
    const c = Math.round((lng - lng0) / STEP)
    if (r < 0 || r >= rows || c < 0 || c >= cols) continue
    const i = r * cols + c
    bytes[i >> 3] |= 1 << (7 - (i & 7))
  }
  return {
    mask: Buffer.from(bytes).toString('base64'),
    rows,
    cols,
    lat0: minLat,
    lng0,
    step: STEP,
  }
}

/**
 * Orden en que se encienden los países (ms) y de qué país sale cada arco.
 * Ráfagas y pausas a propósito: el progreso no se siente lineal. Arranca en
 * Uruguay y cruza LATAM → Europa → África → Medio Oriente, siguiendo la rotación.
 */
const SEQUENCE: [iso: string, at: number, from: string | null][] = [
  ['UY', 380, null],
  ['AR', 470, 'UY'],
  ['PY', 540, 'UY'],
  ['CL', 820, 'AR'],
  ['BO', 880, 'PY'],
  ['PE', 930, 'BO'],
  ['BR', 990, 'UY'],
  ['MX', 1250, 'PE'],
  ['EC', 1330, 'PE'],
  ['CO', 1500, 'EC'],
  ['VE', 1560, 'CO'],
  ['PT', 1610, 'BR'],
  ['ES', 1660, 'PT'],
  ['GH', 1700, 'BR'],
  ['NG', 1950, 'GH'],
  ['ZM', 2030, 'NG'],
  ['MZ', 2100, 'ZM'],
  ['KE', 2160, 'NG'],
  ['AE', 2220, 'ES'],
]

const PROGRESS: [number, number][] = [
  [0, 0],
  [380, 6],
  [600, 21],
  [800, 24],
  [1000, 43],
  [1240, 47],
  [1340, 55],
  [1500, 58],
  [1720, 84],
  [1940, 87],
  [2240, 97],
  [LOADER_FINALE_MS, 100],
]

/** Longitud central del globo: lenta en LATAM, acelera hacia África. */
const ROTATION: [number, number][] = [
  [0, -76],
  [1300, -52],
  [1750, -32],
  [2250, -4],
  [LOADER_TOTAL_MS, 26],
]

function buildPoints(): LoaderEnginePoint[] {
  const byIso = new Map(OPERATION_LOCATIONS.map((l) => [l.iso, l]))
  const order = SEQUENCE.filter(([iso]) => byIso.has(iso))
  return order.map(([iso, at, from]) => {
    const loc = byIso.get(iso)!
    return {
      iso,
      lat: loc.lat,
      lng: loc.lng,
      at,
      from: from ? order.findIndex(([other]) => other === from) : -1,
    }
  })
}

const LAND = buildLandMask()
const POINTS = buildPoints()

/** JSON seguro para incrustar dentro de <script>. */
function inlineJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029')
}

const DEBUG = process.env.NODE_ENV !== 'production'

export function getLoaderHeadScript(): string {
  return getLoaderBootScript(DEBUG)
}

export function getLoaderEngineScript(
  locale: string,
  labels: { worldwide: string },
): string {
  const config: LoaderEngineConfig = {
    ...LAND,
    points: POINTS,
    progress: PROGRESS,
    rotation: ROTATION,
    tilt: 6,
    total: LOADER_TOTAL_MS,
    finale: LOADER_FINALE_MS,
    exit: LOADER_EXIT_MS,
    locale,
    worldwide: labels.worldwide,
    debugParam: DEBUG ? LOADER_DEBUG_PARAM : null,
  }
  return `(${loaderEngine.toString()})(${inlineJson(config)})`
}
