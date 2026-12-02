import { STOPS } from './data.js'
import { useMeter } from './meter.js'
import styles from './dock.module.css'

/*
 * O laboratório fica numa régua em pé, à direita, do começo ao fim da página:
 * o Respiro e a pintura mudam tudo, então precisam estar à mão em qualquer
 * seção. A régua tem medidas fixas. É a única coisa que não respira, para a
 * volta ser fácil mesmo no "Apertado".
 */
export default function Dock({ lab }) {
  const { empty, windows } = useMeter()
  const current = STOPS.find((s) => s.id === lab.stop)

  return (
    <div className={styles.dock} data-eb-dock="">
      <div className={styles.inner}>
        <div className={styles.breath} role="radiogroup" aria-labelledby="eb-respiro">
          <span id="eb-respiro" className={styles.legend}>
            Respiro
          </span>
          {STOPS.map((s) => (
            <label key={s.id} className={styles.stop}>
              <input
                type="radio"
                name="eb-respiro"
                value={s.id}
                checked={lab.stop === s.id}
                onChange={() => lab.chooseStop(s.id)}
                className={styles.radio}
              />
              {/* Duas barras que se afastam: o desenho da parada. */}
              <span className={styles.glyph} style={{ '--factor': s.factor }} aria-hidden="true" />
              <span className={styles.name}>{s.name}</span>
            </label>
          ))}
        </div>

        <button type="button" className={styles.paint} aria-pressed={lab.painted} onClick={lab.togglePaint}>
          <span className={styles.keys} aria-hidden="true" />
          Pintar o vazio
        </button>

        <p className={styles.meter}>
          <span className={styles.now}>{current.name}</span>
          <span>
            <b>{empty}%</b> <span className={styles.long}>da janela é</span> vazio
          </span>
          <span>
            <b>{windows.toLocaleString('pt-BR')}</b> janelas <span className={styles.long}>de altura</span>
          </span>
        </p>
      </div>
    </div>
  )
}
