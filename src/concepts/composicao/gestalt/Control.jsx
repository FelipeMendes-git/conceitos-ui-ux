import { useEffect, useRef, useState } from 'react'
import { PRINCIPLES } from './data.js'
import { describe } from './gestalt.js'
import styles from './control.module.css'

/*
 * O laboratório, no canto da janela: um botão que desliga e religa tudo e um
 * anel feito de seis arcos, um por princípio. Arco apagado é princípio
 * desligado, e mesmo com um buraco o olho ainda vê um círculo.
 *
 * O anel abre a lista. Em janela larga ela começa aberta, no vazio deixado
 * pela abertura, e se fecha sozinha quando a pessoa começa a ler.
 *
 * É a única peça que não obedece ao laboratório.
 */
export default function Control({ lab }) {
  const [open, setOpen] = useState(() => window.matchMedia('(min-width: 1200px) and (min-height: 780px)').matches)
  const ring = useRef(null)
  const on = PRINCIPLES.length - lab.off.length

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.3) return
      setOpen(false)
      window.removeEventListener('scroll', onScroll)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Esc fecha a lista e devolve o foco ao anel, que continua na tela.
  const onKeyDown = (event) => {
    if (event.key !== 'Escape' || !open) return
    setOpen(false)
    ring.current.focus()
  }

  return (
    <div
      className={styles.control}
      data-ge-control
      role="group"
      aria-label="Laboratório da página"
      onKeyDown={onKeyDown}
    >
      <div className={styles.bar}>
        <button type="button" className={styles.all} onClick={lab.toggleAll}>
          {lab.off.length ? 'Religar tudo' : 'Desligar tudo'}
        </button>
        <button
          ref={ring}
          type="button"
          className={styles.ring}
          aria-expanded={open}
          aria-controls="ge-principios"
          aria-label={`Escolher princípios, ${on} de 6 ligados`}
          onClick={() => setOpen((o) => !o)}
        >
          <svg viewBox="0 0 64 64" aria-hidden="true">
            {PRINCIPLES.map((p, i) => (
              <circle
                key={p.id}
                className={styles.arc}
                data-off={lab.off.includes(p.id) || undefined}
                cx="32"
                cy="32"
                r="25"
                pathLength="360"
                transform={`rotate(${i * 60 - 84} 32 32)`}
              />
            ))}
            <text x="32" y="39.5" textAnchor="middle">
              {on}
            </text>
          </svg>
        </button>
      </div>

      <div id="ge-principios" className={styles.panel} hidden={!open}>
        {/* O texto muda de frase em frase; quem ouve recebe pelo aviso abaixo,
            que existe mesmo com a lista fechada. */}
        <p className={styles.status} aria-hidden="true">
          {describe(lab)}
        </p>
        {PRINCIPLES.map((p) => (
          <button
            key={p.id}
            type="button"
            role="switch"
            aria-checked={!lab.off.includes(p.id)}
            className={styles.switch}
            onClick={() => lab.toggle(p.id)}
          >
            {p.name}
            <span className={styles.bars} aria-hidden="true" />
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {lab.off.length ? describe(lab) : ''}
      </p>
    </div>
  )
}
