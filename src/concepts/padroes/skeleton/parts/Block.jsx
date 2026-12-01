import styles from './block.module.css'

/*
 * Uma seção da página: número, título e uma frase curta. Ela é uma "parte"
 * que carrega: enquanto espera (state="wait"), o texto vira esqueleto.
 *
 * Classes que o theme.css desenha como esqueleto:
 *   sk-t    texto: vira uma barra por linha
 *   sk-f    moldura: só vira esqueleto com "Moldura pronta" desligada
 *   sk-dot  forma: um bloco cheio (avatar, número, marca)
 *   sk-box  caixa: some inteira num bloco só com "Forma fiel" desligada
 */
export default function Block({ id, index, title, lede, state, children }) {
  return (
    <section
      id={id}
      className={styles.block}
      aria-labelledby={`${id}-titulo`}
      aria-busy={state === 'wait'}
      data-sk={state}
    >
      <div className={styles.head}>
        <span className={`sk-f ${styles.number}`} aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        <div>
          <h2 id={`${id}-titulo`} className={styles.title}>
            <span className="sk-f">{title}</span>
          </h2>
          {lede && (
            <p className={`sk-box ${styles.lede}`}>
              <span className="sk-t">{lede}</span>
            </p>
          )}
        </div>
      </div>
      {children}
    </section>
  )
}
