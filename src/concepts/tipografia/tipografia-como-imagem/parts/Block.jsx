import Picture from './Picture.jsx'
import styles from './block.module.css'

/* Uma seção: o título é a imagem. O texto dele continua aqui para leitores de
   tela. */
export default function Block({ id, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <h2 id={`${id}-titulo`}>
        <span className="sr-only">{title}</span>
        <Picture text={title} max={150} bleed />
      </h2>
      {lede && <p className={styles.lede}>{lede}</p>}
      {children}
    </section>
  )
}
