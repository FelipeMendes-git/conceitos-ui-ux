import { DEPTH, DEPTH_WORDS, LIGHTS, MATERIALS } from './data.js'
import { useStats } from './useStage.js'
import ui from './parts/ui.module.css'
import styles from './opening.module.css'

const word = (list, v, min, max) =>
  list[Math.min(list.length - 1, Math.floor(((v - min) / (max - min)) * (list.length - 0.01)))]

/* Os números ao vivo: quantos triângulos a cena tem e quantos quadros por
   segundo o aparelho consegue. */
export function Readout({ lab }) {
  const { triangles, fps } = useStats(lab)
  return (
    <p className={styles.readout}>
      <span>
        <strong>{triangles.toLocaleString('pt-BR')}</strong> triângulos
      </span>
      <span>{lab.paused ? <strong>parada</strong> : <><strong>{fps}</strong> quadros por segundo</>}</span>
    </p>
  )
}

/*
 * A abertura é o laboratório. À esquerda, o título em letras de volume (a
 * âncora: o palco 3D desenha as letras exatamente em cima dela); à direita,
 * os controles que mudam a cena e a página inteira, menu incluído.
 */
export default function Opening({ lab }) {
  const touchable = !lab.paused && !lab.off.includes('toque') && !lab.noWebGL
  return (
    <div className={styles.opening}>
      <div className={styles.hero}>
        <p className={styles.eyebrow}>Spec 501 · 3D e efeitos</p>
        <div
          ref={lab.anchorRef}
          className={styles.anchor}
          data-touch={touchable}
          data-fallback={lab.noWebGL}
          aria-hidden="true"
        >
          {lab.noWebGL && <span className={styles.fallback}>3D na web</span>}
        </div>
        <p className={styles.lede}>
          Objetos com frente, lado e fundo, iluminados e desenhados pela placa de vídeo dentro da página. Quem visita
          escolhe o ângulo. {touchable && 'Arraste o título para o lado.'}
        </p>
        {lab.noWebGL && (
          <p className={styles.note}>
            Este navegador não liberou a placa de vídeo, então a cena não aparece. É o que um site 3D precisa prever:
            uma imagem no lugar.
          </p>
        )}
      </div>

      <div className={`${ui.panel} ${styles.lab}`} role="group" aria-labelledby="td-lab-titulo">
        <p className={styles.eyebrow}>Laboratório</p>
        <h2 id="td-lab-titulo" className={styles.labTitle}>
          Mude a cena desta página
        </h2>

        {lab.stillByDevice && (
          <p className={styles.note}>
            Seu aparelho pede menos movimento, então a cena começou parada. Solte quando quiser.
          </p>
        )}

        <fieldset className={styles.group}>
          <legend className={styles.legend}>Material</legend>
          <div className={styles.options}>
            {MATERIALS.map((m) => (
              <label key={m.id} className={ui.option}>
                <input
                  type="radio"
                  name="td-material"
                  checked={lab.material === m.id}
                  onChange={() => lab.setMaterial(m.id)}
                  className="sr-only"
                />
                <span className={ui.optionFace}>
                  <span className={styles.ball} data-material={m.id} aria-hidden="true" />
                  <span className={ui.optionName}>{m.name}</span>
                  <span className={ui.optionCaption}>{m.caption}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.group}>
          <legend className={styles.legend}>Luz</legend>
          <div className={styles.lights}>
            {LIGHTS.map((l) => (
              <label key={l.id} className={ui.option}>
                <input
                  type="radio"
                  name="td-luz"
                  checked={lab.light === l.id}
                  onChange={() => lab.setLight(l.id)}
                  className="sr-only"
                />
                <span className={ui.optionFace}>
                  <span
                    className={styles.lamp}
                    style={{ '--k': l.key.color, '--r': l.rim.color, '--t': l.title }}
                    aria-hidden="true"
                  />
                  <span className={ui.optionName}>{l.name}</span>
                  <span className={ui.optionCaption}>{l.caption}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className={styles.group}>
          <span className={styles.legend}>
            Profundidade das letras: <strong>{word(DEPTH_WORDS, lab.depth, DEPTH.min, DEPTH.max)}</strong>
          </span>
          <input
            type="range"
            min={DEPTH.min}
            max={DEPTH.max}
            value={lab.depth}
            onChange={(e) => lab.setDepth(e.target.value)}
            aria-valuetext={word(DEPTH_WORDS, lab.depth, DEPTH.min, DEPTH.max)}
            className={ui.range}
          />
        </label>

        <Readout lab={lab} />

        <div className={styles.actions}>
          <button type="button" className={`${ui.button} ${ui.solid}`} onClick={lab.togglePause} aria-pressed={lab.paused}>
            {lab.paused ? 'Soltar a cena' : 'Parar a cena'}
          </button>
          <button type="button" className={ui.button} onClick={lab.reset} disabled={lab.pristine}>
            Voltar ao começo
          </button>
        </div>
      </div>
    </div>
  )
}
