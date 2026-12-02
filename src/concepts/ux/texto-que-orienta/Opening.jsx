import { OPENING, VOICES } from './data.js'
import Arrow from './parts/Arrow.jsx'
import styles from './opening.module.css'

/* A placa grande da entrada e, logo abaixo, as três redações da página. */
export default function Opening({ lab }) {
  return (
    <div className={styles.opening}>
      <div className={styles.sign}>
        <p className={styles.theme}>Experiência do usuário</p>
        <p className={styles.title} aria-hidden="true">
          Texto
          <br />
          que orienta
        </p>
        <Arrow className={styles.arrow} />
        <p className={styles.lede}>{OPENING[lab.voice]}</p>
      </div>

      <fieldset className={styles.lab}>
        <legend className={styles.legend}>Reescreva esta página</legend>
        <div className={styles.options}>
          {VOICES.map((v) => (
            <label key={v.id} className={styles.option}>
              <input
                type="radio"
                name="to-voz"
                className="sr-only"
                checked={lab.voice === v.id}
                onChange={() => lab.setVoice(v.id)}
              />
              <span className={styles.face}>{v.name}</span>
            </label>
          ))}
        </div>
        <p className={styles.note}>{lab.current.note}</p>
      </fieldset>
    </div>
  )
}
