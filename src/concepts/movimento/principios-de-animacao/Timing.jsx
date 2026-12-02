import { useState } from 'react'
import { DURATIONS } from './data.js'
import Block from './parts/Block.jsx'
import styles from './timing.module.css'

/*
 * "Quanto dura": cada linha é uma régua, e a faixa dela se enche no tempo
 * exato que a linha diz, em ritmo constante, para que só a duração conte.
 * Com a página parada, a faixa se enche de uma vez.
 */
export default function Timing({ index }) {
  // Quantas vezes cada régua já correu: mudar o número reinicia a faixa.
  const [runs, setRuns] = useState({})

  function play(ms) {
    setRuns((r) => ({ ...r, [ms]: (r[ms] ?? 0) + 1 }))
  }

  return (
    <Block
      id="quanto-dura"
      index={index}
      title="Quanto dura"
      lede="A Nielsen Norman Group recomenda de 100 a 500 milissegundos para quase tudo. Quanto mais vezes a pessoa vê, mais curto."
    >
      <ul className={styles.rows}>
        {DURATIONS.map((d) => (
          <li key={d.ms} className={styles.row} data-slow={d.slow || undefined}>
            <button type="button" className={styles.play} onClick={() => play(d.ms)}>
              <span className={styles.ms}>{d.ms.toLocaleString('pt-BR')} ms</span>
              <span className="sr-only">: ver a duração</span>
            </button>
            <div className={styles.what}>
              <span className={styles.label}>{d.label}</span>
              <span className={styles.note}>{d.note}</span>
            </div>
            <span className={styles.track} aria-hidden="true">
              <span
                key={runs[d.ms] ?? 0}
                className={styles.fill}
                data-run={runs[d.ms] ? true : undefined}
                style={{ '--ms': `${d.ms}ms`, '--w': d.ms / 1200 }}
              />
            </span>
          </li>
        ))}
      </ul>
    </Block>
  )
}
