import { useEffect, useState } from 'react'
import { wrap } from '../color.js'
import { SECTIONS } from '../data.js'
import Wheel from './Wheel.jsx'
import styles from './dock.module.css'

/*
 * A bússola do canto: um círculo pequeno com o ponteiro na fatia da seção que
 * está na tela. Rolando a página, o ponteiro dá a volta. Clicar leva de volta
 * à abertura.
 */
export default function Dock({ lab }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const sections = [...document.querySelectorAll('[data-cc-index]')]
    // A seção "na tela" é a que cruza uma linha a 40% da altura da janela.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(Number(entry.target.dataset.ccIndex))
        }
      },
      { rootMargin: '-40% 0px -59% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const title = current === 0 ? 'Abertura' : SECTIONS[current - 1].title
  const step = wrap(lab.base + current)

  return (
    <a
      href="#abertura"
      className={styles.dock}
      aria-label={`Seção ${current}, ${title}, cor ${lab.names[step]}. Voltar ao círculo da abertura`}
      title={`${title} · ${lab.names[step]}`}
    >
      <span className={styles.wheel}>
        <Wheel model={lab.model} base={step} highlight="matiz" />
      </span>
      <span className={styles.text} aria-hidden="true">
        <span className={styles.number}>{String(current).padStart(2, '0')}</span>
      </span>
    </a>
  )
}
