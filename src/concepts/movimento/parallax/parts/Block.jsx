import styles from './block.module.css'

/*
 * Um bloco da página, em três camadas: o número grande no fundo (anda um
 * terço da rolagem e é quase da cor do papel), o título no meio (atrasa só um
 * pouco) e o texto na frente, sempre junto com a rolagem. Os dois de trás
 * têm limite de deslocamento: nem na dose exagerada o título encosta no
 * texto do bloco vizinho.
 */
export default function Block({ id, index, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`} data-depth-anchor="center">
      <span className={styles.number} aria-hidden="true" data-depth="0.35" data-depth-name="Fundo" data-depth-max="0.7h">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className={styles.head} data-depth="0.85" data-depth-name="Meio" data-depth-max="40">
        <h2 id={`${id}-titulo`} className={styles.title}>
          {title}
        </h2>
      </div>
      {lede && <p className={styles.lede}>{lede}</p>}
      <div className={styles.body} data-depth="1" data-depth-name="Frente">
        {children}
      </div>
    </section>
  )
}
