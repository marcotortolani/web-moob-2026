import Image from 'next/image'
import type { ReactNode } from 'react'
import { CountUp } from './count-up'
import { cx, seq, sv, u } from './cx'
import {
  AI_TOOLS,
  HIT,
  LAUNCHES,
  LND,
  NEW8,
  NXT,
  PC,
  REDESIGNS,
  REF,
  TEAM,
  TICKER,
} from './data'

/*
 * The 18 slides ("placas") of Lean's Marketing Wrapped 2026, ported 1:1 from
 * the template strings of his `S` array. Every element keeps his class names
 * and inline styles; `.a` elements receive `--i` in document order (`next()`).
 * Server components: only the counters and the player are client code.
 */

type Next = () => number

/** Lean's `N(t, p)`: optional prefix + animated counter. */
function N({ t, p = '' }: { t: number; p?: string }) {
  return (
    <>
      {p}
      <CountUp to={t} />
    </>
  )
}

/** Lean's `H(k, h, sz)`: kicker + Anton headline. */
function H({ k, h, sz = 10, i }: { k: ReactNode; h: ReactNode; sz?: number; i: number }) {
  return (
    <div className={cx('a')} style={sv({ '--i': i })}>
      <div className={cx('k')}>{k}</div>
      <div className={cx('h')} style={{ fontSize: u(sz) }}>
        {h}
      </div>
    </div>
  )
}

/** Lean's `T(n, l, c, p, sp)`: stat tile. */
function T({
  n,
  l,
  c = '',
  p = '+',
  sp = '',
  i,
}: {
  n: number
  l: string
  c?: string
  p?: string
  sp?: string
  i: number
}) {
  return (
    <div className={cx('t a', c, sp)} style={sv({ '--i': i })}>
      <span className={cx('n')}>
        <N t={n} p={p} />
      </span>
      <span className={cx('l')}>{l}</span>
    </div>
  )
}

/** Lean's `CH(a, f)`: chips. */
function chips(items: readonly string[], next: Next, f = '') {
  return items.map((x) => (
    <span key={x} className={cx('c a', f)} style={sv({ '--i': next() })}>
      {x}
    </span>
  ))
}

type Pile = { src: string; alt: string; px: string; py: string; pr: string; width?: number }

/** Lean's `.pile-pol` polaroid stack. `sizes` mirrors the rendered width. */
function pile(items: Pile[], next: Next, sizes: string) {
  return items.map((p, z) => (
    <div
      key={p.src}
      className={cx('pile-pol a')}
      style={sv({
        ...(p.width ? { width: u(p.width) } : {}),
        '--px': p.px,
        '--py': p.py,
        '--pr': p.pr,
        zIndex: z + 1,
        '--i': next(),
      })}
    >
      <span className={cx('pile-img')}>
        <Image src={p.src} alt={p.alt} fill sizes={sizes} />
      </span>
    </div>
  ))
}

const LOGO_SIZES = '(min-width: 520px) 22vh, 42vw'
const AVATAR_SIZES = '(min-width: 520px) 10vh, 19vw'

function Slide0() {
  const a = seq()
  return (
    <>
      <div className={cx('a')} style={sv({ '--i': a() })}>
        <div className={cx('logo-png-box')}>
          <Image
            className={cx('logo-png')}
            src="/wrapped2026/logo-media-moob.webp"
            alt="Media Moob"
            width={480}
            height={196}
            sizes={LOGO_SIZES}
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </div>
      <div className={cx('a h')} style={sv({ fontSize: u(12.5), '--i': a() })}>
        Marketing
        <br />
        Wrapped
      </div>
      <div className={cx('yr')}>
        {[...'2026'].map((d, i) => (
          <i
            key={i}
            style={sv({
              '--r': `${[-6, 4, -3, 7][i]}deg`,
              '--d': `${0.5 + i * 0.12}s`,
              background: ['#c8ff2e', '#ff9ad5', '#ff5a1f', '#ffc62b'][i],
            })}
          >
            {d}
          </i>
        ))}
      </div>
      <p className={cx('a k')} style={sv({ '--i': a() })}>
        Un breve resumen de nuestro año.
      </p>
      <div className={cx('tk')}>
        <div>{TICKER}</div>
      </div>
    </>
  )
}

