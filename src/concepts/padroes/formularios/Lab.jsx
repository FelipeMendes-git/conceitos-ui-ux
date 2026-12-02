import { DECISIONS } from './data.js'
import styles from './lab.module.css'

/*
 * O laboratório, ao lado do formulário. Ele também é um formulário: cada
 * decisão é um grupo de escolha única com legenda. Cada escolha muda o
 * formulário "Ajuste esta página" e, em duas delas, a página inteira.
 */
export default function Lab({ lab, labRef }) {
  return (
    <aside ref={labRef} className={styles.lab} aria-labelledby="fm-lab-titulo">
      <h2 id="fm-lab-titulo" className={styles.title}>
        Mude o formulário
      </h2>
      <p className={styles.lede}>Quatro decisões fazem um formulário. Troque cada uma e tente enviar.</p>

      {DECISIONS.map((d, i) => (
        <fieldset key={d.id} className={styles.group}>
          <legend className={styles.legend}>
            <span aria-hidden="true">{String.fromCharCode(65 + i)}</span>
            {d.title}
          </legend>
          <div className={styles.options}>
            {d.options.map((o) => (
              <label key={o.id} className={styles.option}>
                <input
                  type="radio"
                  name={`fm-lab-${d.id}`}
                  checked={lab[d.id] === o.id}
                  onChange={() => lab.set(d.id, o.id)}
                />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
          <p className={styles.text}>{d.text}</p>
        </fieldset>
      ))}

      {!lab.pristine && (
        <button type="button" className={styles.reset} onClick={lab.reset}>
          Voltar ao normal
        </button>
      )}
    </aside>
  )
}
