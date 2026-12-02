import styles from './block.module.css'

/*
 * Uma seção da página: o título, uma frase curta e o conteúdo, que fica
 * apoiado numa linha de chão. É nesse chão que os blocos caem e quicam.
 */
export default function Block({ id, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <div className={styles.head}>
        <h2 id={`${id}-titulo`} className={styles.title}>
          {title}
        </h2>
        {lede && <p className={styles.lede}>{lede}</p>}
      </div>
      <div className={styles.body}>{children}</div>
    </section>
  )
}
