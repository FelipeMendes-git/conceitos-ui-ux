import { INTENSITY, MOTIONS, PALETTES } from './data.js'
import Choices from './parts/Choices.jsx'
import controls from './parts/controls.module.css'
import styles from './opening.module.css'

/* O que a página está dizendo agora, conforme o laboratório. */
function stateText({ intensity, motion, palette }) {
  if (intensity === 0) return 'Um brilho só: a aurora vira um ponto de foco, como atrás de um campo de busca.'
  if (intensity === 4 && motion === 'vivo') return 'Cheia e viva: impressiona por cinco segundos e cansa no minuto seguinte.'
  if (intensity === 4) return 'Cheia: a luz toma a janela. Repare que o texto continua no escuro.'
  if (palette === 'eletrica') return 'Violeta, azul e magenta: a cor que quase todo produto de inteligência artificial escolheu.'
  if (motion === 'parado') return 'Parada, a aurora continua sendo aurora. O movimento é tempero, não ingrediente.'
  return 'Três cores vizinhas, borradas até perder a forma, derivando devagar atrás do texto.'
}

/*
 * A abertura é o laboratório. O nome grande, a frase, e os controles da
 * aurora: cores, intensidade e movimento. Tudo muda a página inteira, menu
 * incluído, e cada troca acende as bordas da janela.
 */
export default function Opening({ aurora }) {
  return (
    <div className={styles.opening}>
      <p className={styles.eyebrow}>Estilos visuais</p>
      <p className={styles.title} aria-hidden="true">
        <span className={styles.titleMain}>Aurora</span>
        <span className={styles.titleSub}>e gradientes</span>
      </p>

      <div className={styles.row}>
        <div className={styles.intro}>
          <p className={styles.lede}>
            Manchas de cor tão borradas que viram luz, derivando devagar atrás do conteúdo. O fundo das startups de
            tecnologia e, desde 2024, o sinal visual da inteligência artificial.
          </p>
          <p className={styles.state}>{stateText(aurora)}</p>
        </div>

        <div className={styles.console} role="group" aria-labelledby="au-lab-titulo">
          <h2 id="au-lab-titulo" className="sr-only">
            Laboratório: mude as cores, a intensidade e o movimento da aurora desta página
          </h2>

          <Choices
            name="au-cores"
            legend="Cores"
            options={PALETTES}
            value={aurora.palette}
            onChange={aurora.setPalette}
            className={styles.palettes}
          />

          <div className={styles.pair}>
            <label className={controls.range}>
              <span className={controls.legend}>
                Intensidade: <strong>{INTENSITY[aurora.intensity].word}</strong>
              </span>
              <input
                type="range"
                min={0}
                max={INTENSITY.length - 1}
                value={aurora.intensity}
                onChange={(e) => aurora.setIntensity(e.target.value)}
                aria-valuetext={INTENSITY[aurora.intensity].word}
              />
            </label>

            <Choices
              name="au-movimento"
              legend="Movimento"
              options={MOTIONS}
              value={aurora.motion}
              onChange={aurora.setMotion}
              compact
              className={styles.motions}
            />
          </div>

          <button type="button" className={styles.reset} onClick={aurora.reset} disabled={aurora.pristine}>
            Voltar ao começo
          </button>
        </div>
      </div>
    </div>
  )
}
