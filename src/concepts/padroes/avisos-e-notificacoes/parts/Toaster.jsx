import { useEffect, useRef, useState } from 'react'
import Alert from './Alert.jsx'
import styles from './parts.module.css'

/*
 * Os avisos que passam, empilhados no canto da tela.
 *
 * A região é anunciada aos leitores de tela com educação (sem interromper o
 * que estão lendo). Cada aviso tem fechar e, se tiver tempo, o tempo pausa
 * enquanto o mouse ou o foco do teclado estão nele: é o mínimo para alguém
 * conseguir ler.
 */
export default function Toaster({ toasts, onDismiss }) {
  return (
    <div className={styles.toaster} role="status" aria-live="polite" aria-label="Avisos">
      {toasts.map((t) => (
        <Toast key={t.id} toast={t} onDismiss={() => onDismiss(t.id)} />
      ))}
    </div>
  )
}

function Toast({ toast, onDismiss }) {
  const { duration } = toast
  const [paused, setPaused] = useState(false)
  const remaining = useRef(duration)
  const startedAt = useRef(0)

  // O relógio do aviso: corre quando não está pausado e guarda o que falta.
  useEffect(() => {
    if (!duration || paused) return
    startedAt.current = performance.now()
    const id = setTimeout(onDismiss, remaining.current)
    return () => {
      clearTimeout(id)
      remaining.current -= performance.now() - startedAt.current
    }
  }, [duration, paused, onDismiss])

  return (
    <div
      className={styles.toastWrap}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Alert
        variant="toast"
        tone={toast.tone}
        title={toast.title}
        text={toast.text}
        action={toast.action}
        onAction={onDismiss}
        onClose={onDismiss}
      >
        {duration && (
          <span
            className={styles.timer}
            data-paused={paused}
            style={{ '--nn-duration': `${duration}ms` }}
            aria-hidden="true"
          />
        )}
      </Alert>
    </div>
  )
}
