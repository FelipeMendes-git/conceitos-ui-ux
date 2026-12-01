import styles from './sheet.module.css'

/*
 * Uma seção da página: uma ficha de fichário pousada na mesa. O título fica
 * na aba de cima; cada ficha tem a aba um pouco mais à direita que a
 * anterior, como num fichário de verdade. Abaixo da frase de abertura, a
 * linha vermelha das fichas pautadas.
 */
export default function Sheet({ id, index, title, lede, children }) {
  return (
    <section id={id} className={`${styles.sheet} ${index === 0 ? styles.first : ''}`} style={{ '--i': index }} aria-labelledby={`${id}-titulo`}>
      <div className={styles.tab}>
        <h2 id={`${id}-titulo`} className={styles.title}>
          {title}
        </h2>
      </div>
      <div className={styles.card}>
        {lede && <p className={styles.lede}>{lede}</p>}
        {children}
      </div>
    </section>
  )
}
