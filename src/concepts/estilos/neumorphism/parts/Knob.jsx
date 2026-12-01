import { useRef } from 'react'
import { LIGHT, directionName } from '../data.js'
import styles from './knob.module.css'

// 24 marcas em volta do botão; as oito das direções com nome são maiores.
const TICKS = Array.from({ length: 24 }, (_, i) => i * 15)

/*
 * O botão giratório da luz: a peça mais típica do estilo, e aqui ela de fato
 * controla a página. Arrastar gira a luz; para o teclado e o leitor de tela,
 * é um controle deslizante (setas, Page Up e Page Down, Home volta ao começo).
 * A marca acesa na borda aponta de onde vem a luz.
 */
export default function Knob({ angle, onChange, onCommit, labelledBy }) {
  const ref = useRef(null)

  function angleFrom(event) {
    const box = ref.current.getBoundingClientRect()
    const dx = event.clientX - (box.left + box.width / 2)
    const dy = event.clientY - (box.top + box.height / 2)
    // atan2 mede a partir da direita; somar 90° passa a medir a partir de cima.
    return (Math.atan2(dy, dx) * 180) / Math.PI + 90
  }

  function onPointerDown(event) {
    event.preventDefault()
    ref.current.focus()
    ref.current.setPointerCapture(event.pointerId)
    onChange(angleFrom(event))
  }

  function onPointerMove(event) {
    if (!ref.current.hasPointerCapture(event.pointerId)) return
    onChange(angleFrom(event))
  }

  function onPointerUp(event) {
    if (!ref.current.hasPointerCapture(event.pointerId)) return
    ref.current.releasePointerCapture(event.pointerId)
    onCommit(angleFrom(event))
  }

  function onKeyDown(event) {
    const moves = {
      ArrowRight: LIGHT.step,
      ArrowUp: LIGHT.step,
      ArrowLeft: -LIGHT.step,
      ArrowDown: -LIGHT.step,
      PageUp: LIGHT.bigStep,
      PageDown: -LIGHT.bigStep,
    }
    let next
    if (event.key in moves) next = angle + moves[event.key]
    else if (event.key === 'Home') next = LIGHT.start
    else return
    event.preventDefault()
    onChange(next)
    onCommit(next)
  }

  return (
    <div className={styles.well}>
      <div className={styles.ticks} aria-hidden="true">
        {TICKS.map((t) => (
          <span key={t} className={styles.tick} data-major={t % 45 === 0} style={{ '--t': `${t}deg` }} />
        ))}
      </div>
      <div
        ref={ref}
        className={styles.knob}
        role="slider"
        tabIndex={0}
        aria-labelledby={labelledBy}
        aria-valuemin={0}
        aria-valuemax={359}
        aria-valuenow={angle}
        aria-valuetext={`Luz vindo ${directionName(angle)}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        style={{ '--a': `${angle}deg` }}
      >
        <span className={styles.cap} aria-hidden="true" />
        <span className={styles.pointer} aria-hidden="true" />
      </div>
    </div>
  )
}