function Slide1() {
  const a = seq()
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: u(1.4),
        height: '100%',
        justifyContent: 'center',
      }}
    >
      <H k="El equipo" h="Marketing" sz={12.5} i={a()} />
      <div className={cx('g g3')} style={{ gap: u(2.2), height: u(128) }}>
        {TEAM.map((m, i) => (
          <div
            key={m[0]}
            className={cx('pol a')}
            style={sv({ '--r': `${[-1.5, 1.2, -1, 1.5][i % 4]}deg`, '--i': a() })}
          >
            <div className={cx('ph')} style={sv({ '--c': PC[i % 6] })}>
              <Image
                className={cx('avatar-png')}
                src={m[2]}
                alt={m[0]}
                fill
                sizes={AVATAR_SIZES}
              />
            </div>
            <b>{m[0]}</b>
            <small>{m[1]}</small>
          </div>
        ))}
      </div>
    </div>
  )
}

function Slide2() {
  const a = seq()
  const tapes: Array<[string, number, string]> = [
    ['Un montón', -3, '#c8ff2e'],
    ['de cosas', 2, '#ff9ad5'],
    ['(muchas).', -2, '#ffc62b'],
  ]
  return (
    <>
      <p className={cx('a k')} style={sv({ fontSize: u(5.2), '--i': a() })}>
        2026 en retrospectiva.
        <br />
        Fue un año en el que hicimos
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: u(2) }}>
        {tapes.map(([w, r, c], i) => (
          <span
            key={w}
            className={cx('tape h')}
            style={sv({ '--r': `${r}deg`, '--i': i, background: c, fontSize: u(16.5) })}
          >
            {w}
          </span>
        ))}
      </div>
    </>
  )
}

function Slide3() {
  const a = seq()
  return (
    <>
      <H k="Producciones y" h="Contenido" sz={11} i={a()} />
      <div
        className={cx('t i a')}
        style={sv({
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          '--i': a(),
        })}
      >
        <div>
          <div className={cx('l')}>El Sindicato</div>
          <div className={cx('n')} style={{ fontSize: u(22) }}>
            <N t={300} p="+" />
          </div>
          <div className={cx('l')}>horas en el estudio</div>
        </div>
        <svg
          viewBox="0 0 48 48"
          style={{ width: u(19) }}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
        >
          <rect x="5" y="18" width="26" height="18" rx="4" />
          <path d="M31 23l12-6v18l-12-6z" />
          <circle cx="12" cy="11" r="4" />
          <circle cx="23" cy="11" r="4" />
          <circle cx="38" cy="10" r="2.5" fill="#ff5470" stroke="none" className={cx('pin')} />
        </svg>
      </div>
      <div className={cx('g g2')}>
        <T n={150} l="videos de externos" i={a()} />
        <T n={150} l="videos de produs propias" c="cr" i={a()} />
        <T n={200} l="videos por referentes" c="cr" i={a()} />
        <T n={50} l="creadores participaron" i={a()} />
        <T n={5000} l="notas editoriales" p="+" i={a()} />
        <T n={200} l="videos editados" c="cr" i={a()} />
        <T n={5} l="sorteos en redes" c="x" p="+" sp="sp" i={a()} />
      </div>
    </>
  )
}

function Globe() {
  return (
    <svg
      className={cx('globe')}
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth=".7"
    >
      <circle cx="50" cy="50" r="48" />
      <path d="M6 30h88M2 50h96M6 70h88" opacity=".6" />
      <ellipse cx="50" cy="50" rx="48" ry="48" style={{ animationDelay: '0s' }} />
      <ellipse cx="50" cy="50" rx="48" ry="48" style={{ animationDelay: '-3s' }} />
      <ellipse cx="50" cy="50" rx="48" ry="48" style={{ animationDelay: '-6s' }} />
      <g fill="var(--ac)" stroke="none">
        <circle className={cx('pin')} cx="34" cy="38" r="2.2" />
        <circle className={cx('pin')} cx="62" cy="58" r="2.2" style={{ animationDelay: '.5s' }} />
        <circle className={cx('pin')} cx="48" cy="72" r="2.2" style={{ animationDelay: '1s' }} />
        <circle className={cx('pin')} cx="70" cy="34" r="2.2" style={{ animationDelay: '1.4s' }} />
      </g>
    </svg>
  )
}

