import { LEVELS, MATERIALS, stateText } from './data.js'
import styles from './opening.module.css'

/*
 * A abertura é o laboratório. À esquerda, o nome impresso numa ficha presa
 * à mesa com fita. À direita, uma placa de metal com dois comandos: a chave
 * "quanto de objeto" e o material da mesa. Os dois mudam a página inteira,
 * menu incluído.
 */
export default function Opening({ lab }) {
  const pos = LEVELS.findIndex((l) => l.id === lab.level)

  return (
    <div className={styles.opening}>
      <div className={styles.label}>
        <p className={styles.title} aria-hidden="true">
          Esqueumorfismo
        </p>
        <p className={styles.lede}>
          A interface que imita o objeto de verdade: couro, madeira, papel, metal. Foi a cara do iPhone até 2013 e volta
          hoje em dose pequena, nos botões e nos ícones.
        </p>
        <p className={styles.state}>{stateText(lab.level, lab.material)}</p>
      </div>

      <div className={styles.plate} role="group" aria-labelledby="sk-lab-titulo">
        <span className={styles.screw} data-corner="tl" aria-hidden="true" />
        <span className={styles.screw} data-corner="tr" aria-hidden="true" />
        <span className={styles.screw} data-corner="bl" aria-hidden="true" />
        <span className={styles.screw} data-corner="br" aria-hidden="true" />

        <h2 id="sk-lab-titulo" className="sr-only">
          Laboratório: mude quanto de objeto esta página tem e o material da mesa
        </h2>

        {/* A chave deslizante: três rádios de verdade, com um cursor de metal
            que corre numa fenda até a posição escolhida. */}
        <fieldset className={styles.switch} style={{ '--pos': pos }}>
          <legend className={styles.legend}>Quanto de objeto</legend>
          <div className={styles.slot} aria-hidden="true">
            <span className={styles.thumb} />
          </div>
          <div className={styles.stops}>
            {LEVELS.map((l) => (
              <label key={l.id} className={styles.stop}>
                <input
                  type="radio"
                  name="sk-nivel"
                  value={l.id}
                  checked={lab.level === l.id}
                  onChange={() => lab.setLevel(l.id)}
                  className="sr-only"
                />
                <span className={styles.stopName}>{l.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* O material: três amostras, como num mostruário de estofador. */}
        <fieldset className={styles.materials}>
          <legend className={styles.legend}>Material da mesa</legend>
          <div className={styles.samples}>
            {MATERIALS.map((m) => (
              <label key={m.id} className={styles.material}>
                <input
                  type="radio"
                  name="sk-material"
                  value={m.id}
                  checked={lab.material === m.id}
                  onChange={() => lab.setMaterial(m.id)}
                  className="sr-only"
                />
                <span className={styles.sample} data-m={m.id} aria-hidden="true" />
                <span className={styles.materialName}>{m.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <button type="button" className={styles.reset} onClick={lab.reset} disabled={lab.pristine}>
          Voltar ao começo
        </button>
      </div>
    </div>
  )
}
