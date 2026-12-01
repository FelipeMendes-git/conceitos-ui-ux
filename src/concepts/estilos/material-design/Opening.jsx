import { useMemo } from 'react'
import { tone } from './color.js'
import { ERA_STATE, ERAS, SEEDS, THEMES, seedName } from './data.js'
import Segmented from './parts/Segmented.jsx'
import md from './parts/md.module.css'
import { SHAPES, shapeFor } from './shapes.js'
import styles from './opening.module.css'

/*
 * A abertura é o laboratório. Em cima, o nome e uma forma grande da
 * biblioteca do Material, na cor terciária. Embaixo, a frase e o painel:
 * a cor de origem, o tema e a versão do Material. Tudo muda a página
 * inteira, menu incluído.
 */
export default function Opening({ lab }) {
  // O trilho do controle de matiz: o círculo inteiro de cores, no tom 60.
  const track = useMemo(() => {
    const stops = Array.from({ length: 13 }, (_, i) => tone(62, 60, i * 30))
    return `linear-gradient(90deg, ${stops.join(', ')})`
  }, [])

  const seedTone = lab.era === '2014' ? 45 : 40

  return (
    <div className={styles.opening}>
      <div className={styles.hero}>
        <span className={styles.shapeWrap} aria-hidden="true">
          <span className={styles.shape} style={{ clipPath: shapeFor(lab.era, 'cookie9') }} />
        </span>
        <p className={styles.eyebrow}>Estilos visuais</p>
        <p className={styles.title} aria-hidden="true">
          <span>Material</span> <span>Design</span>
        </p>
      </div>

      <div className={styles.row}>
        <div className={styles.intro}>
          <p className={styles.lede}>
            O sistema de design do Google: folhas de cor que se empilham, um kit de peças com regras e uma paleta inteira
            tirada de uma cor só. Escolha a cor e a versão; a página toda segue.
          </p>
          <p className={styles.state}>{ERA_STATE[lab.era]}</p>
        </div>

        <div className={styles.console} role="group" aria-labelledby="md-lab-titulo">
          <h2 id="md-lab-titulo" className="sr-only">
            Laboratório: mude a cor de origem, o tema e a versão do Material desta página
          </h2>

          <fieldset className={styles.seeds}>
            <legend className={styles.legend}>
              Cor de origem: <strong>{seedName(lab.hue)}</strong>
            </legend>
            <div className={styles.swatches}>
              {SEEDS.map((s) => {
                const checked = lab.hue === s.hue
                const shape = checked
                  ? shapeFor(lab.era, 'cookie9')
                  : lab.era === '2014'
                    ? SHAPES.square
                    : SHAPES.squircle
                return (
                  <label key={s.hue} className={styles.swatch}>
                    <input
                      type="radio"
                      name="md-origem"
                      checked={checked}
                      onChange={() => lab.pickSeed(s.hue)}
                      className="sr-only"
                    />
                    <span
                      className={styles.swatchFace}
                      style={{ clipPath: shape, background: tone(seedTone, 52, s.hue) }}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M4.5 12.5l5 5 10-11" />
                      </svg>
                    </span>
                    <span className="sr-only">{s.name}</span>
                  </label>
                )
              })}
            </div>
            <label className={styles.hue}>
              <span className={styles.small}>Ou qualquer matiz</span>
              <input
                type="range"
                min="0"
                max="359"
                value={lab.hue}
                onChange={(e) => lab.setHue(e.target.value)}
                onPointerUp={(e) => lab.announceHue(Number(e.target.value))}
                onKeyUp={(e) => lab.announceHue(Number(e.target.value))}
                aria-valuetext={seedName(lab.hue)}
                className={md.range}
                style={{ '--track': track }}
              />
            </label>
          </fieldset>

          <Segmented
            name="md-tema"
            legend="Tema"
            options={THEMES}
            value={lab.theme}
            onChange={lab.setTheme}
            legendClassName={styles.legend}
          />

          <Segmented
            name="md-versao"
            legend="Versão do Material"
            options={ERAS}
            value={lab.era}
            onChange={lab.setEra}
            legendClassName={styles.legend}
          />
        </div>
      </div>
    </div>
  )
}