function Slide4() {
  const a = seq()
  return (
    <>
      <H k="Referentes contactados" h="alrededor del mundo" sz={10} i={a()} />
      <Globe />
      <div className={cx('a')} style={sv({ '--i': a() })}>
        <span className={cx('n')} style={{ fontSize: u(46) }}>
          <N t={19} />
        </span>
        <div className={cx('k')} style={{ fontWeight: 700 }}>
          países con referentes
        </div>
      </div>
      <div className={cx('cs')}>{chips(REF, a)}</div>
    </>
  )
}

function Slide5() {
  const a = seq()
  const pair: Array<[string, string]> = [
    ['≈482.502', 'minutos vistos por la audiencia'],
    ['3.732 min 14 s', 'de contenido publicado'],
  ]
  const four: Array<[string, string]> = [
    ['485', 'Videos reg.'],
    ['891', 'Shorts'],
    ['2', 'Directos'],
    ['485·487', 'Miniaturas'],
  ]
  const three: Array<[string, string]> = [
    ['12.316', 'Me gusta'],
    ['1.810', 'Compartidos'],
    ['373', 'Comentarios'],
  ]
  return (
    <>
      <H k="5 canales propios + 3 externos" h="Armamos el equipo de YouTube!!" sz={9.5} i={a()} />
      <div className={cx('t a')} style={sv({ '--ac': '#ff5470', '--i': a() })}>
        <span className={cx('l')}>Impresiones de miniaturas</span>
        <span className={cx('n')} style={{ fontSize: u(15) }}>
          <N t={2183916} />
        </span>
        <div className={cx('cs')}>
          <span className={cx('c')} style={{ borderColor: 'var(--ink)' }}>
            <b>979.359</b> vistas
          </span>
          <span className={cx('c')} style={{ borderColor: 'var(--ink)' }}>
            +1.969 subs netos
          </span>
        </div>
      </div>
      <div className={cx('g g2')}>
        {pair.map(([n, l], i) => (
          <div key={n} className={cx('t a', i ? 'cr' : 'i')} style={sv({ '--i': a() })}>
            <span className={cx('n')} style={{ fontSize: u(i ? 6.2 : 7.5) }}>
              {n}
            </span>
            <span className={cx('l')}>{l}</span>
          </div>
        ))}
      </div>
      <div className={cx('g g4')}>
        {four.map((x) => (
          <div key={x[1]} className={cx('a')} style={sv({ textAlign: 'center', '--i': a() })}>
            <div className={cx('n')} style={{ fontSize: u(x[0].length > 4 ? 5 : 8) }}>
              {x[0]}
            </div>
            <div className={cx('l')}>{x[1]}</div>
          </div>
        ))}
      </div>
      <div className={cx('g g3')}>
        {three.map((x) => (
          <div
            key={x[1]}
            className={cx('c a')}
            style={sv({
              flexDirection: 'column',
              borderRadius: u(3),
              padding: u(1.6),
              '--i': a(),
            })}
          >
            <b style={{ fontSize: u(5.4) }}>{x[0]}</b>
            {x[1]}
          </div>
        ))}
      </div>
    </>
  )
}

function Slide6() {
  const a = seq()
  return (
    <>
      <H k="Nuevos portales diseñados" h="(y/o rediseñados)" sz={9} i={a()} />
      <div
        className={cx('a')}
        style={sv({ display: 'flex', alignItems: 'flex-end', gap: u(3), '--i': a() })}
      >
        <span className={cx('n')} style={{ fontSize: u(40) }}>
          <N t={15} />
        </span>
        <span className={cx('k')} style={{ fontWeight: 700, paddingBottom: u(2) }}>
          en total
          <br />
          diseño y producto web
        </span>
      </div>
      <div className={cx('k a')} style={sv({ fontWeight: 700, '--i': a() })}>
        Lanzamientos
      </div>
      <div className={cx('cs')}>{chips(LAUNCHES, a, 'f')}</div>
      <div className={cx('k a')} style={sv({ fontWeight: 700, '--i': a() })}>
        Rediseñamos look and feel
      </div>
      <div className={cx('cs')}>{chips(REDESIGNS, a)}</div>
    </>
  )
}

