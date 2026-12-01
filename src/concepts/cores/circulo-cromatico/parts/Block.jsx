import { wrap } from '../color.js'
import styles from './block.module.css'

/*
 * Um bloco da página: uma faixa de ponta a ponta no tom claro da sua fatia
 * do círculo, com o título numa placa da mesma cor e o número num disco
 * escuro dela. Os links e botões do bloco usam a cor oposta.
 *
 * "index" é a posição da seção na volta: 0 é a abertura, 1 a primeira seção
 * e assim por diante, uma fatia (30 graus) por seção.
 */
export default function Block({ id, index, title, lede, lab, children, className = '' }) {
  const step = wrap(lab.base + index)
  return (
    <section
      id={id}
      data-cc-index={index}
      className={`${styles.band} ${className}`}
      aria-labelledby={`${id}-titulo`}
      style={{ '--h': lab.hueOf(index), '--o': lab.hueOf(index + 6) }}
    >
      <div className={styles.block}>
        <div className={styles.head}>
          <span className={styles.number} aria-hidden="true">
            {String(index).padStart(2, '0')}
          </span>
          <h2 id={`${id}-titulo`} className={styles.title}>
            {title}
          </h2>
          <span className={styles.slice}>
            <span className={styles.sliceDot} aria-hidden="true" />
            {lab.names[step]} · {index * 30}° depois da abertura
          </span>
        </div>
        {lede && <p className={styles.lede}>{lede}</p>}
        {children}
      </div>
    </section>
  )
}
