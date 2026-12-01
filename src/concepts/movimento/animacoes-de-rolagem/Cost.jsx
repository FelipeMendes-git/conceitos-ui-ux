import { useId, useRef } from 'react'
import { COSTS } from './data.js'
import { countTo, useCrossing } from './motion.js'
import shared from './parts/shared.module.css'
import Title from './parts/Title.jsx'
import styles from './cost.module.css'

/*
 * Quanto custa: os quatro custos, cada um com um número.
 *
 * Os números correm quando a linha entra na janela, uma vez, em menos de um
 * segundo: é a peça "contar", disparada pela rolagem. O valor final já está
 * escrito na página desde o começo; com o movimento reduzido, ele só fica lá.
 */

function Figure({ cost, motionOn }) {
  const rowRef = useRef(null)
  const numberRef = useRef(null)

  useCrossing(
    rowRef,
    0.88,
    () => countTo(numberRef.current, { from: cost.from, to: cost.to, format: String }),
    motionOn,
  )

  return (
    <p ref={rowRef} className={styles.figure}>
      <b>
        <span ref={numberRef}>{cost.to}</span>
        {cost.unit}
      </b>
      <span>{cost.label}</span>
    </p>
  )
}

export default function Cost({ motion }) {
  const headingId = useId()

  return (
    <section className={`${shared.tone} ${shared.block}`} data-hue={178} style={{ '--h': 178 }} aria-labelledby={headingId}>
      <div className={shared.wrap}>
        <Title id={headingId}>Quanto custa</Title>

        <ul className={styles.list}>
          {COSTS.map((cost) => (
            <li key={cost.title}>
              <Figure cost={cost} motionOn={motion.motionOn} />
              <div className={styles.text}>
                <h3 className={shared.h3}>{cost.title}</h3>
                <p className={shared.body}>{cost.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className={`${shared.body} ${styles.self}`}>
          <strong>Esta página:</strong> nenhuma ferramenta de animação baixada. O navegador move tudo:
          mais de 130 animações amarradas à rolagem, 17 disparadas por ela e uma cena presa.
        </p>
      </div>
    </section>
  )
}
