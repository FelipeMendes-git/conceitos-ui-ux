import styles from './opening.module.css'

/*
 * A ilustração do alto: um morro com uma vila, de dia ou de noite.
 *
 * Ela é a "imagem com par" da página. Cada cor do desenho vem de uma
 * variável da pele (theme.css), então no modo escuro não é a imagem de dia
 * escurecida, e sim outra: céu de noite, lua no lugar do sol, estrelas,
 * janelas acesas. No modo invertido, vira negativo.
 */

// Estrelas em posições fixas (sorteadas uma vez e anotadas).
const STARS = [
  [60, 40, 1.6], [140, 92, 1], [210, 28, 1.3], [300, 70, 0.9], [360, 22, 1.7], [430, 110, 1], [500, 48, 1.2],
  [560, 18, 0.8], [620, 86, 1.4], [700, 36, 1], [760, 120, 0.9], [1010, 40, 1.5], [1080, 96, 1], [1140, 30, 1.2],
  [1170, 140, 0.8], [250, 150, 0.8], [660, 160, 1], [90, 170, 1.1], [1040, 170, 0.9], [480, 170, 0.7],
]

// A vila: x, largura, altura de cada casa (o pé fica na linha do morro).
const HOUSES = [
  [520, 46, 40], [574, 38, 54], [620, 58, 36], [686, 42, 48], [736, 50, 42], [794, 36, 58], [838, 54, 38],
]
const GROUND = 300

// Árvores: x, pé, raio da copa.
const TREES = [
  [120, 292, 16], [168, 296, 11], [330, 296, 14], [452, 292, 12], [912, 290, 15], [968, 286, 10], [1090, 270, 17],
]

export default function Scene() {
  return (
    <svg className={styles.art} viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ce-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--sky-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--sky-bottom)' }} />
        </linearGradient>
        <radialGradient id="ce-glow">
          <stop offset="0" style={{ stopColor: 'var(--orb-glow)' }} />
          <stop offset="1" style={{ stopColor: 'var(--orb-glow)', stopOpacity: 0 }} />
        </radialGradient>
        <linearGradient id="ce-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--hill-near)' }} />
          <stop offset="1" style={{ stopColor: 'var(--hill-near)', stopOpacity: 0.85 }} />
        </linearGradient>
      </defs>

      <rect width="1200" height="420" fill="url(#ce-sky)" />

      <g style={{ opacity: 'var(--stars)' }} fill="#fffbe8">
        {STARS.map(([x, y, r]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
        ))}
      </g>

      <circle cx="930" cy="118" r="150" fill="url(#ce-glow)" />
      <circle cx="930" cy="118" r="48" style={{ fill: 'var(--orb)' }} />
      <g style={{ fill: 'var(--crater)' }}>
        <circle cx="914" cy="104" r="9" />
        <circle cx="944" cy="132" r="6" />
        <circle cx="940" cy="98" r="4" />
      </g>

      <path
        d="M0 250 C 140 200 260 214 380 236 S 640 196 780 220 S 1060 188 1200 214 V420 H0Z"
        style={{ fill: 'var(--hill-far)' }}
      />
      <path
        d="M0 318 C 160 270 330 286 470 300 S 760 292 900 300 S 1100 262 1200 280 V420 H0Z"
        style={{ fill: 'var(--hill-mid)' }}
      />

      {HOUSES.map(([x, w, h]) => {
        const top = GROUND - h
        return (
          <g key={x}>
            <rect x={x} y={top} width={w} height={h} style={{ fill: 'var(--house)' }} />
            <polygon points={`${x - 4},${top} ${x + w / 2},${top - 18} ${x + w + 4},${top}`} style={{ fill: 'var(--roof)' }} />
            <rect x={x + w * 0.2} y={top + h * 0.3} width={w * 0.22} height={h * 0.26} style={{ fill: 'var(--window)' }} />
            <rect x={x + w * 0.58} y={top + h * 0.3} width={w * 0.22} height={h * 0.26} style={{ fill: 'var(--window)' }} />
          </g>
        )
      })}

      {TREES.map(([x, y, r]) => (
        <g key={x} style={{ fill: 'var(--tree)' }}>
          <rect x={x - 2} y={y} width="4" height={r * 1.3} />
          <circle cx={x} cy={y - r * 0.35} r={r} />
          <circle cx={x - r * 0.55} cy={y + r * 0.1} r={r * 0.7} />
          <circle cx={x + r * 0.55} cy={y + r * 0.15} r={r * 0.65} />
        </g>
      ))}

      <path d="M0 360 C 220 322 420 344 620 352 S 980 330 1200 346 V420 H0Z" fill="url(#ce-near)" />
    </svg>
  )
}