function Slide7() {
  const a = seq()
  return (
    <>
      <H k="Hitos divertidos del equipo" h="Modo recreo 2026" sz={10} i={a()} />
      <div className={cx('g g2')}>
        <div className={cx('t cr a')} style={sv({ gap: u(0.8), '--i': a() })}>
          <div className={cx('l')}>Salidas after office</div>
          <div className={cx('n')} style={{ fontSize: u(13) }}>
            <N t={1} />
          </div>
          <div style={{ fontWeight: 700 }}>Almuerzo · Bowling · Daytona · Fichines</div>
        </div>
        <div className={cx('t a')} style={sv({ '--ac': '#c8ff2e', gap: u(0.8), '--i': a() })}>
          <div className={cx('l')}>Almuerzos temáticos</div>
          <div className={cx('n')} style={{ fontSize: u(13) }}>
            <N t={4} />
          </div>
          <div style={{ fontWeight: 700 }}>ediciones especiales del equipo</div>
        </div>
      </div>
      <div className={cx('t i a')} style={sv({ gap: u(1), '--i': a() })}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            gap: u(2),
          }}
        >
          <span className={cx('h')} style={{ fontSize: u(6.2) }}>
            Bowling · 342 palos tirados
          </span>
          <span className={cx('c f')} style={sv({ '--ac': '#ffc62b', fontSize: u(2.5) })}>
            14 strikes · 28 spares
          </span>
        </div>
        <div style={{ fontSize: u(3), lineHeight: 1.25 }}>
          Ganadores absolutos: <b>Valen y Marco</b> · Duelos al límite en <b>carreras de Daytona</b> y rondas épicas en los <b>fichines</b>.
        </div>
      </div>
      <div
        className={cx('t x a')}
        style={sv({
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: u(2),
          '--i': a(),
        })}
      >
        <div>
          <div className={cx('l')} style={{ color: 'var(--lime)' }}>
            Kilos de comida disfrutados de las producciones
          </div>
          <div
            className={cx('h')}
            style={{ fontSize: u(6.4), color: 'var(--cream)', marginTop: u(0.5) }}
          >
            No lo sabemos, pero es un montón.
          </div>
        </div>
        <span style={{ fontSize: u(7), lineHeight: 1 }}>🍕</span>
      </div>
      <div className={cx('recreo-pile')}>
        {pile(
          [
            { src: '/wrapped2026/recreo-1.webp', alt: 'Recreo 1', px: '-44%', py: '-22%', pr: '-14deg' },
            { src: '/wrapped2026/recreo-2.webp', alt: 'Recreo 2', px: '44%', py: '-19%', pr: '13deg' },
            { src: '/wrapped2026/recreo-3.webp', alt: 'Recreo 3', px: '0%', py: '24%', pr: '-2deg' },
          ],
          a,
          // 33u square, covered by a 16:10 photo -> request ~53u wide.
          '(min-width: 520px) 28vh, 53vw',
        )}
      </div>
    </>
  )
}

function Slide8() {
  const a = seq()
  return (
    <div className={cx('phrase-slide')} style={{ position: 'relative' }}>
      <span
        className={cx('a')}
        style={sv({
          position: 'absolute',
          right: u(2),
          top: u(22),
          fontSize: u(7.5),
          transform: 'rotate(18deg)',
          opacity: 0.85,
          pointerEvents: 'none',
          zIndex: 3,
          '--i': a(),
        })}
        aria-hidden="true"
      >
        ☹
      </span>
      <div className={cx('phrase-card a')} style={sv({ '--i': a() })}>
        <div className={cx('phrase-kicker')}>Mundial 2026</div>
        <div className={cx('phrase-title')}>También vimos el mundial!</div>
        <div style={{ fontWeight: 700, fontSize: u(3.5), lineHeight: 1.2, color: '#15121f' }}>
          qué lástima que perdimos la final
        </div>
      </div>
      <div className={cx('pile-stage')}>
        {pile(
          [
            { src: '/wrapped2026/mundial-1.webp', alt: 'Mundial 1', px: '-44%', py: '-22%', pr: '-14deg' },
            { src: '/wrapped2026/mundial-2.webp', alt: 'Mundial 2', px: '44%', py: '-19%', pr: '13deg' },
            { src: '/wrapped2026/mundial-3.webp', alt: 'Mundial 3', px: '0%', py: '24%', pr: '-2deg' },
          ],
          a,
          '(min-width: 520px) 27vh, 51vw',
        )}
      </div>
    </div>
  )
}

