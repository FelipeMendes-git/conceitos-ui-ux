import { useEffect, useRef, useState } from 'react'
import { CURVES } from './data.js'
import CurveGraph, { placeDot } from './parts/CurveGraph.jsx'
import useLoop from './parts/useLoop.js'
import { useRhythm } from './rhythm.js'
import styles from './switch.module.css'

/*
 * O seletor de ritmo, fixo no canto da tela: mostra a curva da página (com o
 * ponto correndo nela) e abre a lista das cinco. Fica sempre à mão para a
 * troca acontecer com qualquer parte da página à vista.
 */
export default function Switch() {
  const { curve, item, choose, still } = useRhythm()
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const buttonRef = useRef(null)
  const dot = useRef(null)

  useLoop(rootRef, {
    curve,
    run: 900,
    hold: 450,
    still,
    onFrame: (_, t, p) => placeDot(dot.current, t, p),
  })

  // Fecha com Esc (devolvendo o foco ao botão) e com clique fora.
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    const onClick = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onClick)
    }
  }, [open])

  return (
    <div ref={rootRef} className={styles.switch} data-open={open || undefined}>
      <div id="ritmo-opcoes" className={styles.panel} hidden={!open}>
        <p className={styles.panelTitle}>Ritmo da página</p>
        <ul className={styles.options}>
          {CURVES.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                className={styles.option}
                aria-pressed={c.id === curve}
                onClick={() => choose(c.id)}
              >
                <span className={styles.optionName}>{c.name}</span>
                <span className={styles.optionKind}>{c.kind}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <button
        ref={buttonRef}
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="ritmo-opcoes"
        onClick={() => setOpen((o) => !o)}
      >
        <CurveGraph ref={dot} curves={curve} grid={false} className={styles.mini} />
        <span className={styles.label}>
          <span className={styles.small}>Ritmo</span>
          <span className={styles.name}>{item.name}</span>
        </span>
      </button>
    </div>
  )
}
