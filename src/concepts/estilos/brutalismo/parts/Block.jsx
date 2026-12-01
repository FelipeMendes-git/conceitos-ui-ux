import styles from './block.module.css'

// A cor da placa de cada título gira bloco a bloco: duas seções vizinhas
// nunca têm a mesma. No modo bruto, as cores viram papel e sobra a grade.
const SLABS = ['c1', 'c2', 'c3', 'c4']

/*
 * Um bloco da página: o número, o título numa placa e a frase de abertura.
 *
 * No neo, o número é uma caixinha com sombra e o título uma placa de cor com
 * contorno e sombra dura. No bruto, o mesmo desenho vira texto: número em
 * letra de máquina entre colchetes, título enorme em Times e uma linha fina
 * em cima do bloco.
 */
export default function Block({ id, index, title, lede, children, className = '' }) {
  const slab = SLABS[index % SLABS.length]
  return (
    <section
      id={id}
      className={`${styles.block} ${className}`}
      aria-labelledby={`${id}-titulo`}
      style={{ '--slab': `var(--br-${slab})` }}
    >
      <div className={styles.head}>
        <span className={styles.number} aria-hidden="true">
          <span className={styles.bracket}>[</span>
          {String(index + 1).padStart(2, '0')}
          <span className={styles.bracket}>]</span>
        </span>
        <h2 id={`${id}-titulo`} className={styles.title}>
          {title}
        </h2>
      </div>
      {lede && <p className={styles.lede}>{lede}</p>}
      {children}
    </section>
  )
}