function Slide9() {
  const a = seq()
  const four: Array<[number, string]> = [
    [13, 'países Next'],
    [12, 'operadoras'],
    [4, 'ES·EN·PT·DE'],
    [9, 'temáticas'],
  ]
  return (
    <>
      <H k="En 2026 desarrollamos" h="muchos portales" sz={10} i={a()} />
      <div className={cx('g g2')}>
        <div className={cx('t a')} style={sv({ '--i': a() })}>
          <span className={cx('l')}>Front end · Next.js</span>
          <span className={cx('n')}>
            <N t={43} />
          </span>
          <span className={cx('l')}>portales de operadoras en Next</span>
        </div>
        <div className={cx('t cr a')} style={sv({ '--i': a() })}>
          <span className={cx('l')}>Sitios en prod o demo</span>
          <span className={cx('n')}>
            <N t={59} />
          </span>
          <span className={cx('l')}>+16 TEST · +6 en repo</span>
        </div>
      </div>
      <div className={cx('k a')} style={sv({ fontWeight: 700, '--i': a() })}>
        De Panamá a Zambia sin sacar el pasaporte
      </div>
      <div className={cx('g g4')}>
        {four.map((x) => (
          <div key={x[1]} className={cx('a')} style={sv({ textAlign: 'center', '--i': a() })}>
            <div className={cx('n')} style={{ fontSize: u(10), color: 'var(--ac)' }}>
              <N t={x[0]} />
            </div>
            <div className={cx('l')}>{x[1]}</div>
          </div>
        ))}
      </div>
      <div className={cx('cs')}>{chips(NXT, a)}</div>
      <div className={cx('t x a')} style={sv({ '--i': a() })}>
        <span className={cx('l')} style={{ color: 'var(--ac)' }}>
          Tu tipo de dev
        </span>
        <span className={cx('h')} style={{ fontSize: u(8) }}>
          Sos El Multisite.
        </span>
        <span style={{ fontSize: u(3), lineHeight: 1.25 }}>
          Un código, muchas marcas, muchos deploys. Donde había un portal copiado y pegado, dejaste un repo con config por operador. «¿Y si lo hacemos configurable?» · 9 repos multisite · EPA Mujer v4.4.0
        </span>
      </div>
    </>
  )
}

function Slide10() {
  const a = seq()
  return (
    <>
      <H k="Desarrollo de portales" h="8 portales nuevos que no existían" sz={9} i={a()} />
      <div className={cx('g g2')}>
        {NEW8.map((p, i) => (
          <div key={p[0]} className={cx('t a', i % 3 === 1 && 'i')} style={sv({ '--i': a() })}>
            <b style={{ fontSize: u(3.9), lineHeight: 1 }}>{p[0]}</b>
            <span style={{ fontSize: u(3), lineHeight: 1.15 }}>{p[1]}</span>
          </div>
        ))}
      </div>
      <div className={cx('a')} style={sv({ '--i': a() })}>
        <span className={cx('c f')} style={sv({ '--ac': '#ff9ad5' })}>
          + Bonus: VIP Seguros
        </span>
      </div>
    </>
  )
}

function Slide11() {
  const a = seq()
  return (
    <>
      <H k="Hitos de desarrollo" h="El año, mes a mes." sz={12} i={a()} />
      <div className={cx('tl')}>
        {HIT.map((x, i) => (
          <div
            key={x[0]}
            className={cx('r a')}
            style={sv({ ...(i === 6 ? { '--ac': '#ff9ad5' } : {}), '--i': a() })}
          >
            <b>{x[0]}</b>
            <span>{x[1]}</span>
          </div>
        ))}
      </div>
    </>
  )
}

function Slide12() {
  const a = seq()
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: u(2), width: '100%' }}>
      <H
        k="El futuro llego hace rato"
        h="Utilizamos una gran cantidad de herramientas de IA"
        sz={8.2}
        i={a()}
      />
      <div className={cx('cs')} style={{ gap: u(1.2) }}>
        {AI_TOOLS.map((x) => (
          <span key={x} className={cx('c a f')} style={sv({ '--ac': 'var(--cream)', '--i': a() })}>
            {x}
          </span>
        ))}
      </div>
    </div>
  )
}

