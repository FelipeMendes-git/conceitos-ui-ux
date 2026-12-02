import { TONES } from '../data.js'
import styles from './parts.module.css'

/*
 * Um aviso desta página. A mesma peça serve aos três formatos que falam
 * (o que passa, a faixa e o no lugar); muda só onde ela fica e o tamanho.
 *
 * O tom vem sempre em três sinais juntos: a cor, o símbolo na pastilha e a
 * palavra ("Atenção"). Assim ninguém depende de enxergar cor.
 *
 * "pins" liga os números da anatomia (bloco 02) a cada peça.
 */
export default function Alert({ variant = 'inline', tone, title, text, action, onAction, onClose, pins, children }) {
  const t = TONES[tone]
  return (
    <div className={styles.alert} data-variant={variant} data-tone={tone}>
      <span className={styles.mark} aria-hidden="true">
        {t.mark}
        {pins && <Pin n={1} />}
      </span>
      <div className={styles.body}>
        <p className={styles.toneWord}>
          {t.word}
          {title && <span className="sr-only">: </span>}
        </p>
        {title && (
          <p className={styles.alertTitle}>
            {title}
            {pins && <Pin n={2} />}
          </p>
        )}
        {text && <p className={styles.alertText}>{text}</p>}
        {action && (
          <button type="button" className={styles.alertAction} onClick={onAction}>
            {action}
            {pins && <Pin n={3} />}
          </button>
        )}
      </div>
      {onClose && (
        <button type="button" className={styles.close} onClick={onClose} aria-label="Fechar aviso">
          <span aria-hidden="true">×</span>
          {pins && <Pin n={4} />}
        </button>
      )}
      {children}
    </div>
  )
}

export function Pin({ n }) {
  return (
    <span className={styles.pin} aria-hidden="true">
      {n}
    </span>
  )
}
