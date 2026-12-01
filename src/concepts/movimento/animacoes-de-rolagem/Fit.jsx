import { useId, useLayoutEffect, useRef } from 'react'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import { FIT_VERDICTS } from './data.js'
import shared from './parts/shared.module.css'
import Title from './parts/Title.jsx'
import styles from './fit.module.css'

/*
 * Onde serve: os seis tipos de site, em faixas que empilham.
 *
 * Cada faixa para no alto da janela um pouco abaixo da anterior, deixando o
 * nome e o veredito dela à mostra. Quando a última chega, as seis estão
 * visíveis de uma vez, como um resumo; a pilha fica um instante parada e
 * depois vai embora inteira.
 */

/*
 * Faz a pilha sair inteira.
 *
 * Uma faixa presa solta quando o pé dela encosta no fim da lista. Como cada
 * faixa para numa altura diferente, sem ajuda a última soltaria primeiro e
 * subiria por cima das outras. Aqui cada faixa ganha, embaixo, a folga que
 * falta para o pé dela ficar na mesma linha do pé mais baixo da pilha; a
 * faixa seguinte desconta essa folga em cima, e a lista não muda de altura.
 * Com todos os pés na mesma linha, as seis soltam juntas.
 */
function useStackRelease(ref, motionOn) {
  useLayoutEffect(() => {
    const list = ref.current?.querySelector('ul')
    if (!list) return undefined
    const rows = [...list.children]

    const measure = () => {
      // Onde cada faixa para, e onde fica o pé dela quando está parada.
      const feet = rows.map((row) => parseFloat(getComputedStyle(row).top) + row.offsetHeight)
      const stacking = feet.every(Number.isFinite)
      const lowest = Math.max(...feet)

      rows.forEach((row, index) => {
        const hold = stacking ? lowest - feet[index] : 0
        const pull = stacking && index > 0 ? lowest - feet[index - 1] : 0
        row.style.setProperty('--hold', `${hold}px`)
        row.style.setProperty('--pull', `${pull}px`)
      })
    }

    measure()
    const observer = new ResizeObserver(measure)
    rows.forEach((row) => observer.observe(row))
    window.addEventListener('resize', measure)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
      rows.forEach((row) => {
        row.style.removeProperty('--hold')
        row.style.removeProperty('--pull')
      })
    }
  }, [ref, motionOn])
}

export default function Fit({ motion }) {
  const headingId = useId()
  const wrapRef = useRef(null)
  useStackRelease(wrapRef, motion.motionOn)

  return (
    <section className={`${shared.tone} ${shared.block}`} data-hue={215} style={{ '--h': 215 }} aria-labelledby={headingId}>
      <div ref={wrapRef} className={shared.wrap}>
        <Title id={headingId}>Onde serve</Title>
        <p className={shared.lead}>
          Serve a páginas que a pessoa visita para conhecer. Atrapalha onde ela vem fazer uma
          tarefa.
        </p>
        <p className={`${shared.body} ${styles.how}`}>
          Os seis tipos de site empilham enquanto você rola; no fim, ficam todos à mostra.
        </p>
        <VerdictTable verdicts={FIT_VERDICTS} className={styles.stack} />
      </div>
    </section>
  )
}
