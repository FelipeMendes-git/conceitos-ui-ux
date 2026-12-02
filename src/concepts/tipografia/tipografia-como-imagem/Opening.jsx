import { PLAIN, WAYS } from './data.js'
import Picture from './parts/Picture.jsx'
import styles from './opening.module.css'

/* A abertura é o laboratório: o nome da tela é a imagem, e os botões trocam o
   jeito de todas as palavras grandes da página, com as cores e o menu. */
export default function Opening({ lab }) {
  return (
    <div className={styles.opening}>
      <p className={styles.theme}>Tipografia</p>
      <Picture text="Tipografia" bleed />
      <Picture text="como imagem" bleed />

      <div className={styles.under}>
        <p className={styles.lede}>
          Esta página não tem foto nem ilustração. A imagem é a letra: ela mostra e diz ao mesmo tempo.
        </p>

        <fieldset className={styles.lab}>
          <legend className={styles.legend}>Mude o jeito da página inteira</legend>
          <div className={styles.options}>
            {[...WAYS, PLAIN].map((w) => (
              <label key={w.id} className={styles.option}>
                <input
                  type="radio"
                  name="ti-jeito"
                  className="sr-only"
                  checked={lab.way === w.id}
                  onChange={() => lab.setWay(w.id)}
                />
                <span className={styles.face}>{w.name}</span>
              </label>
            ))}
          </div>
          <p className={styles.now}>{lab.current.does}</p>
        </fieldset>
      </div>
    </div>
  )
}
