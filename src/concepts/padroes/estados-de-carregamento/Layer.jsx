import { createPortal } from 'react-dom'
import { progressOf, useClock } from './loading.js'
import styles from './layer.module.css'

/*
 * O que fica por cima da página durante a espera:
 *   a barra fina no alto da janela (barra contínua);
 *   o painel com a porcentagem e o tempo que falta;
 *   o véu que trava tudo, menu incluído, quando "Trava só o que depende"
 *   está desligado (com o ícone girando no meio, se for o indicador).
 *
 * Vai direto no corpo do documento: dentro da área de conteúdo, ficaria
 * abaixo do menu, e a barra e o véu precisam passar por cima dele.
 */
export default function Layer({ lab }) {
  const { run, visible, finishing, cares } = lab
  const shown = run != null && run.from != null && (visible || finishing)
  const now = useClock(shown && !finishing && (run.ind === 'topo' || run.ind === 'porcento'))
  if (!shown) return null

  const p = progressOf(run, now, finishing)
  const left = Math.max(0, Math.ceil((run.end - (now - run.start)) / 1000))
  const veil = !cares.parte

  return createPortal(
    <div className={styles.layer} data-finishing={finishing || undefined} aria-hidden="true">
      {veil && <div className={styles.veil} />}

      {run.ind === 'giro' && veil && (
        <div className={styles.center}>
          <span className={`ld-spin ${styles.bigSpin}`} />
          {cares.texto && <span className={styles.centerLabel}>Carregando a página</span>}
        </div>
      )}

      {run.ind === 'topo' && (
        <>
          <div className={styles.top}>
            <div className={styles.topFill} style={{ transform: `scaleX(${p})` }} />
          </div>
          {cares.texto && <p className={styles.topLabel}>Carregando a página</p>}
        </>
      )}

      {run.ind === 'porcento' && (
        <div className={`${styles.panel} ${veil ? styles.panelCenter : ''}`}>
          {cares.texto && (
            <p className={styles.panelHead}>
              <span>Carregando a página</span>
              <span>{finishing ? 'Pronto' : `faltam ${left} s`}</span>
            </p>
          )}
          <p className={styles.percent}>
            {Math.round(p * 100)}
            <span>%</span>
          </p>
          <div className={styles.track}>
            <div className={styles.fill} style={{ transform: `scaleX(${p})` }} />
          </div>
          {cares.texto && !veil && <p className={styles.panelNote}>Pode continuar lendo. A página avisa quando terminar.</p>}
        </div>
      )}
    </div>,
    document.body,
  )
}
