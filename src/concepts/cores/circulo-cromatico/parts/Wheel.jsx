import { isWarm, order, sliceColor, STEPS, wrap } from '../color.js'
import styles from './wheel.module.css'

/*
 * O círculo cromático, desenhado pelo navegador.
 *
 * 12 fatias (o matiz é o ângulo) e quatro anéis (a saturação é a distância do
 * centro: da cor pura, na borda, ao cinza, no meio). Nada aqui é imagem.
 *
 * "highlight" acende uma peça do círculo e apaga o resto:
 *   matiz        a fatia escolhida e o ponteiro
 *   ordens       primárias cheias, secundárias e terciárias mais fracas
 *   temperatura  o arco das quentes e o das frias
 *   saturacao    só a fatia escolhida, da borda ao centro
 *   opostas      a escolhida, a oposta e as duas vizinhas
 *
 * "spin" gira o círculo para a fatia escolhida ficar no alto (a abertura usa
 * isso: a seção 01 está sempre em cima). "labels" escreve um rótulo em cada
 * fatia, contado a partir da escolhida; "links" faz de cada fatia um link.
 */

// Raios dos anéis, de dentro para fora, e a saturação de cada um.
const RINGS = [
  { from: 24, to: 44, sat: 18 },
  { from: 44, to: 63, sat: 42 },
  { from: 63, to: 82, sat: 70 },
  { from: 82, to: 102, sat: 100 },
]
const CENTER = 24

function point(r, deg) {
  const a = ((deg - 90) * Math.PI) / 180
  return [r * Math.cos(a), r * Math.sin(a)]
}

function sector(r0, r1, a0, a1) {
  const [x0, y0] = point(r1, a0)
  const [x1, y1] = point(r1, a1)
  const [x2, y2] = point(r0, a1)
  const [x3, y3] = point(r0, a0)
  const f = (n) => n.toFixed(2)
  return `M${f(x0)} ${f(y0)} A${r1} ${r1} 0 0 1 ${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)} A${r0} ${r0} 0 0 0 ${f(x3)} ${f(y3)} Z`
}

function arc(r, a0, a1) {
  const [x0, y0] = point(r, a0)
  const [x1, y1] = point(r, a1)
  const large = a1 - a0 > 180 ? 1 : 0
  return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`
}

/** Quanto cada fatia aparece (1 = inteira, perto de 0 = apagada). */
function strength(highlight, step, base) {
  switch (highlight) {
    case 'ordens':
      return [1, 0.5, 0.16][order(step)]
    case 'saturacao':
      return step === base ? 1 : 0.12
    case 'opostas': {
      const d = wrap(step - base)
      return d === 0 || d === 6 ? 1 : d === 1 || d === 11 ? 0.75 : 0.12
    }
    default:
      return 1
  }
}

export default function Wheel({
  model,
  base = 0,
  highlight = 'nenhum',
  sat = null,
  spin = false,
  labels = null,
  links = null,
  onPick = null,
  className = '',
}) {
  const turn = spin ? -base * 30 : 0
  const half = 15
  const warm = (s) => isWarm(model, s)

  // Os arcos de quentes e frias: fatias vizinhas da mesma temperatura viram
  // um arco só.
  const tempArcs = []
  if (highlight === 'temperatura') {
    for (let s = 0; s < STEPS; s += 1) {
      if (warm(s) !== warm(wrap(s - 1))) {
        let end = s
        while (warm(wrap(end + 1)) === warm(s) && wrap(end + 1) !== s) end += 1
        tempArcs.push({ warm: warm(s), from: s * 30 - half + 2, to: end * 30 + half - 2 })
      }
    }
  }

  const slices = Array.from({ length: STEPS }, (_, step) => {
    const a = step * 30
    const shown = strength(highlight, step, base)
    const content = (
      <g className={styles.slice} style={{ opacity: shown }}>
        {RINGS.map((ring) => (
          <path
            key={ring.from}
            d={sector(ring.from, ring.to, a - half, a + half)}
            fill={sliceColor(model, step, ring.sat)}
            className={styles.cell}
          />
        ))}
      </g>
    )

    if (links) {
      return (
        <a key={step} href={links[wrap(step - base)]} tabIndex={-1} className={styles.link}>
          {content}
        </a>
      )
    }
    if (onPick) {
      return (
        <g key={step} className={styles.pick} onClick={() => onPick(step)}>
          {content}
        </g>
      )
    }
    return <g key={step}>{content}</g>
  })

  const [px, py] = point(100, base * 30)
  const [ox, oy] = point(100, (base + 6) * 30)
  const satR = sat === null ? 0 : CENTER / 2 + (Math.min(sat, 125) / 100) * (92 - CENTER / 2)
  const [sx, sy] = point(satR, base * 30)

  return (
    <svg viewBox="-112 -112 224 224" className={`${styles.wheel} ${className}`} aria-hidden="true">
      <g className={styles.turn} style={{ '--turn': `${turn}deg` }}>
        {slices}

        <circle r={CENTER} fill="hsl(0 0% 50%)" className={styles.cell} />

        {/* As fatias puras de cada ordem, unidas: o triângulo das primárias
            e o das secundárias. */}
        {highlight === 'ordens' && (
          <>
            <polygon
              points={[0, 4, 8].map((s) => point(92, s * 30).join(',')).join(' ')}
              className={styles.triangle}
            />
            <polygon
              points={[2, 6, 10].map((s) => point(92, s * 30).join(',')).join(' ')}
              className={`${styles.triangle} ${styles.dashed}`}
            />
          </>
        )}

        {highlight === 'temperatura' &&
          tempArcs.map((t) => (
            <path
              key={t.from}
              d={arc(108, t.from, t.to)}
              className={t.warm ? styles.warmArc : styles.coolArc}
            />
          ))}

        {highlight === 'opostas' && (
          <>
            <line x1={px * 0.9} y1={py * 0.9} x2={ox * 0.9} y2={oy * 0.9} className={styles.axis} />
            {[1, 11].map((d) => (
              <path
                key={d}
                d={sector(82, 102, (base + d) * 30 - half, (base + d) * 30 + half)}
                className={`${styles.ring} ${styles.dashedRing}`}
              />
            ))}
            <path d={sector(82, 102, (base + 6) * 30 - half, (base + 6) * 30 + half)} className={styles.ring} />
          </>
        )}

        {(highlight === 'matiz' || highlight === 'saturacao') && (
          <line x1="0" y1="0" x2={px * 1.06} y2={py * 1.06} className={styles.pointer} />
        )}

        {/* A fatia escolhida, sempre contornada. */}
        {highlight !== 'ordens' && highlight !== 'temperatura' && (
          <path d={sector(82, 102, base * 30 - half, base * 30 + half)} className={styles.ring} />
        )}

        {sat !== null && (
          <circle cx={sx} cy={sy} r="6.5" className={styles.satDot} style={{ transition: 'cx .3s, cy .3s' }} />
        )}

        {labels &&
          labels.map((label, i) => {
            const [lx, ly] = point(92, (base + i) * 30)
            return (
              <g key={i} transform={`translate(${lx.toFixed(2)} ${ly.toFixed(2)})`}>
                <g className={styles.label} style={{ '--turn': `${-turn}deg` }}>
                  <circle r="8.4" className={styles.labelDisc} />
                  <text dy="0.36em" className={styles.labelText}>
                    {label}
                  </text>
                </g>
              </g>
            )
          })}
      </g>
    </svg>
  )
}

