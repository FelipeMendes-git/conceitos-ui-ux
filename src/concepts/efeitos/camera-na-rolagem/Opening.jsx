import { LENS, LENS_WORDS, PATHS } from './data.js'
import { useStats } from './useCamera.js'
import ui from './parts/ui.module.css'
import styles from './opening.module.css'

const word = (list, v, min, max) =>
  list[Math.min(list.length - 1, Math.floor(((v - min) / (max - min)) * (list.length - 0.01)))]

/* Os números ao vivo: em que quadro a câmera está e quanto do trajeto já
   foi percorrido. */
export function Readout({ lab }) {
  const { frame, percent } = useStats(lab)
  return (
    <p className={styles.readout}>
      <span>
        Quadro <strong>{frame + 1}</strong> de 7
      </span>
      <span>
        <strong>{percent}%</strong> do trajeto
      </span>
    </p>
  )
}

/*
 * A abertura é o laboratório. O nome da tela em letras largas, como o
 * crédito de abertura de um filme, e logo abaixo os controles que mudam a
 * câmera e, com ela, tudo o que aparece atrás da página.
 */
export default function Opening({ lab }) {
  return (
    <div className={styles.opening} data-station>
      <div className={styles.hero}>
        <p className={styles.eyebrow}>3D e efeitos</p>
        <p className={styles.title} aria-hidden="true">
          <span>Câmera</span> <span>guiada pela</span> <span>rolagem</span>
        </p>
        <p className={styles.lede}>
          Aqui, rolar a página empurra uma câmera por uma cena 3D. Cada seção é um quadro do trajeto: role e veja
          a câmera andar até a próxima peça.
        </p>
        {lab.noWebGL && (
          <p className={styles.note}>
            Este navegador não liberou a placa de vídeo, então a cena não aparece. É o que um site assim precisa
            prever: uma imagem parada no lugar.
          </p>
        )}
      </div>

      <div className={`${ui.panel} ${styles.lab}`} role="group" aria-labelledby="cr-lab-titulo">
        <p className={styles.eyebrow}>Laboratório</p>
        <h2 id="cr-lab-titulo" className={styles.labTitle}>
          Dirija a câmera desta página
        </h2>

        {lab.stillByDevice && (
          <p className={styles.note}>
            Seu aparelho pede menos movimento, então a câmera começou parada: ela troca de quadro por cortes. Solte
            quando quiser.
          </p>
        )}

        <fieldset className={styles.group}>
          <legend className={styles.legend}>Trajeto</legend>
          <div className={styles.options}>
            {PATHS.map((p) => (
              <label key={p.id} className={ui.option}>
                <input
                  type="radio"
                  name="cr-trajeto"
                  checked={lab.path === p.id}
                  onChange={() => lab.setPath(p.id)}
                  className="sr-only"
                />
                <span className={ui.optionFace}>
                  <span className={styles.pathIcon} data-path={p.id} aria-hidden="true" />
                  <span className={ui.optionName}>{p.name}</span>
                  <span className={ui.optionCaption}>{p.caption}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className={styles.group}>
          <span className={styles.legend}>
            Lente: <strong>{word(LENS_WORDS, lab.lens, LENS.min, LENS.max)}</strong>
          </span>
          <input
            type="range"
            min={LENS.min}
            max={LENS.max}
            value={lab.lens}
            onChange={(e) => lab.setLens(e.target.value)}
            aria-valuetext={word(LENS_WORDS, lab.lens, LENS.min, LENS.max)}
            className={ui.range}
          />
          <span className={styles.hint}>A peça fica do mesmo tamanho. Repare no fundo.</span>
        </label>

        <Readout lab={lab} />

        <div className={styles.actions}>
          <button type="button" className={`${ui.button} ${ui.solid}`} onClick={lab.togglePause} aria-pressed={lab.paused}>
            {lab.paused ? 'Soltar a câmera' : 'Parar a câmera'}
          </button>
          <button type="button" className={ui.button} onClick={lab.reset} disabled={lab.pristine}>
            Voltar ao começo
          </button>
        </div>
      </div>
    </div>
  )
}
