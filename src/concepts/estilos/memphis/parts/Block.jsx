import Confetti from './Confetti.jsx'
import styles from './block.module.css'

// A placa de cada título gira a cor e o padrão de trás, bloco a bloco: duas
// seções vizinhas nunca têm a mesma combinação.
const SLABS = ['c2', 'c4', 'c5', 'c1', 'c3']
const PATTERNS = ['rabisco', 'pontos', 'bacteria', 'grade', 'listras']

/*
 * Um bloco da página: o número num círculo, o título numa placa de cor fora
 * do prumo com um padrão deslocado por trás, a frase de abertura e o
 * conteúdo. As formas soltas do bloco ficam atrás de tudo, nas bordas.
 */
export default function Block({ id, index, title, lede, round, children, className = '' }) {
  const slab = SLABS[index % SLABS.length]
  const pattern = PATTERNS[(index + 2) % PATTERNS.length]
  return (
    <section
      id={id}
      className={`${styles.block} ${className}`}
      aria-labelledby={`${id}-titulo`}
      style={{
        '--slab': `var(--mp-${slab})`,
        '--on-slab': `var(--mp-on-${slab})`,
        '--slab-pattern': `var(--mp-pat-${pattern})`,
        '--slab-turn': index % 2 ? '1.2deg' : '-1.6deg',
      }}
    >
      <Confetti round={round} seed={index + 1} />
      <div className={styles.head}>
        <span className={styles.number} aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <h2 id={`${id}-titulo`} className={styles.title}>
          <span className={styles.back} aria-hidden="true" />
          <span className={styles.slab}>{title}</span>
        </h2>
      </div>
      {lede && <p className={styles.lede}>{lede}</p>}
      {children}
    </section>
  )
}
