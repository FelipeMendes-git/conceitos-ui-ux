import styles from './block.module.css'

/*
 * Uma seção da página. O título leva as réguas da letra atrás dele: cada
 * título da página é também uma amostra da anatomia.
 */
export default function Block({ id, index, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <div className={styles.head}>
        <p className={styles.index} aria-hidden="true">
          {String(index).padStart(2, '0')}
        </p>
        <h2 id={`${id}-titulo`} className={`${styles.title} al-ruled`}>
          {title}
        </h2>
        {lede && <p className={styles.lede}>{lede}</p>}
      </div>
      {children}
    </section>
  )
}
