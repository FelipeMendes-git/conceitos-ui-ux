import clay from './clay.module.css'
import styles from './block.module.css'

/*
 * Uma seção da página: o número numa bolinha de massinha, o título e uma
 * frase curta. O conteúdo vem logo abaixo, em peças.
 */
export default function Block({ id, index, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <div className={styles.head}>
        <span className={`${clay.clay} ${clay.t1} ${styles.number}`} aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        <div>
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
