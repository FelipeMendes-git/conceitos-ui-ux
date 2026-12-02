import { useEffect, useState } from 'react'
import { TOOLS } from './data.js'
import { describe } from './hierarchy.js'
import styles from './dock.module.css'

/*
 * A barra do laboratório. Fica presa ao pé da janela em toda a página e é a
 * única peça que não obedece a ele: com tudo igual ou tudo gritando, o
 * caminho de volta continua fácil de achar.
 *
 * Em áreas estreitas ela recolhe as ferramentas. Começa aberta, para ser
 * vista, e se fecha sozinha na primeira rolagem.
 */
export default function Dock({ lab }) {
  const [open, setOpen] = useState(true)
  const allOff = lab.off.length === TOOLS.length
  const active = TOOLS.length - lab.off.length

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.4) return
      setOpen(false)
      window.removeEventListener('scroll', onScroll)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={styles.dock} data-hv-control data-open={open} role="group" aria-label="Laboratório da página">
      <div className={styles.inner}>
        <p className={styles.status} aria-live="polite">
          {describe(lab)}
        </p>

        <div className={styles.row}>
          <div id="hv-ferramentas" className={styles.tools}>
            {TOOLS.map((tool) => (
              <button
                key={tool.id}
                type="button"
                role="switch"
                aria-checked={!lab.off.includes(tool.id)}
                className={styles.switch}
                onClick={() => lab.toggleTool(tool.id)}
              >
                <span className={styles.track} aria-hidden="true" />
                {tool.name}
              </button>
            ))}
            <button type="button" className={styles.button} onClick={lab.toggleAll}>
              {allOff ? 'Religar tudo' : 'Desligar tudo'}
            </button>
            <button type="button" className={styles.button} aria-pressed={lab.shout} onClick={lab.toggleShout}>
              Tudo grita
            </button>
          </div>

          <div className={styles.views}>
            <button
              type="button"
              className={`${styles.button} ${styles.more}`}
              aria-expanded={open}
              aria-controls="hv-ferramentas"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? 'Recolher' : `Ferramentas ${active}/4`}
            </button>
            <button type="button" className={styles.button} aria-pressed={lab.gaze} onClick={lab.toggleGaze}>
              Ordem do olhar
            </button>
            <button type="button" className={styles.button} aria-pressed={lab.squint > 0} onClick={lab.toggleSquint}>
              {lab.squint ? `Abrir (${lab.squint})` : 'Olho apertado'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
