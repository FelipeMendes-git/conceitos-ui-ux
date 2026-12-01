import { CONTRASTS, DEPTH, SURFACES, depthWord, directionName } from './data.js'
import Choices from './parts/Choices.jsx'
import Knob from './parts/Knob.jsx'
import neu from './parts/neu.module.css'
import styles from './opening.module.css'

/* O que a página está dizendo agora, conforme o laboratório. */
function stateText(lab) {
  if (lab.depth === 0 && lab.contrast !== 'acessivel')
    return 'Relevo plano: sem sombra, os botões sumiram no fundo. O estilo inteiro mora na sombra.'
  if (lab.depth === 0) return 'Relevo plano, mas os botões continuam lá: quem os desenha agora é o contorno.'
  if (lab.contrast === 'puro') return 'Como nos conceitos do Dribbble: lindo de longe, e o texto mal se lê.'
  if (lab.contrast === 'acessivel') return 'Contorno e cor no que se clica: legível, e um pouco menos neumórfica.'
  return 'Texto forte, mas os botões ainda se separam do fundo só pela sombra.'
}

/*
 * A abertura é o laboratório. Em cima, o nome em relevo na superfície. Embaixo,
 * a frase e um painel de controles: o botão giratório da luz, o relevo, o
 * contraste e a superfície. Tudo muda a página inteira, menu incluído.
 */
export default function Opening({ lab }) {
  return (
    <div className={styles.opening}>
      <p className={styles.eyebrow}>Estilos visuais</p>
      <p className={styles.title} aria-hidden="true">
        Neumorphism
      </p>

      <div className={styles.row}>
        <div className={styles.intro}>
          <p className={styles.lede}>
            Uma superfície de uma cor só. Os botões saem dela ou afundam nela, desenhados apenas por luz e sombra.
            Bonito de longe, difícil de ler de perto.
          </p>
          <p className={styles.state}>{stateText(lab)}</p>
        </div>

        <div className={`${neu.raised} ${styles.console}`} role="group" aria-labelledby="nm-lab-titulo">
          <h2 id="nm-lab-titulo" className="sr-only">
            Laboratório: mude a luz, o relevo, o contraste e a superfície desta página
          </h2>

          <div className={styles.light}>
            <p id="nm-luz" className={styles.legend}>
              Luz
            </p>
            <Knob angle={lab.angle} onChange={lab.setAngle} onCommit={lab.announceAngle} labelledBy="nm-luz" />
            <p className={styles.readout} aria-hidden="true">
              vindo {directionName(lab.angle)}
            </p>
          </div>

          <div className={styles.controls}>
            <label className={styles.group}>
              <span className={styles.legend}>
                Relevo: <strong>{depthWord(lab.depth)}</strong>
              </span>
              <input
                type="range"
                min={DEPTH.min}
                max={DEPTH.max}
                value={lab.depth}
                onChange={(e) => lab.setDepth(e.target.value)}
                aria-valuetext={depthWord(lab.depth)}
                className={neu.range}
              />
            </label>

            <Choices
              name="nm-contraste"
              legend={
                <>
                  Contraste: <strong>{CONTRASTS.find((c) => c.id === lab.contrast).name}</strong>
                </>
              }
              options={CONTRASTS}
              value={lab.contrast}
              onChange={lab.setContrast}
              className={`${styles.group} ${styles.three}`}
              legendClassName={styles.legend}
            />

            <div className={styles.bottom}>
              <Choices
                name="nm-superficie"
                legend={
                  <>
                    Superfície: <strong>{SURFACES.find((x) => x.id === lab.surface).name}</strong>
                  </>
                }
                options={SURFACES}
                value={lab.surface}
                onChange={lab.setSurface}
                className={`${styles.group} ${styles.two}`}
                legendClassName={styles.legend}
              />
              <button type="button" className={`${neu.button} ${styles.reset}`} onClick={lab.reset} disabled={lab.pristine}>
                Voltar ao começo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
