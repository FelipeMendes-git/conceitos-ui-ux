import { useRef, useState } from 'react'
import { tween } from './curves.js'
import { SAME_TIME, TRIPS } from './data.js'
import Block from './parts/Block.jsx'
import { useRhythm } from './rhythm.js'
import styles from './distance.module.css'

/*
 * Longe demora mais: três peças andam trajetos de tamanhos diferentes, no
 * ritmo da página. Com o mesmo tempo para todas, a do trajeto longo parece
 * apressada e a do curto, arrastada; com o tempo pela distância, as três
 * parecem ter a mesma velocidade.
 */
export default function Distance({ index }) {
  const { curve, still } = useRhythm()
  const [byDistance, setByDistance] = useState(true)
  const [side, setSide] = useState(0)
  const pieces = useRef({})
  const stops = useRef([])

  function move() {
    const from = side
    const to = 1 - side
    setSide(to)
    stops.current.forEach((stop) => stop())
    stops.current = TRIPS.map((trip) =>
      tween({
        duration: still ? 0 : byDistance ? trip.ms : SAME_TIME,
        curve,
        onFrame(t, p) {
          pieces.current[trip.id]?.style.setProperty('--at', from + (to - from) * p)
        },
      }),
    )
  }

  return (
    <Block
      id="longe-demora-mais"
      index={index}
      title="Longe demora mais"
      lede="No mesmo tempo, o que anda muito parece apressado e o que anda pouco parece arrastado. O guia do Material Design pede mais tempo para trajetos longos e peças grandes."
    >
      <div className={styles.controls}>
        <div className={styles.toggle} role="group" aria-label="Quanto tempo cada peça leva">
          <button type="button" aria-pressed={!byDistance} onClick={() => setByDistance(false)}>
            Tudo em {SAME_TIME} ms
          </button>
          <button type="button" aria-pressed={byDistance} onClick={() => setByDistance(true)}>
            Tempo pela distância
          </button>
        </div>
        <button type="button" className={styles.go} onClick={move}>
          Mover as três
        </button>
      </div>

      <ul className={styles.trips}>
        {TRIPS.map((trip) => (
          <li key={trip.id} className={styles.trip} data-beat>
            <span className={styles.label}>
              {trip.label}
              <strong className={styles.ms}>{byDistance ? trip.ms : SAME_TIME} ms</strong>
            </span>
            <span className={styles.lane} style={{ '--share': trip.share }} aria-hidden="true">
              <span ref={(n) => (pieces.current[trip.id] = n)} className={styles.slot}>
                <span className={styles.piece} />
              </span>
            </span>
          </li>
        ))}
      </ul>
    </Block>
  )
}
