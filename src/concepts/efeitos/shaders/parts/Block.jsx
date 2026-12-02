import ui from './ui.module.css'
import styles from './block.module.css'

/*
 * Uma seção da página: o título e uma frase curta numa folha de papel, com
 * um visor ao lado por onde a textura viva aparece.
 */
export default function Block({ id, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <div className={styles.head}>
        <div className={`${ui.sheet} ${styles.label}`}>
          <h2 id={`${id}-titulo`} className={styles.title}>
            {title}
          </h2>
          {lede && <p className={styles.lede}>{lede}</p>}
        </div>
        <div className={`${ui.visor} ${styles.visor}`} aria-hidden="true" />
      </div>
      {children}
    </section>
  )
}
