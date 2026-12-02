import styles from './block.module.css'

/*
 * Uma seção da página: uma faixa de ponta a ponta pintada com uma das cores
 * da receita (tone), na ordem: a primeira seção pega a cor 2, a segunda a
 * cor 3, e assim por diante. Numa receita de duas cores, as faixas alternam;
 * na de quatro, aparecem as quatro.
 */
export default function Block({ id, index, tone, title, lede, children }) {
  return (
    <section
      id={id}
      className={styles.band}
      style={{ '--band': `var(--hm-t${tone})`, '--mark': `var(--hm-c${tone})`, '--mark-on': `var(--hm-on${tone})` }}
      aria-labelledby={`${id}-titulo`}
    >
      <div className={styles.column}>
        <header className={styles.head}>
          <span className={styles.number} aria-hidden="true">
            {String(index).padStart(2, '0')}
          </span>
          <h2 id={`${id}-titulo`} className={styles.title}>
            {title}
          </h2>
          {lede && <p className={styles.lede}>{lede}</p>}
        </header>
        {children}
      </div>
    </section>
  )
}
