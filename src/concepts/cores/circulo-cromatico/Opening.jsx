import { lightWord, MODELS, SCHEMES, satWord, sliceColor, STEPS, wrap } from './color.js'
import { SECTIONS } from './data.js'
import Block from './parts/Block.jsx'
import Wheel from './parts/Wheel.jsx'
import styles from './opening.module.css'

const WORD = 'cromático'

/*
 * A abertura é o laboratório. O círculo grande escolhe a cor (clique numa
 * fatia ou numa amostra) e os controles ao lado pintam a página inteira,
 * menu incluído: o esquema decide de que fatia sai cada seção, a saturação
 * vai da cor pura ao cinza e a luminosidade, do quase branco ao quase preto.
 * Os pontos no círculo marcam as fatias que a página está usando.
 */
export default function Opening({ lab }) {
  const { model, base, names } = lab
  const scheme = SCHEMES.find((s) => s.id === lab.scheme)

  return (
    <Block id="abertura" index={0} lab={lab} as="div">
      <p className={styles.eyebrow}>Spec 301 · Cores</p>
      <h1 className={styles.title}>
        Círculo{' '}
        <span className={styles.word} aria-label={WORD}>
          {[...WORD].map((ch, i) => (
            <span key={i} aria-hidden="true" style={{ '--lh': lab.hueAt(lab.stepOf(i % 7)) }}>
              {ch}
            </span>
          ))}
        </span>
      </h1>
      <p className={styles.lede}>
        O mapa de todas as cores numa volta só: onde cada uma fica, quais são opostas e quais são vizinhas. Escolha uma
        cor e veja a página inteira se pintar a partir dela.
      </p>

      <div className={styles.lab} role="group" aria-label="Laboratório: pinte esta página">
        <div className={styles.stage}>
          <Wheel
            model={model}
            base={base}
            highlight="uso"
            used={lab.used}
            sat={lab.sat}
            onPick={lab.chooseBase}
            className={styles.wheel}
          />
          <p className={styles.caption}>
            Clique numa fatia para escolher a cor. Os pontos marcam as fatias que a página está usando.
          </p>
        </div>

        <div className={styles.controls}>
          <fieldset className={styles.group}>
            <legend className={styles.legend}>
              Sua cor: <strong>{names[base]}</strong>
              <span className={styles.opposite}> · oposta: {names[wrap(base + 6)]}</span>
            </legend>
            <div className={styles.swatches}>
              {Array.from({ length: STEPS }, (_, step) => (
                <label key={step} className={styles.swatch} title={names[step]}>
                  <input
                    type="radio"
                    name="cc-matiz"
                    checked={base === step}
                    onChange={() => lab.chooseBase(step)}
                    className={styles.radio}
                  />
                  <span style={{ background: sliceColor(model, step) }} aria-hidden="true" />
                  <span className="sr-only">{names[step]}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className={styles.group}>
            <legend className={styles.legend}>Esquema da página</legend>
            <div className={styles.pills}>
              {SCHEMES.map((s) => (
                <label key={s.id} className={styles.pill}>
                  <input
                    type="radio"
                    name="cc-esquema"
                    checked={lab.scheme === s.id}
                    onChange={() => lab.chooseScheme(s.id)}
                    className={styles.radio}
                  />
                  <span>{s.name}</span>
                </label>
              ))}
            </div>
            <p className={styles.hint}>{scheme.caption}</p>
          </fieldset>

          <label className={`${styles.group} ${styles.slider}`}>
            <span className={styles.legend}>
              Saturação: <strong>{satWord(lab.sat)}</strong>
            </span>
            <input
              type="range"
              min="0"
              max="125"
              step="5"
              value={lab.sat}
              onChange={(e) => lab.chooseSat(Number(e.target.value))}
              aria-valuetext={`${lab.sat}: ${satWord(lab.sat)}`}
              className={`${styles.range} ${styles.satRange}`}
            />
            <span className={styles.ends} aria-hidden="true">
              <span>cinza</span>
              <span>pura</span>
            </span>
          </label>

          <label className={`${styles.group} ${styles.slider}`}>
            <span className={styles.legend}>
              Luminosidade: <strong>{lightWord(lab.light)}</strong>
            </span>
            <input
              type="range"
              min="0"
              max="100"
              step="2"
              value={lab.light}
              onChange={(e) => lab.chooseLight(Number(e.target.value))}
              aria-valuetext={`${lab.light}: ${lightWord(lab.light)}`}
              className={`${styles.range} ${styles.lightRange}`}
            />
            <span className={styles.ends} aria-hidden="true">
              <span>com preto</span>
              <span>com branco</span>
            </span>
          </label>

          <div className={styles.footer}>
            <fieldset className={styles.modelGroup}>
              <legend className={styles.legend}>Círculo</legend>
              <div className={styles.pills}>
                {Object.values(MODELS).map((m) => (
                  <label key={m.id} className={styles.pill}>
                    <input
                      type="radio"
                      name="cc-modelo"
                      checked={model === m.id}
                      onChange={() => lab.chooseModel(m.id)}
                      className={styles.radio}
                    />
                    <span>{m.short}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <button type="button" className={styles.reset} onClick={lab.reset}>
              Voltar ao começo
            </button>
          </div>
          <p className={styles.hint}>{MODELS[model].caption}</p>
        </div>
      </div>

      <nav className={styles.toc} aria-label="Nesta página">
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
    </Block>
  )
}
