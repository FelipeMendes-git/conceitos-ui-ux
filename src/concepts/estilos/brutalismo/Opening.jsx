import { MODES, SECTIONS } from './data.js'
import styles from './opening.module.css'

/*
 * A abertura: o título, a frase que define os dois estilos, a chave que
 * troca a página inteira de modo e o sumário.
 *
 * As duas opções da chave são desenhadas cada uma no seu estilo, seja qual
 * for o modo da página: a de brutalismo é sempre crua, a de neobrutalismo
 * sempre tem contorno e sombra.
 */
export default function Opening({ lab }) {
  return (
    <div className={styles.opening}>
      <p className={styles.eyebrow}>Spec 105 · Estilos visuais</p>

      <p className={styles.title} aria-hidden="true">
        <span className={styles.word}>Brutalismo</span>{' '}
        <span className={styles.joint}>e</span>{' '}
        <span className={styles.neo}>neobrutalismo</span>
      </p>

      <div className={styles.grid}>
        <div className={styles.intro}>
          <p className={styles.lede}>
            O site sem enfeite, que mostra a estrutura em vez de escondê-la. E o primo que pegou esse esqueleto e
            acrescentou cor, contorno grosso e sombra dura.
          </p>

          <fieldset className={styles.modes}>
            <legend className={styles.legend}>Veja esta página em</legend>
            {MODES.map((m) => (
              <label key={m.id} className={`${styles.mode} ${styles[`mode_${m.id}`]}`}>
                <input
                  type="radio"
                  name="br-modo"
                  value={m.id}
                  checked={lab.mode === m.id}
                  onChange={() => lab.chooseMode(m.id)}
                  className={styles.radio}
                />
                <span className={styles.modeName}>{m.name}</span>
                <span className={styles.modeCaption}>{m.caption}</span>
              </label>
            ))}
          </fieldset>
          <p className={styles.note}>
            A troca vale para a página inteira, menu incluído. As peças de cada estilo ligam e desligam em{' '}
            <a href="#as-pecas">As seis peças</a>.
          </p>
        </div>

        <nav className={styles.toc} aria-label="Nesta página">
          <p className={styles.tocTitle}>Nesta página</p>
          <ol>
            {SECTIONS.map((s, i) => (
              <li key={s.id}>
                <span className={styles.tocNumber} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  )
}
