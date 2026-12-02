import styles from './opening.module.css'

/*
 * Abertura: uma paisagem de faixas em cinco profundidades e o título em
 * quatro cópias empilhadas. Parada, a pilha parece uma letra com volume; ao
 * rolar, as cópias de trás ficam para trás e a pilha se abre como uma escada.
 * A última faixa é do mesmo papel da página e corre mais que a rolagem: é
 * ela que cobre a paisagem e leva para o resto da tela.
 *
 * Os desenhos são enfeite (aria-hidden): o título que se lê é o da moldura
 * comum, escondido para leitores de tela, e a frase de abertura.
 */

// As faixas, de trás para a frente. Cada uma é um recorte de mesas e degraus.
const BANDS = [
  { id: 'b1', depth: 0.12, name: 'Fundo', fill: 'var(--px-l1)', points: '0,140 180,140 230,96 420,96 470,150 760,150 820,70 1010,70 1060,124 1330,124 1390,86 1600,86 1600,400 0,400' },
  { id: 'b2', depth: 0.3, name: 'Fundo', fill: 'var(--px-l2)', points: '0,170 120,170 170,120 380,120 440,190 640,190 690,140 900,140 960,200 1180,200 1240,130 1480,130 1530,176 1600,176 1600,400 0,400' },
  { id: 'b3', depth: 0.55, name: 'Meio', fill: 'var(--px-l3)', points: '0,210 260,210 320,150 540,150 600,226 860,226 930,168 1120,168 1170,236 1410,236 1460,196 1600,196 1600,400 0,400' },
  { id: 'b4', depth: 0.8, name: 'Meio', fill: 'var(--px-l4)', points: '0,250 90,250 150,206 380,206 430,262 700,262 760,232 1010,232 1080,276 1300,276 1350,240 1600,240 1600,400 0,400' },
]

const FRONT = '0,120 220,120 270,70 520,70 580,130 900,130 950,90 1200,90 1260,140 1600,140 1600,900 0,900'

// As cópias do título, de trás para a frente. --n é quantos degraus atrás.
// Cada cópia pode atrasar no máximo uma fração da altura da letra, para a
// escada nunca descer sobre o texto de baixo.
const COPIES = [
  { depth: 0.3, name: 'Fundo', n: 3, color: 'var(--px-l2)' },
  { depth: 0.55, name: 'Meio', n: 2, color: 'var(--px-l3)' },
  { depth: 0.78, name: 'Meio', n: 1, color: 'var(--px-l4)' },
]

export default function Opening() {
  return (
    <header className={styles.opening} data-depth-anchor="top">
      <div className={styles.land} aria-hidden="true">
        {BANDS.map((b) => (
          <div
            key={b.id}
            className={`${styles.band} ${styles[b.id]}`}
            data-depth={b.depth}
            data-depth-name={b.name}
            style={{ '--px-tag': b.fill }}
          >
            <svg viewBox="0 0 1600 400" preserveAspectRatio="none">
              <polygon points={b.points} fill={b.fill} />
            </svg>
          </div>
        ))}
        <div
          className={`${styles.band} ${styles.front}`}
          data-depth="1.25"
          data-depth-name="Primeiro plano"
          style={{ '--px-tag': 'var(--px-l5)' }}
        >
          <svg viewBox="0 0 1600 900" preserveAspectRatio="none">
            <polygon points={FRONT} fill="var(--px-mist)" />
          </svg>
        </div>
      </div>

      <div className={styles.inner}>
        <p className={styles.kicker}>Movimento</p>

        <p className={styles.title} aria-hidden="true">
          {COPIES.map((c) => (
            <span
              key={c.n}
              className={styles.copy}
              data-depth={c.depth}
              data-depth-name={c.name}
              data-depth-max={`${c.n * 0.12}h`}
              style={{ '--n': c.n, color: c.color, '--px-tag': c.color }}
            >
              Parallax
            </span>
          ))}
          <span className={styles.face} data-depth="1" data-depth-name="Frente" style={{ '--px-tag': 'var(--px-l5)' }}>
            Parallax
          </span>
        </p>

        <p className={styles.lede}>
          Parallax é pôr as partes de uma página em velocidades diferentes quando ela rola. O que anda devagar parece
          longe; o que corre parece perto. Esta página inteira é feita de camadas assim.
        </p>
        <p className={styles.hint}>
          Role devagar e olhe a paisagem. No canto da tela, você muda a profundidade da página inteira e pode ver
          cada camada com o nome e a velocidade.
        </p>
      </div>
    </header>
  )
}
