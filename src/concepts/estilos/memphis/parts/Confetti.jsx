import { scatter } from '../memphis.js'
import Shape from './Shape.jsx'
import styles from './confetti.module.css'

// Zonas padrão de um bloco: ao lado do título, à direita, e as duas margens
// laterais. Longe do texto corrido.
const BLOCK_ZONES = [
  { x: [72, 96], y: [2, 10] },
  { x: [1.5, 3.5], y: [25, 85] },
  { x: [96.5, 98.5], y: [20, 90] },
  { x: [84, 98], y: [0, 6] },
]

/*
 * As formas soltas de um bloco, sorteadas a cada rodada. Ficam atrás do
 * conteúdo e somem quando a peça "Formas soltas" é desligada. Ao embaralhar,
 * cada forma desliza para o lugar novo (sem movimento para quem pediu menos).
 */
export default function Confetti({ round, seed, count = 4, zones = BLOCK_ZONES, sizes = [2.6, 4.8], className = '' }) {
  const items = scatter(round, seed, count, zones, sizes)
  return (
    <div className={`${styles.layer} ${className}`} aria-hidden="true">
      {items.map((item, i) => (
        <span
          // A chave é a posição na lista: a mesma forma se move entre rodadas.
          key={i}
          className={styles.slot}
          style={{
            '--x': `${item.x}%`,
            '--y': `${item.y}%`,
            '--size': item.size,
            '--turn': `${item.turn}deg`,
          }}
        >
          <Shape shape={item.shape} color={item.color} className={styles.shape} />
        </span>
      ))}
    </div>
  )
}
