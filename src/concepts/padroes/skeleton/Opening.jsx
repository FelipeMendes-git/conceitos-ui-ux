import { MOTIONS, PARTS, WAITS } from './data.js'
import styles from './opening.module.css'

/*
 * A abertura é o laboratório. À esquerda, o nome, que também carrega; à
 * direita, os controles que recarregam a página inteira, menu incluído. O
 * laboratório nunca vira esqueleto: ele é a moldura.
 */
export default function Opening({ lab }) {
  const status =
    lab.arrived >= PARTS
      ? 'Página carregada.'
      : lab.wait === 'parada'
        ? 'Parada no esqueleto. Escolha outra espera para o conteúdo chegar.'
        : `Carregando: ${lab.arrived} de ${PARTS} partes chegaram.`

  return (
    <div className={styles.opening}>
      <div className={styles.hero} data-sk={lab.part(0)} aria-busy={lab.part(0) === 'wait'}>
        <p className={styles.eyebrow}>
          <span className="sk-f">Spec 701 · Padrões de interface</span>
        </p>
        <p className={styles.title} aria-hidden="true">
          <span className="sk-f">Skeleton</span>
        </p>
        <p className={`sk-box ${styles.lede}`}>
          <span className="sk-t">
            Enquanto o conteúdo não chega, a página mostra a forma dele: blocos cinza onde vão estar o texto, as
            fotos e os números. Quem espera já vê como a página vai ficar.
          </span>
        </p>
      </div>

      <div className={styles.lab} role="group" aria-labelledby="sk-lab-titulo">
        <p className={styles.eyebrow}>Laboratório</p>
        <h2 id="sk-lab-titulo" className={styles.labTitle}>
          Recarregue esta página
        </h2>

        <fieldset className={styles.group}>
          <legend className={styles.legend}>Enquanto espera</legend>
          <div className={styles.options2}>
            {[
              { id: 'com', name: 'Com esqueleto', caption: 'A forma aparece antes' },
              { id: 'sem', name: 'Sem esqueleto', caption: 'Tudo em branco' },
            ].map((v) => (
              <label key={v.id} className={styles.option}>
                <input
                  type="radio"
                  name="sk-modo"
                  checked={lab.mode === v.id}
                  onChange={() => lab.setMode(v.id)}
                  className="sr-only"
                />
                <span className={styles.optionFace}>
                  <span className={styles.optionName}>{v.name}</span>
                  <span className={styles.optionCaption}>{v.caption}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.group}>
          <legend className={styles.legend}>Quanto demora</legend>
          <div className={styles.options4}>
            {WAITS.map((w) => (
              <label key={w.id} className={styles.option}>
                <input
                  type="radio"
                  name="sk-espera"
                  checked={lab.wait === w.id}
                  onChange={() => lab.setWait(w.id)}
                  className="sr-only"
                />
                <span className={styles.optionFace}>
                  <span className={styles.optionName}>{w.name}</span>
                  <span className={styles.optionCaption}>{w.caption}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.group}>
          <legend className={styles.legend}>Movimento do cinza</legend>
          <div className={styles.options3}>
            {MOTIONS.map((m) => (
              <label key={m.id} className={styles.option}>
                <input
                  type="radio"
                  name="sk-movimento"
                  checked={lab.motion === m.id}
                  onChange={() => lab.setMotion(m.id)}
                  className="sr-only"
                />
                <span className={`${styles.optionFace} ${styles.small}`}>
                  <span className={styles.optionName}>{m.name}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <p className={styles.status} aria-hidden="true">
          <span className={styles.dot} data-busy={lab.busy} />
          {status}
        </p>

        <div className={styles.actions}>
          <button type="button" className={styles.primary} onClick={() => lab.reload()}>
            Recarregar a página
          </button>
          <button type="button" className={styles.secondary} onClick={lab.reset} disabled={lab.pristine}>
            Voltar ao começo
          </button>
        </div>
      </div>
    </div>
  )
}
