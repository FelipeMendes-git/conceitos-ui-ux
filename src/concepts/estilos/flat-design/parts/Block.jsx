import styles from './block.module.css'

/*
 * Uma seção da página: uma faixa de ponta a ponta (lisa, clara ou escura),
 * com o número num quadrado de cor, o título e uma frase curta. O conteúdo
 * vem logo abaixo, em blocos.
 */
export default function Block({ id, index, title, lede, band = 'ground', children }) {
  return (
    <section id={id} className={styles.band} data-band={band} aria-labelledby={`${id}-titulo`}>
      <div className={styles.block}>
        <div className={styles.head}>
          <span className={styles.number} aria-hidden="true">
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
