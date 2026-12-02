import { KINDS, MESSAGES } from '../data.js'
import styles from './parts.module.css'

/*
 * Um estado vazio desta página.
 *
 * Na voz que orienta, ele tem as peças que a pesquisa pede: o zero grande
 * (a marca da tela), o que aconteceu, o porquê e uma ação. Atrás, o contorno
 * tracejado do conteúdo que faltou, no formato do bloco.
 *
 * Na voz muda, só "Nenhum item." num espaço em branco: o vazio que parece
 * defeito.
 */
export default function Empty({ kind, mute, thing, ghosts, onAction }) {
  if (mute) {
    return (
      <div className={styles.mute}>
        <p>Nenhum item.</p>
      </div>
    )
  }

  const k = KINDS.find((x) => x.id === kind)
  const m = MESSAGES[kind]

  return (
    <div className={styles.empty} data-kind={kind}>
      <div className={styles.ghosts} aria-hidden="true" style={{ '--ghosts': ghosts }}>
        {Array.from({ length: ghosts }, (_, i) => (
          <span key={i} className={styles.ghost} />
        ))}
      </div>
      <div className={styles.message}>
        <p className={styles.zero} aria-hidden="true">
          <span className={styles.digit}>0</span>
          <span className={styles.zeroCap}>{k.zero}</span>
        </p>
        <h3 className={styles.emptyTitle}>{m.title(thing)}</h3>
        <p className={styles.why}>{m.why}</p>
        <button type="button" className="ev-action" onClick={onAction}>
          {m.action}
        </button>
      </div>
    </div>
  )
}
