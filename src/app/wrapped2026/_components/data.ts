/**
 * Data of Lean's Marketing Wrapped 2026 (copy kept verbatim, in Spanish).
 */

/** [name, role, photo] — photos optimized to WebP under /public/wrapped2026. */
export const TEAM: ReadonlyArray<readonly [string, string, string]> = [
  ['Mechi', 'GERENTE DE MARKETING', '/wrapped2026/mechi.webp'],
  ['Almu', 'CONTENIDO Y PRODUCCIÓN', '/wrapped2026/almu.webp'],
  ['Anto', 'CONTENIDO Y PRODUCCIÓN', '/wrapped2026/anto.webp'],
  ['Cami', 'CONTENIDO Y PRODUCCIÓN', '/wrapped2026/cami.webp'],
  ['Fran', 'EQUIPO YOUTUBE', '/wrapped2026/fran.webp'],
  ['Isaac', 'CONTENIDO Y PRODUCCIÓN', '/wrapped2026/isaac.webp'],
  ['Juli', 'CONTENIDO Y PRODUCCIÓN', '/wrapped2026/juli.webp'],
  ['Lean', 'CONTENIDO Y PRODUCCIÓN', '/wrapped2026/lean.webp'],
  ['Luli', 'CONTENIDO Y PRODUCCIÓN', '/wrapped2026/luli.webp'],
  ['Marco', 'DESARROLLO FRONTEND', '/wrapped2026/marco.webp'],
  ['Ro', 'CONTENIDO Y PRODUCCIÓN', '/wrapped2026/ro.webp'],
  ['Valen', 'CONTENIDO Y PRODUCCIÓN', '/wrapped2026/valen.webp'],
]

export const PC = ['#ff5a1f', '#7a4dff', '#3b3bff', '#ff9ad5', '#c8ff2e', '#ffc62b'] as const

export const REF = [
  '🇦🇷 Argentina',
  '🇲🇽 México',
  '🇨🇴 Colombia',
  '🇨🇱 Chile',
  '🇵🇪 Perú',
  '🇻🇪 Venezuela',
  '🇪🇸 España',
  '🇧🇷 Brasil',
  '🇺🇸 EE.UU.',
  '🇺🇾 Uruguay',
  '🇵🇾 Paraguay',
  '🇵🇦 Panamá',
  '🇪🇨 Ecuador',
  '🇨🇷 Costa Rica',
  '🇬🇹 Guatemala',
  '🇩🇴 Rep. Dominicana',
  '🇧🇴 Bolivia',
  '🇮🇹 Italia',
  '🇵🇹 Portugal',
]

export const NXT = [
  '🇻🇪 Venezuela',
  '🇨🇱 Chile',
  '🇵🇪 Perú',
  '🇵🇦 Panamá',
  '🇨🇴 Colombia',
  '🇵🇾 Paraguay',
  '🇪🇸 España',
  '🇧🇷 Brasil',
  '🇲🇿 Mozambique',
  '🇬🇭 Ghana',
  '🇰🇪 Kenia',
  '🇿🇲 Zambia',
  '🇿🇦 Sudáfrica',
]

export const LND: ReadonlyArray<readonly [string, number]> = [
  ['🇪🇸 Movistar España', 20],
  ['🇻🇪 Movistar Venezuela', 14],
  ['🇬🇭 MTN Ghana', 14],
  ['🇨🇱 Movistar Chile', 10],
  ['🇲🇿 Vodacom Mozambique', 4],
  ['🇰🇪 Safaricom Kenia', 4],
  ['🇧🇩 Banglalink', 3],
  ['🇿🇲 MTN Zambia', 2],
]

export const NEW8: ReadonlyArray<readonly [string, string]> = [
  ['Team Gamers v3', 'Rediseño íntegro y moderno.'],
  ['Loco x la Cocina v3', 'Rediseño íntegro, pixel-perfect.'],
  ['Story Rush', 'Microseries, cero WordPress.'],
  ['Audio Rush', 'Audioseries en ES y EN.'],
  ['Más Travel Microseries', 'Edición Fred: series y microseries.'],
  ['Total Fitness Amarillo', 'Edición especial MTN.'],
  ['Club de Energía', 'Maqueta funcional, con oráculo.'],
  ['Products HUB', 'En proceso: todas las demos juntas.'],
]

export const HIT: ReadonlyArray<readonly [string, string]> = [
  ['MAY', 'Inventario global de portales WP · arranca Club de Energía'],
  ['28/05', 'Web Moob en dominio propio, a tiempo'],
  ['JUN', 'Arranca el Products HUB · web Moob en EN y PT'],
  ['30/07', 'Team Gamers v3 a producción en Movistar Venezuela'],
  ['AGO', 'Total Fitness con paleta configurable: MTN Zambia en amarillo'],
  ['NOV', 'LXC v3 entregado en Movistar Venezuela'],
  [
    'NUEVO',
    'Story Rush y Audio Rush: estrenamos microseries y audioseries, un formato de contenido nuevo para Moob',
  ],
]

