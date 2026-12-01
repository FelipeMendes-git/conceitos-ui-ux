import { PALETTES, PATHS, SHAPES } from './data.js'
import styles from './opening.module.css'

const SHAPE_WORDS = { linear: 'em linha', radial: 'em círculo', conic: 'girando' }

/*
 * A abertura é o laboratório. À esquerda, o nome em degradê e a régua com as
 * duas cores; à direita, os controles, que repintam a página inteira, menu
 * incluído.
 */
export default function Opening({ lab }) {
  const { palette } = lab
  const summary = lab.on
    ? `De ${palette.na} a ${palette.nb}, ${SHAPE_WORDS[lab.shape]}${lab.shape === 'radial' ? '' : `, ${lab.angle}°`}, ${
        lab.path === 'oklch' ? 'pela cor' : 'pelo cinza'
      }.`
    : `Tudo em ${palette.na}, sem passagem.`

  return (
    <div className={styles.opening}>
      <div className={styles.hero}>
        <p className={styles.eyebrow}>Spec 309 · Cores</p>
        <p className={`g-text ${styles.title}`} aria-hidden="true">
          Gradientes
        </p>
        <p className={styles.lede}>
          Uma cor que vira outra aos poucos. O navegador desenha a passagem sozinho, sem imagem, do tamanho que a tela
          tiver.
        </p>

        <figure className={styles.ruler}>
          <div className={styles.bar} aria-hidden="true">
            <span className={styles.stop} style={{ left: 0, background: palette.a }} />
            <span className={styles.stop} style={{ left: '100%', background: lab.on ? palette.b : palette.a }} />
          </div>
          <figcaption className={styles.rulerCaption}>
            <span>{palette.na}</span>
            <span aria-hidden="true">{lab.on ? palette.nb : palette.na}</span>
          </figcaption>
        </figure>

        <p className={styles.summary}>
          <span className={styles.summaryLabel}>A página agora</span>
          {summary}
        </p>
      </div>

      <div className={styles.lab} role="group" aria-labelledby="g-lab-titulo">
        <p className={styles.eyebrow}>Laboratório</p>
        <h2 id="g-lab-titulo" className={styles.labTitle}>
          Repinte esta página
        </h2>

        <fieldset className={styles.group}>
          <legend className={styles.legend}>Gradiente</legend>
          <div className={styles.options2}>
            {[
              { id: true, name: 'Com gradiente', caption: 'Uma cor vira a outra' },
              { id: false, name: 'Sem gradiente', caption: 'Cada parte numa cor só' },
            ].map((v) => (
              <label key={String(v.id)} className={styles.option}>
                <input
                  type="radio"
                  name="g-modo"
                  checked={lab.on === v.id}
                  onChange={() => lab.setOn(v.id)}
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
          <legend className={styles.legend}>Cores</legend>
          <div className={styles.options2}>
            {PALETTES.map((p) => (
              <label key={p.id} className={styles.option}>
                <input
                  type="radio"
                  name="g-cores"
                  checked={lab.paletteId === p.id}
                  onChange={() => lab.setPalette(p.id)}
                  className="sr-only"
                />
                <span className={`${styles.optionFace} ${styles.swatchFace}`}>
                  <span
                    className={styles.swatch}
                    style={{ background: `linear-gradient(90deg in oklch, ${p.a}, ${p.b})` }}
                    aria-hidden="true"
                  />
                  <span className={styles.optionName}>{p.name}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.group} disabled={!lab.on}>
          <legend className={styles.legend}>Forma</legend>
          <div className={styles.options3}>
            {SHAPES.map((s) => (
              <label key={s.id} className={styles.option}>
                <input
                  type="radio"
                  name="g-forma"
                  checked={lab.shape === s.id}
                  onChange={() => lab.setShape(s.id)}
                  className="sr-only"
                />
                <span className={styles.optionFace}>
                  <span className={styles.shapeIcon} data-shape={s.id} aria-hidden="true" />
                  <span className={styles.optionName}>{s.name}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.group} disabled={!lab.on}>
          <legend className={styles.legend}>Caminho da mistura</legend>
          <div className={styles.options2}>
            {PATHS.map((p) => (
              <label key={p.id} className={styles.option}>
                <input
                  type="radio"
                  name="g-caminho"
                  checked={lab.path === p.id}
                  onChange={() => lab.setPath(p.id)}
                  className="sr-only"
                />
                <span className={styles.optionFace}>
                  <span className={styles.optionName}>{p.name}</span>
                  <span className={styles.optionCaption}>{p.caption}</span>
                </span>
              </label>
            ))}
          </div>
          <p className={styles.hint}>A diferença aparece mais em cores opostas, como azul e amarelo.</p>
        </fieldset>

        <div className={styles.group}>
          <label htmlFor="g-angulo" className={styles.legend}>
            Direção <span className={styles.value}>{lab.angle}°</span>
          </label>
          <input
            id="g-angulo"
            type="range"
            min="0"
            max="360"
            step="5"
            value={lab.angle}
            disabled={!lab.on || lab.shape === 'radial'}
            onChange={(e) => lab.setAngle(Number(e.target.value))}
            className={styles.range}
          />
          {lab.shape === 'radial' && lab.on && (
            <p className={styles.hint}>Em círculo, a cor sai do centro para todos os lados: não há direção.</p>
          )}
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.primary} onClick={lab.reset} disabled={lab.pristine}>
            Voltar ao começo
          </button>
        </div>
      </div>
    </div>
  )
}
