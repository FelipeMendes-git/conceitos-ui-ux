import styles from './block.module.css'

/*
 * Uma seção da página: um fio de luz no alto, o número, o título e uma frase
 * curta. O conteúdo vem logo abaixo, direto sobre a noite.
 */
export default function Block({ id, index, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <div className={styles.head}>
        <span className={styles.number} aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        <h2 id={`${id}-titulo`} className={styles.title}>
          {title}
        </h2>
        {lede && <p className={styles.lede}>{lede}</p>}
      </div>
      {children}
    </section>
  )
}