export const LAUNCHES = [
  'Más Travel',
  'Parense de Manos',
  'Comicopolis',
  'Story Rush',
  'Audiorush',
  'Club de Energía',
  'Super App Más Móvil',
  'Portal de Promociones y Activaciones',
  'Campus Didacta',
  'Página Heinz',
  '¡Nueva web de Media Moob!',
]

export const REDESIGNS = [
  'Team Gamers',
  'Loco por la Cocina',
  'Travel Vlog',
  'Cruce de Campeones',
  'Club Media',
]

export const AI_TOOLS = [
  'Gemini',
  'Claude',
  'Freepik (imagen y video)',
  'Google Stitch',
  'Chat GPT',
  'Higgsfield',
  'Codex',
  'Runaway',
  'Way in video',
  'Elevenlabs',
  'Adobe Firefly',
]

export const TICKER =
  '+300 horas de estudio ✦ 19 países ✦ 71 landings ✦ 172 presentaciones ✦ +2 millones de impresiones ✦ '.repeat(
    4,
  )

/** Per-slide colors and duration (ms), same order as Lean's `S` array. */
export type SlideMeta = { bg: string; fg: string; ac: string; d: number }

export const SLIDE_META: readonly SlideMeta[] = [
  { bg: '#15121f', fg: '#fff2da', ac: '#c8ff2e', d: 6500 },
  { bg: '#fff2da', fg: '#15121f', ac: '#ff5a1f', d: 7500 },
  { bg: '#3b3bff', fg: '#fff2da', ac: '#c8ff2e', d: 6000 },
  { bg: '#ff5a1f', fg: '#15121f', ac: '#ffc62b', d: 8500 },
  { bg: '#c8ff2e', fg: '#15121f', ac: '#ff9ad5', d: 7500 },
  { bg: '#15121f', fg: '#fff2da', ac: '#ff5470', d: 9000 },
  { bg: '#ff9ad5', fg: '#15121f', ac: '#ffc62b', d: 8000 },
  { bg: '#ff9ad5', fg: '#15121f', ac: '#c8ff2e', d: 8500 },
  { bg: '#5cc8ff', fg: '#15121f', ac: '#ffc62b', d: 7500 },
  { bg: '#3b3bff', fg: '#fff2da', ac: '#c8ff2e', d: 9500 },
  { bg: '#ffc62b', fg: '#15121f', ac: '#fff2da', d: 8000 },
  { bg: '#15121f', fg: '#fff2da', ac: '#c8ff2e', d: 9500 },
  { bg: '#7a4dff', fg: '#fff2da', ac: '#c8ff2e', d: 8500 },
  { bg: '#c8ff2e', fg: '#15121f', ac: '#ffc62b', d: 8000 },
  { bg: '#ffc62b', fg: '#15121f', ac: '#ff5a1f', d: 10500 },
  { bg: '#3b3bff', fg: '#fff2da', ac: '#c8ff2e', d: 8500 },
  { bg: '#7a4dff', fg: '#fff2da', ac: '#ff9ad5', d: 8500 },
  { bg: '#fff2da', fg: '#15121f', ac: '#ff5a1f', d: 60000 },
]

/** Lean's `P(n, a, b)`: n-point star polygon, outer radius a%, inner b%. */
function starPolygon(n: number, a: number, b: number): string {
  const points = Array.from({ length: n * 2 }, (_, i) => {
    const r = i % 2 ? b : a
    const t = (i * Math.PI) / n
    return `${(50 + r * Math.sin(t)).toFixed(1)}% ${(50 - r * Math.cos(t)).toFixed(1)}%`
  })
  return `polygon(${points.join()})`
}

/** Shape shared by the spinning background stars and the final burst. */
export const STAR_CLIP = starPolygon(12, 50, 40)

/**
 * Background stars: Lean prepended two per slide (B ends up before A).
 * [width factor, left, top]
 */
export function slideStars(i: number) {
  const a = ([[8, '-7%', '12%'], [7, '82%', '8%']] as const)[i % 2]
  const b = ([[11, '-12%', '72%'], [9, '80%', '76%']] as const)[(i + 1) % 2]
  return [b, a]
}

/**
 * Confetti of the last slide. Lean used `Math.random()` on every load; a fixed
 * seed keeps server and client markup identical (no hydration mismatch).
 */
function mulberry32(seed: number) {
  let s = seed
  return () => {
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const rand = mulberry32(2026)
export const CONFETTI = Array.from({ length: 26 }, (_, i) => ({
  left: `${rand() * 100}%`,
  color: PC[i % 6],
  delay: `${(rand() * 4).toFixed(2)}s`,
}))
