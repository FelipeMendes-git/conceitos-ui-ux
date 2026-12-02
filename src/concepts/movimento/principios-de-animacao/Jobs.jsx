import { useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { JOBS } from './data.js'
import { useMotion } from './motion.js'
import Block from './parts/Block.jsx'
import styles from './jobs.module.css'

const TONES = ['orange', 'blue', 'green', 'yellow']
const [FEEDBACK, ORIENT, CONTINUITY, ATTENTION] = JOBS

/*
 * "Os quatro trabalhos": os cartões fazem o que explicam.
 *
 *   abrir um cartão   ele cresce do lugar onde estava (orientação)
 *   apertar Entendi   o botão afunda e mostra o sinal (retorno)
 *   depois            um ponto voa em curva até o contador (continuidade)
 *   ao chegar         o contador dá um pulo (atenção)
 *
 * Cada passo conta ao aviso do pé da janela o que fez. Com a página parada,
 * tudo muda de uma vez e ninguém avisa nada.
 */
export default function Jobs({ index }) {
  const { mode, times, report } = useMotion()
  const [open, setOpen] = useState(null)
  // Marcado no botão (na hora) e contado no contador (quando o ponto chega).
  const [marked, setMarked] = useState([])
  const [counted, setCounted] = useState([])
  const [bump, setBump] = useState(0)
  const counterRef = useRef(null)

  function toggle(id) {
    const change = () => flushSync(() => setOpen((current) => (current === id ? null : id)))
    if (mode !== 'parada' && document.startViewTransition) {
      document.startViewTransition(change)
      report(ORIENT, ORIENT.report)
    } else {
      change()
    }
  }

  function mark(job, button) {
    if (marked.includes(job.id)) return
    setMarked((list) => [...list, job.id])
    report(FEEDBACK, FEEDBACK.report)

    const land = () => {
      setCounted((list) => [...list, job.id])
      setBump((n) => n + 1)
      if (mode !== 'parada') report(ATTENTION, ATTENTION.report)
    }

    if (mode === 'parada' || !counterRef.current) {
      land()
      return
    }

    // O ponto sai do botão e faz uma curva até o contador, logo depois do
    // sinal de retorno: uma coisa de cada vez.
    window.setTimeout(() => fly(job, button, land), times.mid)
  }

  function fly(job, button, land) {
    const from = button.getBoundingClientRect()
    const to = counterRef.current.getBoundingClientRect()
    const x0 = from.left + from.width / 2
    const y0 = from.top + from.height / 2
    const dx = to.left + to.width / 2 - x0
    const dy = to.top + to.height / 2 - y0
    const lift = Math.min(-80, dy * 0.4 - 60)

    const dot = document.createElement('span')
    dot.className = styles.flyer
    dot.style.left = `${x0}px`
    dot.style.top = `${y0}px`
    dot.style.background = `var(--pa-${TONES[JOBS.indexOf(job)]})`
    document.body.appendChild(dot)

    const loops = mode === 'enfeite' ? ' rotate(720deg)' : ''
    const flight = dot.animate(
      [
        { transform: 'translate(-50%, -50%) scale(0.6)' },
        { transform: `translate(calc(-50% + ${dx * 0.5}px), calc(-50% + ${dy * 0.5 + lift}px)) scale(1.2)`, offset: 0.5 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.8)${loops}` },
      ],
      { duration: times.slow * 1.3, easing: mode === 'enfeite' ? 'ease-in-out' : 'cubic-bezier(0.3, 0, 0.3, 1)' },
    )
    report(CONTINUITY, CONTINUITY.report)
    flight.onfinish = () => {
      dot.remove()
      land()
    }
  }

  const count = counted.length

  return (
    <Block
      id="quatro-trabalhos"
      index={index}
      title="Os quatro trabalhos"
      lede="Abra um cartão e marque que entendeu. Cada coisa que se mexe no caminho é um dos trabalhos."
      aside={
        <p className={styles.counter} aria-live="polite">
          <span ref={counterRef} key={bump} className={styles.count} data-bump={bump > 0 || undefined}>
            {count}
          </span>{' '}
          de 4 marcados
          <span className={styles.pips} aria-hidden="true">
            {JOBS.map((job, i) => (
              <span
                key={job.id}
                data-on={counted.includes(job.id) || undefined}
                style={{ '--tone': `var(--pa-${TONES[i]})` }}
              />
            ))}
          </span>
        </p>
      }
    >
      <ul className={styles.cards}>
        {JOBS.map((job, i) => {
          const isOpen = open === job.id
          const isMarked = marked.includes(job.id)
          return (
            <li
              key={job.id}
              className={styles.card}
              data-open={isOpen || undefined}
              style={{ '--tone': `var(--pa-${TONES[i]})`, '--i': i, viewTransitionName: `pa-card-${job.id}` }}
            >
              <h3 className={styles.cardHead}>
                <button
                  type="button"
                  className={styles.toggle}
                  aria-expanded={isOpen}
                  aria-controls={`pa-card-${job.id}`}
                  onClick={() => toggle(job.id)}
                >
                  <span className={styles.name}>
                    {job.name}
                    {isMarked && <span className={styles.done}> · marcado</span>}
                  </span>
                  <span className={styles.question}>{job.question}</span>
                  <span className={styles.plus} aria-hidden="true" />
                </button>
              </h3>

              <div id={`pa-card-${job.id}`} className={styles.detail} hidden={!isOpen}>
                <p className={styles.text}>{job.text}</p>
                <p className={styles.where}>
                  <strong>Num site:</strong> {job.where}
                </p>
                <button
                  type="button"
                  className={styles.mark}
                  data-marked={isMarked || undefined}
                  disabled={isMarked}
                  onClick={(e) => mark(job, e.currentTarget)}
                >
                  <svg viewBox="0 0 24 24" className={styles.check} aria-hidden="true">
                    <path d="M4 12.5l5 5L20 6" />
                  </svg>
                  {isMarked ? 'Marcado' : 'Entendi'}
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </Block>
  )
}
