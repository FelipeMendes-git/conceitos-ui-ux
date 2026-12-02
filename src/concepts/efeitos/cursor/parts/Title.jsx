import { useEffect, useRef } from 'react'
import styles from './title.module.css'

const WORDS = ['Cursor', 'e efeitos', 'de mouse']
const REACH = 280 // até onde, em pixels, uma letra sente o cursor

/*
 * O título que sente o cursor: cada letra afina e acende em limão conforme a
 * mão chega perto, e volta ao peso cheio quando ela se afasta.
 *
 * A letra é variável (o peso vai de 300 a 800 sem trocar de arquivo), então a
 * mudança é contínua. O título começa no peso mais gordo, o mais largo: ao
 * afinar, ele só encolhe, e as linhas nunca quebram em outro lugar.
 *
 * O cabeçalho da moldura comum continua na página para leitores de tela; este
 * desenho fica escondido deles.
 */
export default function Title({ reducedMotion }) {
  const ref = useRef(null)

  useEffect(() => {
    const letters = [...ref.current.querySelectorAll('[data-letter]')]
    const near = letters.map(() => 0)
    const hand = { x: -1e4, y: -1e4 }
    let frame = 0

    function step() {
      frame = 0
      let moving = false
      letters.forEach((el, i) => {
        const b = el.getBoundingClientRect()
        const d = Math.hypot(hand.x - (b.left + b.width / 2), hand.y - (b.top + b.height / 2))
        const goal = Math.max(0, 1 - d / REACH)
        const next = reducedMotion ? goal : near[i] + (goal - near[i]) * 0.18
        if (Math.abs(next - near[i]) > 0.002) moving = true
        near[i] = Math.abs(next - goal) < 0.002 ? goal : next
        el.style.setProperty('--near', near[i].toFixed(3))
      })
      if (moving) frame = requestAnimationFrame(step)
    }

    function onMove(e) {
      hand.x = e.clientX
      hand.y = e.clientY
      if (!frame) frame = requestAnimationFrame(step)
    }

    function onLeave() {
      hand.x = hand.y = -1e4
      if (!frame) frame = requestAnimationFrame(step)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [reducedMotion])

  return (
    <p ref={ref} className={styles.title} aria-hidden="true">
      {WORDS.map((word, w) => (
        <span key={w} className={styles.line}>
          {[...word].map((ch, i) =>
            ch === ' ' ? (
              ' '
            ) : (
              <span key={i} data-letter="" className={styles.letter}>
                {ch}
              </span>
            ),
          )}
        </span>
      ))}
    </p>
  )
}
