import { HEADS } from '../data.js'
import Arrow from './Arrow.jsx'
import styles from './block.module.css'

/* Uma seção: o título é uma placa, escrita na redação da vez. */
export default function Block({ id, head, lab, children }) {
  const [title, lede] = HEADS[head][lab.voice]

  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <h2 id={`${id}-titulo`} className={styles.title}>
        <Arrow className={styles.arrow} />
        {title}
      </h2>
      {lede && <p className={styles.lede}>{lede}</p>}
      {children}
    </section>
  )
}
