import { JOBS } from './data.js'
import styles from './opening.module.css'

const LINES = ['Princípios', 'de animação']

/*
 * A abertura. O título cai letra a letra, encolhe ao bater e assenta, com o
 * rastro das posições anteriores em cor (como as folhas sobrepostas de um
 * animador). Embaixo, as quatro perguntas e a cor de cada uma: são essas
 * cores que o aviso do pé da janela usa para dizer o que cada movimento fez.
 */
export default function Opening() {
  let count = 0

  return (
    <div className={styles.opening}>
      <p className={styles.eyebrow}>Movimento</p>

      <p className={styles.title} aria-hidden="true">
        {LINES.map((line) => (
          <span key={line} className={styles.line}>
            {[...line].map((ch, i) => {
              const n = count++
              return (
                <span key={i} className={styles.letter} style={{ '--i': n }} data-space={ch === ' ' || undefined}>
                  <span className={styles.ghost} data-tone="blue">
                    {ch}
                  </span>
                  <span className={styles.ghost} data-tone="orange">
                    {ch}
                  </span>
                  <span className={styles.glyph}>{ch}</span>
                </span>
              )
            })}
          </span>
        ))}
      </p>

      <div className={styles.grid}>
        <p className={styles.lede}>
          Numa interface, toda animação responde a uma pergunta de quem usa. A que não responde a nada é enfeite.
        </p>

        <ul className={styles.jobs} aria-label="As quatro perguntas">
          {JOBS.map((job, i) => (
            <li key={job.id} style={{ '--i': i, '--tone': `var(--pa-${['orange', 'blue', 'green', 'yellow'][i]})` }}>
              <span className={styles.jobName}>{job.name}</span>
              <span className={styles.jobQuestion}>{job.question}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className={styles.hint}>
        O controle no pé da janela muda como a página inteira se move, do menu ao rodapé. O aviso ao lado dele conta
        qual pergunta cada movimento respondeu.
      </p>
    </div>
  )
}
