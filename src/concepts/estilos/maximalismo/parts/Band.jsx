import { useEffect, useRef, useState } from 'react'
import Sign from './Sign.jsx'
import styles from './band.module.css'

/*
 * Uma faixa: a unidade da página. Vai de ponta a ponta, tem o seu campo de
 * cor (com um padrão desenhado ou um painel de estampa) e centraliza o
 * conteúdo na mesma coluna de todas as outras.
 *
 * Props:
 *   id            âncora da seção
 *   field         qual campo veste a faixa (ver band.module.css)
 *   title         o título, em letreiro
 *   tone          a combinação de cores do letreiro
 *   titleOnPlate  true quando o campo é uma estampa: o título vai numa placa
 *                 preta, porque texto nenhum fica direto sobre estampa
 */
export default function Band({ id, field, title, tone = 'sun', titleOnPlate = false, children }) {
  const ref = useRef(null)
  const near = useNearViewport(ref)
  const titleId = `${id}-titulo`

  const sign = (
    <Sign id={titleId} tone={tone} className={styles.title}>
      {title}
    </Sign>
  )

  return (
    <section
      ref={ref}
      id={id}
      className={styles.band}
      data-field={field}
      data-near={near ? '' : undefined}
      aria-labelledby={titleId}
    >
      <div className={styles.column}>
        {titleOnPlate ? <div className={styles.titlePlate}>{sign}</div> : sign}
        {children}
      </div>
    </section>
  )
}

/*
 * Avisa quando a faixa está perto de entrar na janela. As estampas das
 * faixas de baixo só são pedidas nesse momento: quem não rola a página até
 * lá não baixa o arquivo.
 */
function useNearViewport(ref) {
  const [near, setNear] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || near) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true)
          observer.disconnect()
        }
      },
      // Começa a carregar com a faixa ainda a uma janela de distância.
      { rootMargin: '800px 0px' },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, near])

  return near
}
