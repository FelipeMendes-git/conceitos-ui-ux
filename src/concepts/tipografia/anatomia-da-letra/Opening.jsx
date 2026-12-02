import { LINES, WEIGHTS, WIDTHS } from './data.js'
import styles from './opening.module.css'

/*
 * A abertura. O nome da tela, grande, com as cinco réguas da letra desenhadas
 * por trás e nomeadas ao lado. Embaixo, o laboratório: peso, largura e estilo
 * da família desta página, e as réguas em todo o texto.
 */
export default function Opening({ lab }) {
  const weight = WEIGHTS.find((w) => w.value === lab.weight)
  const width = WIDTHS.find((w) => w.value === lab.width)
  const changed = lab.weight !== 400 || lab.width !== 100 || lab.italic

  return (
    <div className={styles.opening}>
      <p className={styles.eyebrow}>Tipografia</p>

      <div className={styles.titleWrap} aria-hidden="true">
        <p className={`${styles.title} al-ruled`}>
          <span className={styles.titleLine}>Anatomia</span>
          <span className={styles.titleLine}>da letra</span>
        </p>
        <ul className={`${styles.labels} al-ruled`}>
          {LINES.map((l) => (
            <li key={l.key} className={styles.label} data-line={l.key}>
              <span className={styles.labelText}>{l.name}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.under}>
        <p className={styles.lede}>
          Linha de base, altura-x, haste, serifa: o vocabulário para pedir, comparar e escolher uma fonte. Esta página
          inteira é uma família só, e cada título traz as réguas onde a letra se apoia.
        </p>

        <fieldset className={styles.lab}>
          <legend className={styles.labHead}>
            <span className={styles.labEyebrow}>Laboratório</span>
            <span className={styles.labTitle}>Desmonte a letra desta página</span>
          </legend>

          <div className={styles.control}>
            <label htmlFor="al-peso" className={styles.controlName}>
              Peso
            </label>
            <output htmlFor="al-peso" className={styles.controlValue}>
              {weight.name} · {lab.weight}
            </output>
            <input
              id="al-peso"
              type="range"
              min="100"
              max="900"
              step="100"
              value={lab.weight}
              onChange={(e) => lab.setWeight(Number(e.target.value))}
              aria-valuetext={`${weight.name}, ${lab.weight}`}
              className={styles.range}
            />
          </div>

          <div className={styles.control}>
            <label htmlFor="al-largura" className={styles.controlName}>
              Largura
            </label>
            <output htmlFor="al-largura" className={styles.controlValue}>
              {width.name} · {lab.width}%
            </output>
            <input
              id="al-largura"
              type="range"
              min="50"
              max="150"
              step="25"
              value={lab.width}
              onChange={(e) => lab.setWidth(Number(e.target.value))}
              aria-valuetext={width.name}
              className={styles.range}
            />
          </div>

          <div className={styles.row}>
            <div className={styles.toggle} role="radiogroup" aria-label="Estilo">
              <label className={styles.choice}>
                <input
                  type="radio"
                  name="al-estilo"
                  checked={!lab.italic}
                  onChange={() => lab.setItalic(false)}
                  className="sr-only"
                />
                <span className={styles.choiceFace} style={{ fontStyle: 'normal' }}>
                  Romano
                </span>
              </label>
              <label className={styles.choice}>
                <input
                  type="radio"
                  name="al-estilo"
                  checked={lab.italic}
                  onChange={() => lab.setItalic(true)}
                  className="sr-only"
                />
                <span className={styles.choiceFace} style={{ fontStyle: 'italic' }}>
                  Itálico
                </span>
              </label>
            </div>

            <label className={styles.switch}>
              <input
                type="checkbox"
                checked={lab.rulers}
                onChange={(e) => lab.setRulers(e.target.checked)}
                className="sr-only"
              />
              <span className={styles.switchTrack} aria-hidden="true" />
              Réguas em todo o texto
            </label>
          </div>

          <p className={styles.hint}>
            Tudo muda na página inteira, menu incluído. Continua sendo a mesma família.
            {changed && (
              <button type="button" className={styles.reset} onClick={lab.reset}>
                Voltar ao regular
              </button>
            )}
          </p>
        </fieldset>
      </div>
    </div>
  )
}
