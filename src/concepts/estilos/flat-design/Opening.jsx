import { CORNERS, PALETTES, PIECES, SPACE } from './data.js'
import flat from './parts/flat.module.css'
import styles from './opening.module.css'

const CORNER_WORDS = ['retos', 'quase retos', 'arredondados', 'bem redondos', 'de pílula']
const SPACE_WORDS = ['apertado', 'justo', 'arejado', 'folgado', 'de sobra']
const word = (list, v, max) => list[Math.min(list.length - 1, Math.floor((v / max) * (list.length - 0.01)))]

/*
 * A abertura é o laboratório. À esquerda, o nome sobre um bloco de cor e uma
 * paisagem feita só de círculo, triângulos e retângulos; à direita, os
 * controles que mudam a página inteira, menu incluído: o flat ligado ou
 * desligado, a paleta, os cantos e o espaço.
 */
export default function Opening({ lab }) {
  return (
    <div className={styles.opening}>
      <div className={`${flat.tile} ${flat.t1} ${styles.hero}`}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>Estilos visuais</p>
          <p className={styles.title} aria-hidden="true">
            Flat design
          </p>
          <p className={styles.lede}>
            Cor chapada, formas simples e letra forte. Nada de sombra, brilho, degradê ou textura: a tela não finge ser
            um objeto.
          </p>
        </div>

        <svg className={styles.art} viewBox="0 0 480 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <circle cx="360" cy="70" r="44" style={{ fill: 'var(--fl-c2)' }} />
          <path d="M40 200 L170 50 L300 200 Z" style={{ fill: 'var(--fl-c3)' }} />
          <path d="M190 200 L300 92 L410 200 Z" style={{ fill: 'var(--fl-c4)' }} />
          <path d="M150 74 L170 50 L190 74 Z" style={{ fill: 'var(--fl-ground)' }} />
          <rect x="0" y="182" width="480" height="18" style={{ fill: 'var(--fl-t1-ink)' }} />
        </svg>
      </div>

      <div className={`${flat.tile} ${styles.lab}`} role="group" aria-labelledby="fl-lab-titulo">
        <p className={styles.eyebrow}>Laboratório</p>
        <h2 id="fl-lab-titulo" className={styles.labTitle}>
          Achate esta página
        </h2>

        <fieldset className={styles.group}>
          <legend className={styles.legend}>O flat</legend>
          <div className={styles.views}>
            {[
              { id: 'on', name: 'Ligado', caption: 'As cinco peças', checked: lab.off.length === 0 },
              { id: 'off', name: 'Desligado', caption: 'Nenhuma peça', checked: lab.off.length === PIECES.length },
            ].map((v) => (
              <label key={v.id} className={styles.option}>
                <input
                  type="radio"
                  name="fl-flat"
                  checked={v.checked}
                  onChange={() => lab.setAll(v.id === 'on')}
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
          <legend className={styles.legend}>
            Paleta: <strong>{PALETTES.find((p) => p.id === lab.palette).name}</strong>
          </legend>
          <div className={styles.palettes}>
            {PALETTES.map((p) => (
              <label key={p.id} className={styles.swatch} title={p.name}>
                <input
                  type="radio"
                  name="fl-paleta"
                  checked={lab.palette === p.id}
                  onChange={() => lab.setPalette(p.id)}
                  className="sr-only"
                />
                <span className={styles.swatchFace} aria-hidden="true">
                  {p.swatch.map((c) => (
                    <span key={c} style={{ background: c }} />
                  ))}
                </span>
                <span className="sr-only">{p.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className={styles.group}>
          <span className={styles.legend}>
            Cantos: <strong>{word(CORNER_WORDS, lab.corners, CORNERS.max)}</strong>
          </span>
          <input
            type="range"
            min={CORNERS.min}
            max={CORNERS.max}
            value={lab.corners}
            onChange={(e) => lab.setCorners(e.target.value)}
            aria-valuetext={word(CORNER_WORDS, lab.corners, CORNERS.max)}
            className={flat.range}
          />
        </label>

        <label className={styles.group}>
          <span className={styles.legend}>
            Espaço: <strong>{word(SPACE_WORDS, lab.space, SPACE.max)}</strong>
          </span>
          <input
            type="range"
            min={SPACE.min}
            max={SPACE.max}
            value={lab.space}
            onChange={(e) => lab.setSpace(e.target.value)}
            aria-valuetext={word(SPACE_WORDS, lab.space, SPACE.max)}
            className={flat.range}
          />
        </label>

        <button type="button" className={`${flat.button} ${styles.reset}`} onClick={lab.reset} disabled={lab.pristine}>
          Voltar ao começo
        </button>
      </div>
    </div>
  )
}
