import { wrapHue } from '../harmony.js'
import styles from './ruler.module.css'

/*
 * A régua de matizes: o círculo de cores aberto numa linha reta, de 0 a 360
 * graus, com marcas a cada 30. Os pinos numerados mostram onde cada cor da
 * receita cai. É a peça própria desta tela: a receita vira distância medida.
 *
 * Com onBase, a régua é o controle da cor de partida (o pino 1).
 */

// O degradê da régua, uma parada a cada 30 graus, com claro e força iguais.
const SPECTRUM = `linear-gradient(90deg, ${Array.from(
  { length: 13 },
  (_, i) => `oklch(0.72 0.15 ${i * 30}) ${((i * 30) / 360) * 100}%`,
).join(', ')})`

const TICKS = Array.from({ length: 13 }, (_, i) => i * 30)

export default function Ruler({ hues, large = false, onBase, label }) {
  // Pinos na mesma posição (a monocromática) aparecem uma vez só.
  const pins = hues
    .map((h, i) => ({ h: wrapHue(h), n: i + 1 }))
    .filter((p, i, all) => all.findIndex((q) => q.h === p.h) === i)

  return (
    <div className={`${styles.ruler} ${large ? styles.large : ''}`}>
      <div className={styles.pins} aria-hidden="true">
        {pins.map((p) => (
          <span
            key={p.n}
            className={styles.pin}
            style={{ left: `${(p.h / 360) * 100}%`, '--pin': `var(--hm-c${p.n - 1})`, '--pin-on': `var(--hm-on${p.n - 1})` }}
          >
            {p.n}
          </span>
        ))}
      </div>

      <div className={styles.track} style={{ background: SPECTRUM }}>
        {onBase && (
          <input
            type="range"
            min="0"
            max="359"
            value={hues[0]}
            onChange={(e) => onBase(Number(e.target.value))}
            className={styles.input}
            aria-label={label}
            aria-valuetext={`${hues[0]} graus`}
          />
        )}
      </div>

      {large && (
        <div className={styles.ticks} aria-hidden="true">
          {TICKS.map((t) => (
            <span key={t} style={{ left: `${(t / 360) * 100}%` }} className={t % 90 ? styles.minor : styles.major}>
              {t % 90 ? '' : `${t}°`}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
