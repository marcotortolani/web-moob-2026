/**
 * Motor de la pantalla de carga: globo de puntos en canvas 2D (proyección
 * ortográfica, sin three.js) que rota mientras se encienden los países donde
 * operamos y se trazan arcos de conexión entre ellos.
 *
 * Corre inline, justo después del overlay en el HTML del servidor, así que la
 * animación arranca antes de la hidratación. Se serializa con
 * `Function.prototype.toString()`: tiene que ser autocontenida (sin imports ni
 * variables externas); todos los datos llegan en `config`.
 */

export interface LoaderEnginePoint {
  iso: string
  lat: number
  lng: number
  /** ms en que se enciende. */
  at: number
  /** Índice del país desde el que sale su arco (-1 = sin arco). */
  from: number
}

export interface LoaderEngineConfig {
  /** Máscara de tierra (bits, base64) sobre una grilla lat/lng regular. */
  mask: string
  rows: number
  cols: number
  lat0: number
  lng0: number
  step: number
  points: LoaderEnginePoint[]
  /** Progreso [ms, %] no lineal: tramos rápidos y mesetas. */
  progress: [number, number][]
  /** Longitud central del globo en el tiempo [ms, lng]. */
  rotation: [number, number][]
  tilt: number
  total: number
  finale: number
  exit: number
  locale: string
  worldwide: string
  debugParam: string | null
}

