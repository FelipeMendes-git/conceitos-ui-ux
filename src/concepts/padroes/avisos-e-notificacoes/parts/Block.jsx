import { useEffect, useRef } from 'react'
import { NOISE_INLINE } from '../data.js'
import Alert from './Alert.jsx'
import styles from './parts.module.css'

/*
 * Uma seção da página: número, título, uma frase curta e o conteúdo.
 *
 * Na página barulhenta, cada bloco faz o que os sites exagerados fazem: ao
 * entrar na tela, solta um aviso que passa ("Você chegou a..."), e no topo
 * mostra um aviso genérico que não diz nada.
 */
export default function Block({ id, index, title, lede, nn, children }) {
  const ref = useRef(null)
  const fired = useRef(false)
  const { noisy, toast } = nn

  useEffect(() => {
    fired.current = false
    const el = ref.current
    if (!noisy || !el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || fired.current) return
        fired.current = true
        toast({ tone: 'info', title: `Você chegou a: ${title}`, text: 'Continue rolando!', duration: 7000 })
      },
      { threshold: 0.3 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [noisy, toast, title])

  return (
    <section ref={ref} id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <div className={styles.head}>
        <span className={styles.number} aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        <div>
          <h2 id={`${id}-titulo`} className={styles.title}>
            {title}
          </h2>
          {lede && <p className={styles.lede}>{lede}</p>}
        </div>
      </div>
      {noisy && (
        <div className={styles.noise}>
          <Alert tone="warn" text={NOISE_INLINE} />
        </div>
      )}
      {children}
    </section>
  )
}