function Slide13() {
  const a = seq()
  return (
    <>
      <H k="Campañas y" h="Material de campañas" sz={10} i={a()} />
      <div className={cx('g g2')}>
        <T n={40} l="campañas de Google" p="" i={a()} />
        <T n={720} l="banners + copys" c="cr" p="" i={a()} />
      </div>
      <div className={cx('t x a')} style={sv({ gap: u(2), '--i': a() })}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: u(3) }}>
          <span className={cx('n')} style={{ fontSize: u(24), color: 'var(--ac)' }}>
            <N t={71} />
          </span>
          <span className={cx('k')} style={{ fontWeight: 700, paddingBottom: u(1) }}>
            nuevas landings
            <br />
            page
          </span>
        </div>
        {LND.map((l, i) => (
          <div key={l[0]} className={cx('bar')} style={sv({ '--j': i, color: 'var(--cream)' })}>
            <span>{l[0]}</span>
            <i style={sv({ '--w': `${l[1] * 5}%`, background: 'var(--ac)' })} />
            <b>{l[1]}</b>
          </div>
        ))}
      </div>
    </>
  )
}

type Activation = { ac?: string; cls: string; place: string; title: string; size: number }

const ACTIVATIONS: Activation[] = [
  {
    cls: 't cr a',
    place: 'CHILE · MOVISTAR',
    title: 'Masterclass de Heinz Wuth en Movistar (LXC)',
    size: 3.2,
  },
  {
    cls: 't cr a',
    place: 'CHILE · MOVISTAR',
    title: 'Firma de libros de Heinz Wuth en tienda Movistar (LXC)',
    size: 3.2,
  },
  {
    ac: '#c8ff2e',
    cls: 't a',
    place: 'VENEZUELA · MOVISTAR',
    title:
      'Festival de Gaitas 2026 : Colegio San Agustín y Colegio Champagnat (LXC+QGV+TG)',
    size: 3.05,
  },
  {
    ac: '#ff9ad5',
    cls: 't a',
    place: 'VENEZUELA · MOVISTAR',
    title: 'Liga Diamante de Futbol: Diamante Amistad y Final Diamante (LXC+QGV+TG)',
    size: 3.05,
  },
  {
    ac: '#fff2da',
    cls: 't sp a',
    place: 'VENEZUELA · MOVISTAR',
    title: 'Activación LXC en centro comercial Cerro Verde con Victor Moreno (LXC)',
    size: 3.25,
  },
]

function Slide14() {
  const a = seq()
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: u(1.6),
        width: '100%',
        height: u(146),
      }}
    >
      <H k="Activaciones 2026" h="Un año de activaciones!" sz={8.6} i={a()} />
      <div className={cx('g g2')} style={{ gap: u(1.5) }}>
        {ACTIVATIONS.map((x) => (
          <div
            key={x.title}
            className={cx(x.cls)}
            style={sv({
              ...(x.ac ? { '--ac': x.ac } : {}),
              gap: u(0.55),
              padding: u(1.75),
              '--i': a(),
            })}
          >
            <div
              style={{
                fontWeight: 800,
                fontSize: u(2.3),
                textTransform: 'uppercase',
                opacity: 0.75,
              }}
            >
              {x.place}
            </div>
            <div style={{ fontWeight: 800, fontSize: u(x.size), lineHeight: 1.12 }}>
              {x.title}
            </div>
          </div>
        ))}
      </div>
      <div className={cx('pile-stage')} style={{ minHeight: u(50) }}>
        {pile(
          [
            { src: '/wrapped2026/act-1.webp', alt: 'Activación 1', px: '-58%', py: '-15%', pr: '-15deg', width: 39 },
            { src: '/wrapped2026/act-2.webp', alt: 'Activación 2', px: '-20%', py: '16%', pr: '-6deg', width: 39 },
            { src: '/wrapped2026/act-3.webp', alt: 'Activación 3', px: '20%', py: '-14%', pr: '6deg', width: 39 },
            { src: '/wrapped2026/act-4.webp', alt: 'Activación 4', px: '58%', py: '16%', pr: '15deg', width: 39 },
          ],
          a,
          '(min-width: 520px) 21vh, 39vw',
        )}
      </div>
    </div>
  )
}

type Phrase = { kicker: string; title: string; bg?: string; size?: number }

