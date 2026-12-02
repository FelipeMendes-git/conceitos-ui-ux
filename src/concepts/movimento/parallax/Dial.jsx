import { LEVELS } from './data.js'
import { useDepth } from './depth.js'
import styles from './dial.module.css'

/*
 * O seletor de profundidade, fixo no canto da tela, para a troca acontecer
 * com qualquer parte da página à vista. Cada dose tem um desenho de três
 * tiras: alinhadas (plano), um pouco desencontradas (sutil) ou muito
 * (exagerado). O seletor não tem camadas: é controle, e controle fica parado.
 */
export default function Dial() {
  const { level, show, choose, toggleShow } = useDepth()

  return (
    <div className={styles.dial} role="group" aria-labelledby="px-dial-titulo">
      <p id="px-dial-titulo" className={styles.title}>
        Profundidade
      </p>
      <div className={styles.levels}>
        {LEVELS.map((l) => (
          <button
            key={l.id}
            type="button"
            className={styles.level}
            aria-pressed={l.id === level}
            onClick={() => choose(l.id)}
          >
            <span className={styles.glyph} style={{ '--k': l.k }} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            {l.name}
          </button>
        ))}
      </div>
      <button type="button" className={styles.show} aria-pressed={show} onClick={toggleShow}>
        <span className={styles.check} aria-hidden="true" />
        Ver as camadas
      </button>
    </div>
  )
}