export function loaderEngine(config: LoaderEngineConfig): void {
  const root = document.documentElement
  if (root.getAttribute('data-loader') !== 'play') return
  const overlay = document.getElementById('moob-loader')
  const canvas = document.getElementById(
    'moob-loader-canvas',
  ) as HTMLCanvasElement | null
  const statusEl = document.getElementById('moob-loader-status')
  const pctEl = document.getElementById('moob-loader-pct')
  const barEl = document.getElementById('moob-loader-bar')
  if (!overlay || !canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  let frozenAt = -1
  if (config.debugParam) {
    const raw = new URLSearchParams(location.search).get(config.debugParam)
    if (raw !== null) frozenAt = Math.max(0, Number(raw) || 0)
  }

  const D2R = Math.PI / 180
  const MINT = '64,176,157'
  const MINT_LIGHT = '94,196,179'
  const ARC_MS = 460
  const ARC_SAMPLES = 44

  const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
  const easeOutCubic = (v: number) => 1 - Math.pow(1 - v, 3)
  const easeInCubic = (v: number) => v * v * v
  const easeInOutSine = (v: number) => -(Math.cos(Math.PI * v) - 1) / 2
  const easeOutBack = (v: number) => {
    const c1 = 1.70158
    const c3 = c1 + 1
    return 1 + c3 * Math.pow(v - 1, 3) + c1 * Math.pow(v - 1, 2)
  }
  const keyframes = (frames: [number, number][], t: number) => {
    if (t <= frames[0][0]) return frames[0][1]
    for (let i = 1; i < frames.length; i++) {
      const [t1, v1] = frames[i]
      if (t <= t1) {
        const [t0, v0] = frames[i - 1]
        return v0 + (v1 - v0) * easeInOutSine((t - t0) / (t1 - t0))
      }
    }
    return frames[frames.length - 1][1]
  }
  const toVec = (lat: number, lng: number): [number, number, number] => {
    const la = lat * D2R
    const lo = lng * D2R
    return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)]
  }

  // — Puntos de tierra (misma grilla que el globo 3D del sitio) —
  const bits = atob(config.mask)
  const cells = config.rows * config.cols
  const landX = new Float32Array(cells)
  const landY = new Float32Array(cells)
  const landZ = new Float32Array(cells)
  let landCount = 0
  for (let i = 0; i < cells; i++) {
    if ((bits.charCodeAt(i >> 3) >> (7 - (i & 7))) & 1) {
      const v = toVec(
        config.lat0 + Math.floor(i / config.cols) * config.step,
        config.lng0 + (i % config.cols) * config.step,
      )
      landX[landCount] = v[0]
      landY[landCount] = v[1]
      landZ[landCount] = v[2]
      landCount++
    }
  }
  // 4 capas al frente (por profundidad) + 1 atrás: un fillStyle por capa.
  const LAYERS = 5
  const layerX: Float32Array[] = []
  const layerY: Float32Array[] = []
  const layerN = new Int32Array(LAYERS)
  for (let l = 0; l < LAYERS; l++) {
    layerX.push(new Float32Array(landCount))
    layerY.push(new Float32Array(landCount))
  }

  // — Países y arcos (círculo máximo, elevado en el medio) —
  const points = config.points
  const pointVec = points.map((p) => toVec(p.lat, p.lng))
  const arcs = points.map((p, i) => {
    if (p.from < 0) return null
    const a = pointVec[p.from]
    const b = pointVec[i]
    const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
    const omega = Math.acos(dot)
    const sin = Math.sin(omega)
    const lift = 0.04 + 0.24 * (omega / Math.PI)
    const samples = new Float32Array((ARC_SAMPLES + 1) * 3)
    for (let k = 0; k <= ARC_SAMPLES; k++) {
      const s = k / ARC_SAMPLES
      const fa = sin < 1e-6 ? 1 - s : Math.sin((1 - s) * omega) / sin
      const fb = sin < 1e-6 ? s : Math.sin(s * omega) / sin
      const h = 1 + lift * Math.sin(Math.PI * s)
      samples[k * 3] = (a[0] * fa + b[0] * fb) * h
      samples[k * 3 + 1] = (a[1] * fa + b[1] * fb) * h
      samples[k * 3 + 2] = (a[2] * fa + b[2] * fb) * h
    }
    return samples
  })

  let names: Intl.DisplayNames | null = null
  try {
    names = new Intl.DisplayNames([config.locale], { type: 'region' })
  } catch {
    names = null
  }
  const countryName = (iso: string) => {
    try {
      return (names && names.of(iso)) || iso
    } catch {
      return iso
    }
  }

  // — Tamaño del canvas (DPR máx. 2) —
  let dpr = 1
  const resize = () => {
    const rect = canvas.getBoundingClientRect()
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = Math.max(1, Math.round(rect.width * dpr))
    const h = Math.max(1, Math.round(rect.height * dpr))
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }
  }
  resize()
  addEventListener('resize', resize)

  // Proyección: rota a la longitud/latitud central y proyecta ortográfico.
  let cosL = 1
  let sinL = 0
  let cosB = 1
  let sinB = 0
  let px = 0
  let py = 0
  let pz = 0
  const project = (x: number, y: number, z: number) => {
    const x1 = x * cosL - z * sinL
    const z1 = x * sinL + z * cosL
    px = x1
    py = y * cosB - z1 * sinB
    pz = y * sinB + z1 * cosB
  }

  let lastLit = -1
  let lastPct = -1
  let finaleShown = false
  let skipHandled = false

  const draw = (t: number) => {
    const W = canvas.width
    const H = canvas.height
    const cx = W / 2
    const cy = H / 2
    const intro = easeOutCubic(clamp01(t / 520))
    const exitP = clamp01((t - config.exit) / (config.total - config.exit))
    const scale = (0.84 + 0.16 * intro) * (1 + 0.75 * easeInCubic(exitP))
    const R = W * 0.36 * scale
    const u = (W * 0.36) / 160 // unidad para tamaños (escala con el canvas)
    const finaleP = clamp01((t - config.finale) / 650)
    const flash =
      t >= config.finale ? Math.sin(Math.PI * clamp01((t - config.finale) / 420)) : 0

    const lng = keyframes(config.rotation, t) * D2R
    const lat = config.tilt * D2R
    cosL = Math.cos(lng)
    sinL = Math.sin(lng)
    cosB = Math.cos(lat)
    sinB = Math.sin(lat)

    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, W, H)
    ctx.globalAlpha = intro

    // Atmósfera
    const atmoR = Math.max(R * 1.02, Math.min(R * 1.32, W / 2))
    const atmo = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, atmoR)
    atmo.addColorStop(0, `rgba(${MINT},${0.2 + 0.25 * flash})`)
    atmo.addColorStop(1, `rgba(${MINT},0)`)
    ctx.fillStyle = atmo
    ctx.beginPath()
    ctx.arc(cx, cy, atmoR, 0, Math.PI * 2)
    ctx.fill()

    // Esfera: base oscura con brillo arriba a la izquierda
    const body = ctx.createRadialGradient(
      cx - R * 0.35,
      cy - R * 0.4,
      R * 0.05,
      cx,
      cy,
      R,
    )
    body.addColorStop(0, `rgba(${MINT},0.2)`)
    body.addColorStop(0.55, 'rgba(8,26,23,0.9)')
    body.addColorStop(1, 'rgba(2,8,7,0.96)')
    ctx.fillStyle = body
    ctx.beginPath()
    ctx.arc(cx, cy, R, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = `rgba(${MINT_LIGHT},${0.28 + 0.4 * flash})`
    ctx.lineWidth = Math.max(1, u * 0.9)
    ctx.stroke()

    // Puntos de tierra, agrupados por profundidad
    for (let l = 0; l < LAYERS; l++) layerN[l] = 0
    for (let i = 0; i < landCount; i++) {
      project(landX[i], landY[i], landZ[i])
      let layer: number
      if (pz < 0) {
        if (pz < -0.55) continue
        layer = 4
      } else {
        layer = pz < 0.25 ? 0 : pz < 0.5 ? 1 : pz < 0.75 ? 2 : 3
      }
      const n = layerN[layer]++
      layerX[layer][n] = cx + R * px
      layerY[layer][n] = cy - R * py
    }
    const dot = Math.max(1, R * 0.014)
    const layerAlpha = [0.38, 0.6, 0.8, 0.95, 0.09]
    const layerSize = [0.62, 0.78, 0.9, 1, 0.7]
    for (let l = 0; l < LAYERS; l++) {
      const s = dot * layerSize[l]
      const half = s / 2
      const boost = l === 4 ? 0 : 0.15 * flash
      ctx.fillStyle = `rgba(${l === 3 && flash > 0.4 ? MINT_LIGHT : MINT},${Math.min(1, layerAlpha[l] + boost)})`
      const xs = layerX[l]
      const ys = layerY[l]
      for (let i = 0, n = layerN[l]; i < n; i++) {
        ctx.fillRect(xs[i] - half, ys[i] - half, s, s)
      }
    }

    // Arcos de conexión
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    const visible = () => pz > 0 || px * px + py * py > 1
    for (let i = 0; i < points.length; i++) {
      const samples = arcs[i]
      if (!samples || t < points[i].at) continue
      const age = t - points[i].at
      const grow = easeOutCubic(clamp01(age / ARC_MS))
      const last = grow * ARC_SAMPLES
      const end = Math.ceil(last)
      const alpha = 0.7 + 0.3 * finaleP
      for (let pass = 0; pass < 2; pass++) {
        ctx.beginPath()
        let pen = false
        for (let k = 0; k <= end; k++) {
          let sx = samples[k * 3]
          let sy = samples[k * 3 + 1]
          let sz = samples[k * 3 + 2]
          if (k === end && end > last) {
            const f = last - (k - 1)
            sx = samples[(k - 1) * 3] + (sx - samples[(k - 1) * 3]) * f
            sy = samples[(k - 1) * 3 + 1] + (sy - samples[(k - 1) * 3 + 1]) * f
            sz = samples[(k - 1) * 3 + 2] + (sz - samples[(k - 1) * 3 + 2]) * f
          }
          project(sx, sy, sz)
          if (!visible()) {
            pen = false
            continue
          }
          const x = cx + R * px
          const y = cy - R * py
          if (pen) ctx.lineTo(x, y)
          else ctx.moveTo(x, y)
          pen = true
        }
        if (pass === 0) {
          ctx.strokeStyle = `rgba(${MINT},${0.16 * alpha + 0.2 * flash})`
          ctx.lineWidth = u * 4.2
        } else {
          ctx.strokeStyle = `rgba(${MINT_LIGHT},${alpha})`
          ctx.lineWidth = u * 1.25
        }
        ctx.stroke()
      }

      // Cabeza del arco mientras se dibuja; después, "paquetes" que viajan
      let head = -1
      let headAlpha = 1
      if (grow < 1) {
        head = last
      } else {
        const phase = ((age - ARC_MS) / 1250) % 1
        head = phase * ARC_SAMPLES
        headAlpha = Math.sin(Math.PI * phase) * 0.9
      }
      const k0 = Math.min(ARC_SAMPLES - 1, Math.floor(head))
      const f = head - k0
      project(
        samples[k0 * 3] + (samples[(k0 + 1) * 3] - samples[k0 * 3]) * f,
        samples[k0 * 3 + 1] + (samples[(k0 + 1) * 3 + 1] - samples[k0 * 3 + 1]) * f,
        samples[k0 * 3 + 2] + (samples[(k0 + 1) * 3 + 2] - samples[k0 * 3 + 2]) * f,
      )
      if (visible() && headAlpha > 0.02) {
        const hx = cx + R * px
        const hy = cy - R * py
        ctx.fillStyle = `rgba(${MINT_LIGHT},${0.28 * headAlpha})`
        ctx.beginPath()
        ctx.arc(hx, hy, u * 5, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = `rgba(255,255,255,${headAlpha})`
        ctx.beginPath()
        ctx.arc(hx, hy, u * 1.9, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    // Marcadores de países
    for (let i = 0; i < points.length; i++) {
      const v = pointVec[i]
      project(v[0], v[1], v[2])
      const vis = clamp01((pz + 0.04) / 0.2)
      if (vis <= 0) continue
      const x = cx + R * px
      const y = cy - R * py
      const age = t - points[i].at
      if (age < 0) {
        ctx.fillStyle = `rgba(${MINT_LIGHT},${0.45 * vis})`
        ctx.beginPath()
        ctx.arc(x, y, u * 1.3, 0, Math.PI * 2)
        ctx.fill()
        continue
      }
      const pop = Math.max(0, easeOutBack(clamp01(age / 380)))
      if (age < 360) {
        const f = age / 360
        ctx.fillStyle = `rgba(255,255,255,${0.4 * (1 - f) * vis})`
        ctx.beginPath()
        ctx.arc(x, y, u * (4 + 18 * f), 0, Math.PI * 2)
        ctx.fill()
      }
      const ring = (age % 1500) / 1500
      ctx.strokeStyle = `rgba(${MINT_LIGHT},${0.7 * (1 - ring) * vis})`
      ctx.lineWidth = u * 1.1
      ctx.beginPath()
      ctx.arc(x, y, u * (3 + 14 * ring), 0, Math.PI * 2)
      ctx.stroke()
      ctx.fillStyle = `rgba(${MINT},${0.45 * vis})`
      ctx.beginPath()
      ctx.arc(x, y, u * 5 * pop, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = `rgba(255,255,255,${vis})`
      ctx.beginPath()
      ctx.arc(x, y, u * 2.3 * pop, 0, Math.PI * 2)
      ctx.fill()
    }

    // Final: onda expansiva + destello
    if (t >= config.finale) {
      const wave = clamp01((t - config.finale) / 560)
      if (wave < 1) {
        // Radio acotado al canvas (W * 0.48) para que la onda no se recorte.
        const waveR = Math.min(R * (1 + 0.3 * easeOutCubic(wave)), W * 0.48)
        ctx.strokeStyle = `rgba(${MINT_LIGHT},${0.55 * (1 - wave)})`
        ctx.lineWidth = u * 2 * (1 - wave) + 1
        ctx.beginPath()
        ctx.arc(cx, cy, waveR, 0, Math.PI * 2)
        ctx.stroke()
      }
      if (flash > 0) {
        const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R)
        glow.addColorStop(0, `rgba(255,255,255,${0.32 * flash})`)
        glow.addColorStop(1, 'rgba(255,255,255,0)')
        ctx.fillStyle = glow
        ctx.beginPath()
        ctx.arc(cx, cy, R, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    ctx.globalAlpha = 1

    // — Textos: país que se conecta, porcentaje y barra —
    let lit = -1
    for (let i = 0; i < points.length; i++) if (t >= points[i].at) lit = i
    if (t >= config.finale) {
      if (!finaleShown && statusEl) {
        finaleShown = true
        statusEl.textContent = config.worldwide
        overlay.setAttribute('data-phase', 'finale')
      }
    } else if (lit !== lastLit && lit >= 0 && statusEl) {
      statusEl.textContent = countryName(points[lit].iso)
    }
    lastLit = lit
    const pct = Math.round(keyframes(config.progress, t))
    if (pct !== lastPct) {
      lastPct = pct
      if (pctEl) pctEl.textContent = `${pct}%`
      if (barEl) barEl.style.transform = `scaleX(${pct / 100})`
    }

    if (exitP > 0 && root.getAttribute('data-loader') === 'play') {
      overlay.style.opacity = String(1 - easeInOutSine(clamp01((exitP - 0.1) / 0.9)))
    }
  }

  let start = -1
  let raf = 0
  const stop = () => {
    cancelAnimationFrame(raf)
    removeEventListener('resize', resize)
  }
  const frame = (now: number) => {
    const state = root.getAttribute('data-loader')
    if (state === 'done' || !overlay.isConnected) {
      stop()
      return
    }
    if (start < 0) start = now
    const t = frozenAt >= 0 ? frozenAt : now - start
    if (state === 'skipping' && !skipHandled) {
      skipHandled = true
      overlay.style.opacity = ''
    }
    if (frozenAt < 0 && state === 'play' && t >= config.total) {
      root.setAttribute('data-loader', 'done')
      stop()
      return
    }
    draw(t)
    raf = requestAnimationFrame(frame)
  }
  draw(frozenAt >= 0 ? frozenAt : 0)
  raf = requestAnimationFrame(frame)
}
