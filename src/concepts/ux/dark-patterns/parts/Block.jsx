import styles from './block.module.css'

export default function Block({ id, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <h2 id={`${id}-titulo`} className={styles.title}>
        {title}
      </h2>
      {lede && <p className={styles.lede}>{lede}</p>}
      <div className={styles.body}>{children}</div>
    </section>
  )
}
