import styles from './block.module.css'

/*
 * Uma seção da página: o número, o título e uma frase curta, num painel liso
 * por cima da cena 3D, para o texto nunca disputar com elas.
 */
export default function Block({ id, index, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`} data-station>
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
    </section>
  )
}
