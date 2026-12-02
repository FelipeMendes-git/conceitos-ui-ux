import { PRESETS } from './data.js'
import Ruler from './parts/Ruler.jsx'
import styles from './opening.module.css'

/*
 * A abertura: o nome, uma frase escrita nas medidas da página e, ao lado, a
 * ficha com essas medidas, ao vivo. Embaixo, a régua de caracteres e as
 * quatro receitas que mudam a página inteira.
 */
export default function Opening({ lab }) {
  const { values, cpl, fmt } = lab

  return (
    <div className={styles.opening}>
      <p className={styles.eyebrow}>Tipografia</p>
      <p className={styles.title} aria-hidden="true">
        Legibilidade
      </p>

      <div className={styles.intro}>
        <p ref={lab.readRef} className={styles.lede}>
          O texto de um site é lido no celular dentro do ônibus e no monitor largo do escritório, por gente de óculos e
          sem. Quatro medidas decidem se ele se lê sem esforço. Esta página foi escrita com elas, e os números ao lado
          são os dela, agora.
        </p>

        <dl className={styles.card} aria-live="off">
          <div>
            <dt>Letra</dt>
            <dd>{values.size} px</dd>
          </div>
          <div>
            <dt>Entrelinha</dt>
            <dd>{fmt(values.lh)}</dd>
          </div>
          <div>
            <dt>Linha</dt>
            <dd>
              {cpl} <small>caracteres</small>
            </dd>
          </div>
          <div>
            <dt>Entre letras</dt>
            <dd>{fmt(values.track)}</dd>
          </div>
        </dl>
      </div>

      <Ruler cpl={cpl} className={styles.ruler} />

      <fieldset className={styles.lab}>
        <legend className={styles.labHead}>
          <span className={styles.labEyebrow}>Laboratório</span>
          <span className={styles.labTitle}>Ponha a página inteira em outra medida</span>
        </legend>

        <div className={styles.options}>
          {PRESETS.map((p) => (
            <label key={p.id} className={styles.option}>
              <input
                type="radio"
                name="lg-receita"
                checked={lab.preset?.id === p.id}
                onChange={() => lab.choosePreset(p.id)}
                className="sr-only"
              />
              <span className={styles.optionFace} data-preset={p.id}>
                <span className={styles.optionName}>{p.name}</span>
                <span className={styles.optionCaption}>{p.caption}</span>
              </span>
            </label>
          ))}
        </div>

        <div className={styles.labFoot}>
          <button type="button" className={styles.guides} aria-pressed={lab.guides} onClick={lab.toggleGuides}>
            <span className={styles.switch} aria-hidden="true" />
            Mostrar as linhas e as bordas da coluna
          </button>
          <p className={styles.hint}>Cada medida também tem o seu controle, no bloco logo abaixo.</p>
        </div>
      </fieldset>
    </div>
  )
}
