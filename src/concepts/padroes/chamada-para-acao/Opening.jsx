import Cta, { AltLink } from './Cta.jsx'
import { NOTES } from './data.js'
import styles from './opening.module.css'

/*
 * A abertura é uma primeira tela de página de conversão: título, uma frase e
 * a chamada. Em volta da chamada, quatro anotações com linha-guia dizem de
 * que ela é feita. Em "Só no fim", a chamada some daqui e as anotações
 * apontam para o vazio.
 */
function Badge({ n, at }) {
  return (
    <span className={styles.badge} data-at={at} aria-hidden="true">
      {n}
    </span>
  )
}

export default function Opening({ lab, next }) {
  return (
    <section className={styles.opening} aria-label="Abertura">
      <p className={styles.eyebrow} aria-hidden="true">
        Padrões de interface
      </p>
      {/* O título de verdade (h1) é o da moldura comum, escondido da vista. */}
      <p className={styles.title} aria-hidden="true">
        Chamada para ação
      </p>
      <p className={styles.lede}>
        O botão que diz ao visitante qual é o próximo passo. Toda página quer uma coisa, e a
        chamada é onde ela pede. Esta aqui quer que você siga para a próxima tela do guia.
      </p>

      <div className={styles.stage}>
        <div className={styles.actions} data-hero-actions>
          {/* A moldura tracejada marca o espaço vazio em volta da chamada.
              Os números ligam cada parte à anotação de mesmo número. */}
          <span className={styles.air}>
            <Cta lab={lab} next={next} size="l" />
            <Badge n={1} at="verbo" />
            <Badge n={2} at="cor" />
            <Badge n={3} at="ar" />
          </span>
          <span className={styles.altWrap}>
            <AltLink />
            <Badge n={4} at="alternativa" />
          </span>
        </div>
        <p className={styles.dest}>
          <span>Próxima tela</span> {next.title}
        </p>

        <ol className={styles.notes}>
          {NOTES.map((n, i) => (
            <li key={n.id} className={styles.note} data-note={n.id}>
              <span className={styles.noteNum} aria-hidden="true">
                {i + 1}
              </span>
              <span>
                <strong>{n.term}</strong> {n.text}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
