import { AMOUNT, AMOUNT_WORDS, MODES, PALETTES, SPEED, SPEED_WORDS } from './data.js'
import Name from './parts/Name.jsx'
import { useStats } from './useParticles.js'
import ui from './parts/ui.module.css'
import styles from './opening.module.css'

const word = (list, v, min, max) =>
  list[Math.min(list.length - 1, Math.floor(((v - min) / (max - min)) * (list.length - 0.01)))]

/* Os números ao vivo: quantas partículas há agora e quantos quadros por
   segundo o aparelho consegue. */
export function Readout({ lab }) {
  const { count, fps } = useStats(lab)
  return (
    <p className={styles.readout}>
      <span>
        <strong>{count.toLocaleString('pt-BR')}</strong> partículas
      </span>
      <span>{lab.paused ? <strong>parada</strong> : <><strong>{fps}</strong> quadros por segundo</>}</span>
    </p>
  )
}

/*
 * A abertura é o laboratório. À esquerda, o nome feito de partículas; à
 * direita, os controles que mudam o céu da página inteira, menu incluído:
 * o movimento, a paleta, quantas são e a que velocidade andam.
 */
export default function Opening({ lab }) {
  return (
    <div className={styles.opening}>
      <div className={`${ui.panel} ${styles.hero}`}>
        <p className={styles.eyebrow}>Spec 502 · 3D e efeitos</p>
        <Name lab={lab} />
        <p className={styles.lede}>
          Centenas de pontos pequenos, cada um com posição, rumo e idade, redesenhados muitas vezes por segundo.
          Juntos viram um céu inteiro, uma galáxia ou um nome. Passe o mouse ou o dedo sobre ele.
        </p>
      </div>

      <div className={`${ui.panel} ${styles.lab}`} role="group" aria-labelledby="pt-lab-titulo">
        <p className={styles.eyebrow}>Laboratório</p>
        <h2 id="pt-lab-titulo" className={styles.labTitle}>
          Mude o céu desta página
        </h2>

        {lab.stillByDevice && (
          <p className={styles.note}>
            Seu aparelho pede menos movimento, então a cena começou parada. Solte quando quiser.
          </p>
        )}

        <fieldset className={styles.group}>
          <legend className={styles.legend}>Movimento</legend>
          <div className={styles.modes}>
            {MODES.map((m) => (
              <label key={m.id} className={ui.option}>
                <input
                  type="radio"
                  name="pt-mode"
                  checked={lab.mode === m.id}
                  onChange={() => lab.setMode(m.id)}
                  className="sr-only"
                />
                <span className={ui.optionFace}>
                  <span className={ui.optionName}>{m.name}</span>
                  <span className={ui.optionCaption}>{m.caption}</span>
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
                  name="pt-paleta"
                  checked={lab.palette === p.id}
                  onChange={() => lab.setPalette(p.id)}
                  className="sr-only"
                />
                <span
                  className={styles.swatchFace}
                  style={{ '--g': p.ground, '--n': p.neb[0], '--a': p.colors[0], '--b': p.colors[1], '--c': p.colors[2] }}
                  aria-hidden="true"
                />
                <span className="sr-only">{p.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className={styles.group}>
          <span className={styles.legend}>
            Quantidade: <strong>{word(AMOUNT_WORDS, lab.amount, AMOUNT.min, AMOUNT.max)}</strong>
          </span>
          <input
            type="range"
            min={AMOUNT.min}
            max={AMOUNT.max}
            value={lab.amount}
            onChange={(e) => lab.setAmount(e.target.value)}
            aria-valuetext={word(AMOUNT_WORDS, lab.amount, AMOUNT.min, AMOUNT.max)}
            className={ui.range}
          />
        </label>

        <label className={styles.group}>
          <span className={styles.legend}>
            Velocidade: <strong>{word(SPEED_WORDS, lab.speed, SPEED.min, SPEED.max)}</strong>
          </span>
          <input
            type="range"
            min={SPEED.min}
            max={SPEED.max}
            value={lab.speed}
            onChange={(e) => lab.setSpeed(e.target.value)}
            aria-valuetext={word(SPEED_WORDS, lab.speed, SPEED.min, SPEED.max)}
            className={ui.range}
          />
        </label>

        <Readout lab={lab} />

        <div className={styles.actions}>
          <button type="button" className={`${ui.button} ${ui.solid}`} onClick={lab.togglePause} aria-pressed={lab.paused}>
            {lab.paused ? 'Soltar as partículas' : 'Parar as partículas'}
          </button>
          <button type="button" className={ui.button} onClick={lab.reset} disabled={lab.pristine}>
            Voltar ao começo
          </button>
        </div>
      </div>
    </div>
  )
}
