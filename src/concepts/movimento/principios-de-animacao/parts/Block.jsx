import { useEffect, useRef, useState } from 'react'
import styles from './block.module.css'

// A cor de cada bloco gira entre as quatro cores dos trabalhos.
const COLORS = ['orange', 'blue', 'green', 'yellow']

/*
 * Um bloco da página. O número fica dentro de um círculo desenhado à mão, como
 * o quadro-chave de uma folha de animação: o círculo se desenha quando o
 * bloco chega à tela, e o título entra logo depois, uma coisa de cada vez.
 *
 * "aside" é o que fica ao lado do título (o contador dos cartões, por
 * exemplo).
 */
export default function Block({ id, index, title, lede, aside, children, className = '' }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  // Marca o bloco como visto na primeira vez que ele aparece; a partir daí,
  // o CSS faz a entrada.
  useEffect(() => {
    const node = ref.current
    if (!node || !('IntersectionObserver' in window)) {
      setSeen(true)
      return undefined
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -15% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={ref}
      id={id}
      data-seen={seen || undefined}
      className={`${styles.block} ${className}`}
      aria-labelledby={`${id}-titulo`}
      style={{ '--tone': `var(--pa-${COLORS[index % COLORS.length]})` }}
    >
      <div className={styles.head}>
        <span className={styles.number} aria-hidden="true">
          <svg viewBox="0 0 64 64" className={styles.ring}>
            <path d="M33 6c15 1 25 12 24 27-1 14-12 24-26 23C17 55 7 44 8 30 9 16 20 6 36 8" />
          </svg>
          {String(index + 1).padStart(2, '0')}
        </span>
        <h2 id={`${id}-titulo`} className={styles.title}>
          {title}
        </h2>
        {aside}
      </div>
      {lede && <p className={styles.lede}>{lede}</p>}
      <div className={styles.body}>{children}</div>
    </section>
  )
}
