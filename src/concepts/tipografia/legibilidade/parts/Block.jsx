import styles from './block.module.css'

/*
 * Uma seção da página. Em cima, um fio de régua com o número; depois o
 * título e uma frase curta, escrita nas medidas do laboratório.
 */
export default function Block({ id, index, title, lede, children, wide = false }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <div className={styles.head}>
        <span className={styles.number} aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        <h2 id={`${id}-titulo`} className={styles.title}>
          {title}
        </h2>
        {lede && <p className={`${styles.lede} ${wide ? '' : styles.read}`}>{lede}</p>}
      </div>
      {children}
    </section>
  )
}
