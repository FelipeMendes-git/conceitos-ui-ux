import { useEffect, useRef } from 'react'
import { tween } from './curves.js'
import { CURVES } from './data.js'
import Block from './parts/Block.jsx'
import CurveGraph, { placeDot } from './parts/CurveGraph.jsx'
import { useRhythm } from './rhythm.js'
import styles from './curves.module.css'

// O mesmo tempo para as cinco: só a curva muda.
const RACE_MS = 1000

/*
 * Mesmo tempo, cinco sensações: o laboratório. Cinco pistas, uma por curva,
 * correm juntas no mesmo tempo. A pista escolhida vira o ritmo da página
 * inteira.
 */
export default function Curves({ index }) {
  const { curve, choose, still } = useRhythm()
  const listRef = useRef(null)
  const runners = useRef({})
  const dots = useRef({})
  const stops = useRef([])

  function race() {
    stops.current.forEach((stop) => stop())
    stops.current = CURVES.map((c) =>
      tween({
        duration: still ? 0 : RACE_MS,
        curve: c.id,
        delay: 150,
        onFrame(t, p) {
          runners.current[c.id]?.style.setProperty('--at', p)
          placeDot(dots.current[c.id], t, p)
        },
      }),
    )
  }

  // A primeira corrida acontece quando as pistas aparecem.
  useEffect(() => {
    const node = listRef.current
    if (!('IntersectionObserver' in window)) {
      race()
      return undefined
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          race()
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -25% 0px' },
    )
    observer.observe(node)
    return () => {
      observer.disconnect()
      stops.current.forEach((stop) => stop())
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <Block
      id="cinco-curvas"
      index={index}
      title="Mesmo tempo, cinco sensações"
      lede="Nada no mundo começa ou para de uma vez; o desenho animado chamava isso de acelerar e frear. As cinco pistas correm no mesmo tempo. Escolha uma, e a página inteira passa a se mover com ela."
    >
      <div className={styles.bar}>
        <button type="button" className={styles.race} onClick={race}>
          Correr as cinco de novo
        </button>
      </div>

      <ul ref={listRef} className={styles.lanes}>
        {CURVES.map((c) => {
          const active = c.id === curve
          return (
            <li key={c.id} data-beat className={styles.lane} data-active={active || undefined}>
              <CurveGraph ref={(n) => (dots.current[c.id] = n)} curves={c.id} grid={false} className={styles.graph} />
              <div className={styles.text}>
                <h3 className={styles.name}>{c.name}</h3>
                <p className={styles.kind}>{c.kind}</p>
                <p className={styles.says}>{c.says}</p>
              </div>
              <div className={styles.track} aria-hidden="true">
                <span ref={(n) => (runners.current[c.id] = n)} className={styles.slot}>
                  <span className={styles.runner} />
                </span>
              </div>
              <button
                type="button"
                className={styles.use}
                aria-pressed={active}
                onClick={() => {
                  choose(c.id)
                  race()
                }}
              >
                {active ? 'Ritmo da página' : 'Usar na página'}
                <span className="sr-only">: {c.name}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </Block>
  )
}
