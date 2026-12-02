import { useRef } from 'react'
import styles from './sheet.module.css'

/*
 * O puxador na borda direita da folha. Como a folha fica no meio da mesa, ela
 * cede dos dois lados: cada passo do ponteiro vale por dois na largura.
 */
export default function Handle({ sheet }) {
  const grab = useRef(null)

  function onPointerDown(event) {
    if (event.button) return
    event.currentTarget.setPointerCapture(event.pointerId)
    sheet.stop()
    sheet.holdPlace()
    sheet.setMoving(true)
    grab.current = { x: event.clientX, width: sheet.shown }
  }

  function onPointerMove(event) {
    if (!grab.current) return
    sheet.resizeTo(grab.current.width + (event.clientX - grab.current.x) * 2)
  }

  function release() {
    if (!grab.current) return
    grab.current = null
    sheet.setMoving(false)
  }

  function onKeyDown(event) {
    const now = sheet.shown
    const next = {
      ArrowLeft: now - 20,
      ArrowDown: now - 20,
      ArrowRight: now + 20,
      ArrowUp: now + 20,
      PageDown: now - 120,
      PageUp: now + 120,
      Home: sheet.min,
      End: sheet.room,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    sheet.holdPlace()
    sheet.resizeTo(next)
  }

  return (
    <div className={styles.rail}>
      <div
        className={styles.handle}
        role="slider"
        tabIndex={0}
        aria-label="Largura da folha"
        aria-valuemin={sheet.min}
        aria-valuemax={Math.max(sheet.room, sheet.width)}
        aria-valuenow={sheet.width}
        aria-valuetext={`${sheet.width} px, ${sheet.device.name}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
        onKeyDown={onKeyDown}
      >
        <span className={styles.grip} aria-hidden="true" />
      </div>
    </div>
  )
}
