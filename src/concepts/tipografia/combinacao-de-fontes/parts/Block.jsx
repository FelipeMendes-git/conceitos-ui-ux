import styles from './block.module.css'

/*
 * Uma seção da página. Ao lado do título, duas etiquetas anotam em que letra
 * o título e o texto do bloco estão escritos: a página mostra o próprio par
 * em todo lugar. As etiquetas ficam escondidas de leitores de tela, que já
 * ouvem o par na abertura.
 */
export default function Block({ id, index, title, lede, pair, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <div className={styles.head}>
        <span className={styles.number} aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        <div className={styles.words}>
          <h2 id={`${id}-titulo`} className={styles.title}>
            {title}
          </h2>
          {lede && <p className={styles.lede}>{lede}</p>}
        </div>
        <p className={styles.tags} aria-hidden="true">
          <span className={styles.tag}>
            <span className={styles.tagRole}>Título</span>
            {pair.title.name}
          </span>
          <span className={styles.tag}>
            <span className={styles.tagRole}>Texto</span>
            {pair.body.name}
          </span>
        </p>
      </div>
      {children}
    </section>
  )
}
