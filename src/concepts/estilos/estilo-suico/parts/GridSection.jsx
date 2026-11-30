import frame from '../styles.module.css'
import styles from './gridSection.module.css'

/*
 * Uma seção da página, montada na grade.
 *
 * Um fio preto em cima; à esquerda, numa coluna estreita, o número e o nome
 * da seção; à direita, o conteúdo, com vazio de propósito. É a assimetria do
 * estilo, repetida em todos os blocos.
 *
 * O conteúdo herda as colunas da página (subgrade): uma peça de dentro pode
 * ocupar, por exemplo, três colunas, e elas são as mesmas três da página.
 */
export default function GridSection({ id, number, title, className = '', children }) {
  const headingId = `${id}-titulo`

  return (
    <section id={id} className={`${styles.section} ${className}`} aria-labelledby={headingId}>
      <div className={`${frame.grid} ${styles.frame}`}>
        <header className={styles.head}>
          {/* O número repete o do sumário da abertura; quem usa leitor de
              tela já ouve a ordem pela lista de títulos. */}
          <span className={styles.number} aria-hidden="true">
            {number}
          </span>
          <h2 id={headingId} className={styles.title}>
            {title}
          </h2>
        </header>
        <div className={styles.body}>{children}</div>
      </div>
    </section>
  )
}
