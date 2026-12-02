import { MODES } from './data.js'
import { useMotion } from './motion.js'
import styles from './dock.module.css'

/*
 * O laboratório, fixo no pé da janela: os três jeitos de a página se mover e
 * o aviso do último movimento.
 *
 * A marca da opção escolhida desliza até a nova opção, com duas cópias
 * apagadas que chegam atrasadas: é um objeto só que mudou de lugar.
 */
export default function Dock() {
  const { mode, last, chooseMode } = useMotion()
  const index = MODES.findIndex((m) => m.id === mode)
  const idle = MODES[index].idle

  return (
    <div className={styles.dock}>
      <fieldset className={styles.modes} style={{ '--at': index }}>
        <legend className={styles.legend}>Esta página se move</legend>
        <span className={styles.thumb} data-ghost="2" aria-hidden="true" />
        <span className={styles.thumb} data-ghost="1" aria-hidden="true" />
        <span className={styles.thumb} aria-hidden="true" />
        {MODES.map((m) => (
          <label key={m.id} className={styles.mode}>
            <input
              type="radio"
              name="pa-modo"
              value={m.id}
              checked={mode === m.id}
              onChange={() => chooseMode(m.id)}
              className={styles.radio}
            />
            {m.name}
          </label>
        ))}
      </fieldset>

      {/* A chave muda a cada movimento: o aviso entra de novo, e o olho vai
          até ele. */}
      <p key={last?.at ?? mode} className={styles.ticker} data-job={last?.job}>
        {last ? (
          <>
            <strong className={styles.job}>{last.name}:</strong> {last.text}
          </>
        ) : (
          idle
        )}
      </p>
    </div>
  )
}
