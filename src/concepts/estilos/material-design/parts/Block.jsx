import { SECTION_SHAPES, shapeFor } from '../shapes.js'
import styles from './block.module.css'

/*
 * Uma seção da página: o número dentro de uma forma (em 2025, uma forma
 * diferente por seção, da biblioteca do Material Expressivo), o título e uma
 * frase curta. O conteúdo vem logo abaixo.
 */
export default function Block({ id, index, era, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <div className={styles.head}>
        <span
          className={styles.number}
          style={{ clipPath: shapeFor(era, SECTION_SHAPES[(index - 1) % SECTION_SHAPES.length]) }}
          aria-hidden="true"
        >
          {index}
        </span>
        <div className={styles.headText}>
          <h2 id={`${id}-titulo`} className={styles.title}>
            {title}
          </h2>
          {lede && <p className={styles.lede}>{lede}</p>}
        </div>
      </div>
      {children}
    </section>
  )
}
