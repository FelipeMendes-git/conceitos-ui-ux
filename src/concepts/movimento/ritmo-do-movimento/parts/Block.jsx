import { useEffect, useLayoutEffect, useRef } from 'react'
import { enter, inView, useRhythm } from '../rhythm.js'
import styles from './block.module.css'

/*
 * Um bloco da página. O título entra palavra por palavra, com a curva que o
 * laboratório escolheu; depois a frase e o conteúdo. Quando o ritmo muda, os
 * blocos à vista entram de novo, para a diferença aparecer na hora.
 *
 * O número fica numa régua de compasso: o traço cresce da esquerda para a
 * direita com a mesma curva.
 */
export default function Block({ id, index, title, lede, children, className = '' }) {
  const { curve, round, still } = useRhythm()
  const ref = useRef(null)
  const seen = useRef(false)

  // Até chegar à tela, o bloco espera escondido (só com movimento ligado).
  useLayoutEffect(() => {
    if (!still && 'IntersectionObserver' in window) ref.current.dataset.wait = ''
  }, [still])

  // A entrada: palavras do título uma a uma, depois a frase e o conteúdo.
  function play() {
    const node = ref.current
    delete node.dataset.wait
    const words = node.querySelectorAll(`.${styles.word}`)
    words.forEach((w, i) => enter(w, { curve, from: { transform: 'translateX(-1.2em)', opacity: 0 }, delay: i * 70 }))
    enter(node.querySelector(`.${styles.rule}`), { curve, from: { transform: 'scaleX(0)', opacity: 1 } })
    enter(node.querySelector(`.${styles.lede}`), { curve, from: { transform: 'translateY(1rem)', opacity: 0 }, delay: 160 })
    enter(node.querySelector(`.${styles.body}`), { curve, from: { opacity: 0 }, delay: 260 })
    // As peças marcadas com data-beat (pistas, cartões, itens) entram uma a
    // uma, em compasso.
    node.querySelectorAll('[data-beat]').forEach((beat, i) =>
      enter(beat, { curve, from: { transform: 'translateY(3rem)', opacity: 0 }, delay: 300 + i * 80 }),
    )
  }

  const playRef = useRef(play)
  playRef.current = play

  useEffect(() => {
    const node = ref.current
    if (still || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          seen.current = true
          playRef.current()
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [still])

  // Ritmo novo: os blocos à vista entram de novo.
  useEffect(() => {
    if (round === 0 || still || !seen.current || !inView(ref.current)) return
    playRef.current()
  }, [round, still])

  return (
    <section ref={ref} id={id} className={`${styles.block} ${className}`} aria-labelledby={`${id}-titulo`}>
      <div className={styles.measure} aria-hidden="true">
        <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
        <span className={styles.rule} />
      </div>
      <h2 id={`${id}-titulo`} className={styles.title}>
        {title.split(' ').map((word, i) => (
          <span key={i}>
            <span className={styles.word}>{word}</span>{' '}
          </span>
        ))}
      </h2>
      {lede && <p className={styles.lede}>{lede}</p>}
      <div className={styles.body}>{children}</div>
    </section>
  )
}
