import { MODELS, wrap } from './color.js'
import { SECTIONS } from './data.js'
import Wheel from './parts/Wheel.jsx'
import styles from './opening.module.css'

const WORD = 'cromático'
const LABELS = ['00', ...SECTIONS.map((_, i) => String(i + 1).padStart(2, '0'))]
const LINKS = ['#abertura', ...SECTIONS.map((s) => `#${s.id}`)]

/*
 * A abertura: o título, com cada letra de "cromático" uma fatia adiante; o
 * círculo grande, que é também o sumário (cada fatia é uma seção, e ele gira
 * para a seção 00 ficar no alto); e o laboratório rápido: girar a página e
 * trocar de círculo.
 */
export default function Opening({ lab }) {
  return (
    <section
      id="abertura"
      data-cc-index={0}
      className={styles.band}
      aria-labelledby="cc-titulo"
      style={{ '--h': lab.hueOf(0), '--o': lab.hueOf(6) }}
    >
      <div className={styles.opening}>
        <div className={styles.text}>
          <p className={styles.eyebrow}>Spec 301 · Cores</p>
          <h1 id="cc-titulo" className={styles.title}>
            <span className={styles.first}>Círculo</span>{' '}
            <span className={styles.word} aria-label={WORD}>
              {[...WORD].map((ch, i) => (
                <span key={i} aria-hidden="true" style={{ '--lh': lab.hueOf(i) }}>
                  {ch}
                </span>
              ))}
            </span>
          </h1>
          <p className={styles.lede}>
            O mapa de todas as cores numa volta só. Diz onde cada cor fica, quais são opostas e quais são vizinhas, e
            é dele que sai a paleta de qualquer site.
          </p>

          <div className={styles.lab} role="group" aria-labelledby="cc-lab-titulo">
            <p id="cc-lab-titulo" className={styles.labTitle}>
              Gire esta página
            </p>

            <div className={styles.turnRow}>
              <button
                type="button"
                className={styles.turnButton}
                onClick={() => lab.turn(-1)}
                aria-label={`Voltar uma fatia, para ${lab.names[wrap(lab.base - 1)]}`}
              >
                <span aria-hidden="true">↺</span>
              </button>
              <p className={styles.current} aria-hidden="true">
                <span className={styles.currentDot} />
                Começa no <strong>{lab.names[lab.base]}</strong>
              </p>
              <button
                type="button"
                className={styles.turnButton}
                onClick={() => lab.turn(1)}
                aria-label={`Avançar uma fatia, para ${lab.names[wrap(lab.base + 1)]}`}
              >
                <span aria-hidden="true">↻</span>
              </button>
            </div>

            <fieldset className={styles.models}>
              <legend className={styles.legend}>Círculo</legend>
              {Object.values(MODELS).map((m) => (
                <label key={m.id} className={styles.model}>
                  <input
                    type="radio"
                    name="cc-modelo-abertura"
                    value={m.id}
                    checked={lab.model === m.id}
                    onChange={() => lab.chooseModel(m.id)}
                    className={styles.radio}
                  />
                  <span>{m.short}</span>
                </label>
              ))}
            </fieldset>
            <p className={styles.labNote}>{MODELS[lab.model].caption}</p>
            <p className={styles.labNote}>
              Saturação e luminosidade ficam no <a href="#laboratorio">Laboratório</a>.
            </p>
          </div>
        </div>

        <div className={styles.figure}>
          <Wheel model={lab.model} base={lab.base} spin labels={LABELS} links={LINKS} />
          <p className={styles.caption}>Cada fatia é uma seção desta página. Clique numa para ir até ela.</p>
        </div>

        <nav className={styles.toc} aria-label="Nesta página">
          <p className={styles.tocTitle}>Nesta página</p>
          <ol>
            {SECTIONS.map((s, i) => (
              <li key={s.id} style={{ '--lh': lab.hueOf(i + 1) }}>
                <span className={styles.tocDot} aria-hidden="true" />
                <span className={styles.tocNumber} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  )
}
