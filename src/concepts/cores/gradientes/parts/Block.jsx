import styles from './block.module.css'

/*
 * Uma seção da página: um painel escuro com contorno em degradê, com número
 * (também em degradê), título e uma frase curta.
 */
export default function Block({ id, index, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <div className={styles.panel}>
        <div className={styles.head}>
          <span className={`g-text ${styles.number}`} aria-hidden="true">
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
      </div>
    </section>
  )
}
