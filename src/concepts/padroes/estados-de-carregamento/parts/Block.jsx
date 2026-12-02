import styles from './block.module.css'

/*
 * Uma seção da página: número, título, uma frase curta e um fio que se
 * desenha de novo toda vez que a página termina de carregar. Enquanto a
 * página espera, a seção esmaece (ld-part) e o número vira o ícone que gira
 * (ld-num), quando esse é o indicador.
 */
export default function Block({ id, index, title, lede, busy, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`} aria-busy={busy || undefined}>
      <div className={`ld-part ${styles.head}`}>
        <span className={`ld-num ${styles.number}`} aria-hidden="true">
          <span>{String(index).padStart(2, '0')}</span>
        </span>
        <div className={styles.headText}>
          <h2 id={`${id}-titulo`} className={styles.title}>
            {title}
          </h2>
          {lede && <p className={styles.lede}>{lede}</p>}
        </div>
      </div>
      <div className={styles.rule} aria-hidden="true" />
      <div className="ld-part">{children}</div>
    </section>
  )
}
