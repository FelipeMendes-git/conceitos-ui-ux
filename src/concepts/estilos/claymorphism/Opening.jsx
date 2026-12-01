import { LIFT, PALETTES, PIECES, PUFF } from './data.js'
import clay from './parts/clay.module.css'
import styles from './opening.module.css'

const PUFF_WORDS = ['murcha', 'pouco estufada', 'estufada', 'bem estufada', 'quase estourando']
const LIFT_WORDS = ['no chão', 'quase no chão', 'flutuando', 'bem alto', 'nas nuvens']
const word = (list, v, max) => list[Math.min(list.length - 1, Math.floor((v / max) * (list.length - 0.01)))]

/*
 * A abertura é o laboratório. À esquerda, o nome e as peças de massinha; à
 * direita, os controles que amassam a página inteira, menu incluído: a
 * massinha ligada ou desligada, a paleta, quanto as peças estufam e quanto
 * flutuam.
 */
export default function Opening({ lab }) {
  return (
    <div className={styles.opening}>
      <div className={`${clay.clay} ${styles.hero}`}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>Spec 109 · Estilos visuais</p>
          <p className={styles.title} aria-hidden="true">
            <span className={`${clay.clay} ${clay.t2} ${styles.titleClay}`}>Clay</span>morphism
          </p>
          <p className={styles.lede}>
            Peças de cores doces, bem arredondadas, com luz e sombra por dentro e uma sombra no chão. Tudo parece feito
            de massinha, macio e pronto para apertar.
          </p>
        </div>

        <div className={styles.blobs} aria-hidden="true">
          <span className={`${clay.clay} ${clay.t2} ${styles.ball}`} />
          <span className={`${clay.clay} ${clay.t3} ${styles.pill}`} />
          <span className={`${clay.clay} ${clay.t4} ${styles.donut}`}>
            <span className={styles.hole} />
          </span>
          <span className={`${clay.clay} ${clay.t1} ${styles.pebble}`} />
        </div>
      </div>

      <div className={`${clay.clay} ${styles.lab}`} role="group" aria-labelledby="cl-lab-titulo">
        <p className={styles.eyebrow}>Laboratório</p>
        <h2 id="cl-lab-titulo" className={styles.labTitle}>
          Amasse esta página
        </h2>

        <fieldset className={styles.group}>
          <legend className={styles.legend}>A massinha</legend>
          <div className={styles.views}>
            {[
              { id: 'on', name: 'Ligada', caption: 'As seis peças', checked: lab.off.length === 0 },
              { id: 'off', name: 'Desligada', caption: 'Nenhuma peça', checked: lab.off.length === PIECES.length },
            ].map((v) => (
              <label key={v.id} className={styles.option}>
                <input
                  type="radio"
                  name="cl-massinha"
                  checked={v.checked}
                  onChange={() => lab.setAll(v.id === 'on')}
                  className="sr-only"
                />
                <span className={`${clay.button} ${clay.soft} ${styles.optionFace}`}>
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
                  name="cl-paleta"
                  checked={lab.palette === p.id}
                  onChange={() => lab.setPalette(p.id)}
                  className="sr-only"
                />
                <span
                  className={styles.swatchFace}
                  style={{ '--a': p.swatch[0], '--b': p.swatch[1] }}
                  aria-hidden="true"
                />
                <span className="sr-only">{p.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className={styles.group}>
          <span className={styles.legend}>
            Estufar: <strong>{word(PUFF_WORDS, lab.puff, PUFF.max)}</strong>
          </span>
          <input
            type="range"
            min={PUFF.min}
            max={PUFF.max}
            value={lab.puff}
            onChange={(e) => lab.setPuff(e.target.value)}
            aria-valuetext={word(PUFF_WORDS, lab.puff, PUFF.max)}
            className={clay.range}
          />
        </label>

        <label className={styles.group}>
          <span className={styles.legend}>
            Flutuar: <strong>{word(LIFT_WORDS, lab.lift, LIFT.max)}</strong>
          </span>
          <input
            type="range"
            min={LIFT.min}
            max={LIFT.max}
            value={lab.lift}
            onChange={(e) => lab.setLift(e.target.value)}
            aria-valuetext={word(LIFT_WORDS, lab.lift, LIFT.max)}
            className={clay.range}
          />
        </label>

        <button type="button" className={`${clay.button} ${styles.reset}`} onClick={lab.reset} disabled={lab.pristine}>
          Voltar ao começo
        </button>
      </div>
    </div>
  )
}
