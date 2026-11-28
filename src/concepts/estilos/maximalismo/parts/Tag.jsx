import { useEffect, useRef, useState } from 'react'
import styles from './tag.module.css'

/*
 * Etiqueta de preço: cartão com furo e barbante, pendurada numa peça.
 *
 * Não é enfeite: cada etiqueta carrega um número de verdade da própria
 * página (quantas tintas, quantas letras, quantas estampas). O texto é lido
 * por leitores de tela como qualquer outro.
 *
 * Com a camada de movimento ligada, a etiqueta balança quando aparece na
 * janela (e não ao carregar a página, quando as de baixo ainda estão fora de
 * vista) e de novo quando o ponteiro passa por ela.
 *
 * Props:
 *   value   o número em destaque
 *   label   o que o número mede
 *   tilt    inclinação de repouso, em graus (cada etiqueta pende de um jeito)
 *   delay   atraso do balanço, para as etiquetas não balançarem em coro
 */
export default function Tag({ value, label, tilt = 4, delay = 0, className = '' }) {
  const ref = useRef(null)
  const seen = useSeen(ref)

  return (
    <span
      ref={ref}
      className={`${styles.hanger} ${className}`}
      data-seen={seen ? '' : undefined}
      style={{ '--tilt': `${tilt}deg`, '--delay': `${delay}s` }}
    >
      {/* Duas formas iguais, uma dentro da outra: a de fora é o contorno. */}
      <span className={styles.tag}>
        <span className={styles.card}>
          <span className={styles.value}>{value}</span>
          <span className={styles.label}>{label}</span>
        </span>
      </span>
    </span>
  )
}

/*
 * Avisa, uma vez, quando a etiqueta aparece de fato na janela (mais da metade
 * dela à vista). Etiqueta escondida pelo volume não conta: ela só "aparece"
 * quando a camada volta e ela está à vista.
 */
function useSeen(ref) {
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || seen) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSeen(true)
          observer.disconnect()
        }
      },
      { threshold: 0.5 },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, seen])

  return seen
}