function PhraseClosing({
  phrases,
  photos,
}: {
  phrases: Phrase[]
  photos: Array<[src: string, alt: string]>
}) {
  const a = seq()
  const pos = [
    { px: '-47%', py: '-16%', pr: '-14deg' },
    { px: '47%', py: '-14%', pr: '13deg' },
    { px: '0%', py: '19%', pr: '-2deg' },
  ]
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: u(2.5),
        width: '100%',
        height: u(146),
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: u(1.8) }}>
        {phrases.map((p) => (
          <div
            key={p.kicker}
            className={cx('phrase-card a')}
            style={sv({
              padding: u(2.4),
              ...(p.bg ? { background: p.bg } : {}),
              '--i': a(),
            })}
          >
            <div className={cx('phrase-kicker')}>{p.kicker}</div>
            <div className={cx('phrase-title')} style={{ fontSize: u(p.size ?? 4.8) }}>
              {p.title}
            </div>
          </div>
        ))}
      </div>
      <div className={cx('pile-stage')} style={{ minHeight: u(56) }}>
        {pile(
          photos.map(([src, alt], i) => ({ src, alt, ...pos[i], width: 42 })),
          a,
          '(min-width: 520px) 22vh, 42vw',
        )}
      </div>
    </div>
  )
}

function Slide15() {
  return (
    <PhraseClosing
      phrases={[
        {
          kicker: 'Nuestro género más escuchado',
          title: 'reuniones que podrían haber sido un mail.',
        },
        {
          kicker: 'Nuestra frase más repetida',
          title: '¿Llegamos para el lanzamiento?',
          bg: '#c8ff2e',
        },
        { kicker: 'Nuestro destino favorito', title: 'el próximo mercado.', bg: '#ffc62b' },
      ]}
      photos={[
        ['/wrapped2026/cierre-1a.webp', 'Cierre 1A'],
        ['/wrapped2026/cierre-1b.webp', 'Cierre 1B'],
        ['/wrapped2026/cierre-1c.webp', 'Cierre 1C'],
      ]}
    />
  )
}

function Slide16() {
  return (
    <PhraseClosing
      phrases={[
        { kicker: 'Nuestro talento oculto', title: 'hacer que las cosas pasen.', bg: '#ff9ad5' },
        {
          kicker: 'Nuestro mayor plot twist',
          title: 'terminar el año creando nuestro propio universo de entretenimiento.',
          bg: '#fff2da',
          size: 4.5,
        },
        { kicker: 'Nuestro mejor algoritmo', title: 'trabajar en equipo.', bg: '#c8ff2e' },
      ]}
      photos={[
        ['/wrapped2026/cierre-2a.webp', 'Cierre 2A'],
        ['/wrapped2026/cierre-2b.webp', 'Cierre 2B'],
        ['/wrapped2026/cierre-2c.webp', 'Cierre 2C'],
      ]}
    />
  )
}

function Slide17() {
  return (
    <>
      <div className={cx('a k')} style={sv({ fontWeight: 700, textAlign: 'center', '--i': 0 })}>
        Marketing · cierre 2026
      </div>
      <div
        className={cx('burst a')}
        style={sv({ '--i': 1, background: '#c8ff2e', fontSize: u(4) })}
      >
        <svg
          viewBox="0 0 24 24"
          style={{ width: u(22) }}
          fill="none"
          stroke="#15121f"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 12.5l5 5L20 6" />
        </svg>
      </div>
      <div className={cx('a h')} style={sv({ fontSize: u(15), textAlign: 'center', '--i': 2 })}>
        ¡Gracias por un gran 2026!
      </div>
      <p className={cx('a k')} style={sv({ textAlign: 'center', '--i': 3 })}>
        Seguimos sumando placas y construyendo lo que viene en Marketing.
      </p>
    </>
  )
}

/** Slide contents in Lean's order. Colors/durations live in `SLIDE_META`. */
export const SLIDES: ReactNode[] = [
  <Slide0 key={0} />,
  <Slide1 key={1} />,
  <Slide2 key={2} />,
  <Slide3 key={3} />,
  <Slide4 key={4} />,
  <Slide5 key={5} />,
  <Slide6 key={6} />,
  <Slide7 key={7} />,
  <Slide8 key={8} />,
  <Slide9 key={9} />,
  <Slide10 key={10} />,
  <Slide11 key={11} />,
  <Slide12 key={12} />,
  <Slide13 key={13} />,
  <Slide14 key={14} />,
  <Slide15 key={15} />,
  <Slide16 key={16} />,
  <Slide17 key={17} />,
]
