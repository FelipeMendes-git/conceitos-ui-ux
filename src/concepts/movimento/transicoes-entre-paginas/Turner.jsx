import { SHEETS, STYLES, findStyle } from './data.js'
import styles from './turner.module.css'

/*
 * Miniatura de um jeito de virar: duas páginas pequenas (a que sai, na cor
 * clara, e a que entra, na cor de destaque) fazendo a troca em laço. Usada
 * no laboratório e nos cartões da folha 2. É enfeite: o nome vem ao lado.
 */
export function Glyph({ kind, className = '' }) {
  return (
    <span className={`${styles.glyph} ${className}`} data-kind={kind} aria-hidden="true">
      <span className={styles.glyphOld}>
        <i />
      </span>
      <span className={styles.glyphNew}>
        <i />
      </span>
      <span className={styles.glyphBridge} />
    </span>
  )
}

/*
 * O pé de cada folha: o laboratório (como virar a página) e os links para a
 * folha anterior e a próxima. É o único controle da tela, e fica embaixo:
 * vira-se a página depois de lê-la.
 */
export default function Turner({ sheet, style, onStyle, onTurn }) {
  const previous = sheet > 0 ? sheet - 1 : null
  const next = sheet < SHEETS.length - 1 ? sheet + 1 : null
  const current = findStyle(style)

  function go(event, to) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    onTurn(to, { trigger: event.currentTarget })
  }

  return (
    <nav className={styles.turner} aria-label="Folhas desta tela">
      <div className={styles.lab}>
        <p className={styles.labLabel} id={`virar-${sheet}`}>
          Como virar a página
        </p>
        <div className={styles.options} role="group" aria-labelledby={`virar-${sheet}`}>
          {STYLES.map((s) => (
            <button
              key={s.id}
              type="button"
              className={styles.option}
              aria-pressed={s.id === style}
              onClick={() => onStyle(s.id)}
            >
              <Glyph kind={s.id} className={styles.optionGlyph} />
              <span>{s.name}</span>
            </button>
          ))}
        </div>
        <p className={styles.says} aria-live="polite">
          <strong>{current.name}.</strong> {current.says}
        </p>
      </div>

      <div className={styles.links}>
        {previous !== null && (
          <a href={`#folha-${previous + 1}`} className={styles.previous} onClick={(e) => go(e, previous)}>
            <span className={styles.linkLabel}>Folha anterior</span>
            <span className={styles.linkTitle} data-tp-title>
              {SHEETS[previous].title}
            </span>
          </a>
        )}
        {next !== null && (
          <a href={`#folha-${next + 1}`} className={styles.next} onClick={(e) => go(e, next)}>
            <span className={styles.linkLabel}>
              Virar para a folha {String(next + 1).padStart(2, '0')}
            </span>
            <span className={styles.linkTitle} data-tp-title>
              {SHEETS[next].title}
            </span>
            <span className={styles.arrow} aria-hidden="true" />
          </a>
        )}
      </div>

      <p className={styles.count}>
        <span className={styles.rail} aria-hidden="true">
          {SHEETS.map((s, i) => (
            <span key={s.id} data-folha={i + 1} data-on={i <= sheet || undefined} />
          ))}
        </span>
        Folha {sheet + 1} de {SHEETS.length}
      </p>
    </nav>
  )
}
