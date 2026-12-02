import { useEffect, useRef } from 'react'
import { CURVE_FN } from './curves.js'
import CurveGraph, { placeDot } from './parts/CurveGraph.jsx'
import useLoop from './parts/useLoop.js'
import { enter, useRhythm } from './rhythm.js'
import styles from './opening.module.css'

const LINES = ['Ritmo do', 'movimento']

// As marcas da régua: onze instantes iguais de tempo.
const TICKS = Array.from({ length: 11 }, (_, i) => i / 10)

/*
 * Abertura: o título sobe letra por letra no ritmo da página, e ao lado fica
 * a partitura do ritmo atual. O gráfico mostra a curva; embaixo, um disco faz
 * vaivém com ela, sobre uma régua em que cada marca é um instante igual de
 * tempo. Onde as marcas se juntam, o movimento está devagar.
 */
export default function Opening() {
  const { curve, item, round, still } = useRhythm()
  const titleRef = useRef(null)
  const scoreRef = useRef(null)
  const dotRef = useRef(null)
  const diskRef = useRef(null)

  // O título entra de novo a cada troca de ritmo.
  useEffect(() => {
    if (still) return
    titleRef.current.querySelectorAll(`.${styles.letter}`).forEach((letter, i) => {
      enter(letter, { curve, from: { transform: 'translateY(105%)', opacity: 1 }, delay: 120 + i * 38 })
    })
    // Só a troca importa aqui; a curva já chega junto com ela.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [round, still])

  useLoop(scoreRef, {
    curve,
    still,
    onFrame(direction, t, p) {
      placeDot(dotRef.current, t, p)
      const disk = diskRef.current
      if (disk) disk.style.setProperty('--at', direction > 0 ? p : 1 - p)
    },
  })

  const fn = CURVE_FN[curve]

  return (
    <header className={styles.opening}>
      <p className={styles.kicker}>Movimento</p>

      <p ref={titleRef} className={styles.title} aria-hidden="true">
        {LINES.map((line) => (
          <span key={line} className={styles.line}>
            {[...line].map((ch, i) => (
              <span key={i} className={styles.letter}>
                {ch === ' ' ? ' ' : ch}
              </span>
            ))}
          </span>
        ))}
      </p>

      <div className={styles.stage}>
        <div className={styles.intro}>
          <p className={styles.lede}>
            Um movimento parece natural ou de robô por um detalhe: como ele acelera e freia no caminho. Esta página
            inteira se move no ritmo que você escolher.
          </p>
          <p className={styles.hint}>
            Troque o ritmo no botão do canto da tela. O menu, os títulos e cada peça passam a se mover com ele.
          </p>
        </div>

        <figure ref={scoreRef} className={styles.score}>
          <div className={styles.scoreHead}>
            <span className={styles.scoreLabel}>Ritmo da página agora</span>
            <span className={styles.scoreName}>{item.name}</span>
          </div>

          <CurveGraph ref={dotRef} curves={curve} className={styles.graph} />
          <div className={styles.axes} aria-hidden="true">
            <span>tempo →</span>
            <span>caminho ↑</span>
          </div>

          <div className={styles.rail} aria-hidden="true">
            {TICKS.map((t) => (
              <span key={t} className={styles.tick} style={{ '--at': fn(t) }} />
            ))}
            <span ref={diskRef} className={styles.slot}>
              <span className={styles.disk} />
            </span>
          </div>

          <figcaption className={styles.caption}>
            Cada marca é um instante igual de tempo. Onde elas se juntam, o disco está devagar.
          </figcaption>
        </figure>
      </div>
    </header>
  )
}
