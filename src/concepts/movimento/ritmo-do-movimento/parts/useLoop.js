import { useEffect, useRef } from 'react'
import { CURVE_FN } from '../curves.js'

/*
 * Um vaivém que não para: vai (run), espera (hold), volta, espera. A cada
 * quadro, chama onFrame com a direção (1 na ida, -1 na volta), o tempo da
 * viagem (0 a 1) e o caminho já passado pela curva.
 *
 * Só roda enquanto o elemento está à vista e o movimento está ligado; parado,
 * desenha uma vez, já na chegada.
 */
export default function useLoop(ref, { curve, run = 1100, hold = 500, still, onFrame }) {
  const frameRef = useRef(onFrame)
  frameRef.current = onFrame

  useEffect(() => {
    const fn = CURVE_FN[curve]
    if (still) {
      frameRef.current(1, 1, 1)
      return undefined
    }

    let frame = 0
    let start = null
    let visible = false
    const cycle = (run + hold) * 2

    const step = (now) => {
      if (start === null) start = now
      const at = (now - start) % cycle
      const half = at < run + hold
      const local = half ? at : at - run - hold
      const t = Math.min(1, local / run)
      frameRef.current(half ? 1 : -1, t, fn(t))
      frame = requestAnimationFrame(step)
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !visible) {
        visible = true
        start = null
        frame = requestAnimationFrame(step)
      } else if (!entry.isIntersecting && visible) {
        visible = false
        cancelAnimationFrame(frame)
      }
    })
    observer.observe(ref.current)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [ref, curve, run, hold, still])
}
