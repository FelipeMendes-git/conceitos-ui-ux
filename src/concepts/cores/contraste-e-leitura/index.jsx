import { useRef } from 'react'
import ConceptPage from '../../../shared/ConceptPage.jsx'
import { VISIONS } from './data.js'
import { useInk } from './ink.js'
import { Pill } from './Lab.jsx'
import Opening from './Opening.jsx'
import { Closing, Cost, Fit, Makers, Mistakes, Vision } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * CONTRASTE E LEITURA
 *
 * A página é o teste. Todo o texto dela, menu incluído, é pintado com uma
 * tinta calculada a partir de um contraste que o visitante escolhe, e um
 * painel mede cada peça da página na hora. Mais abaixo, a página inteira
 * pode ser vista como a vê quem não distingue certas cores.
 *
 *   Opening    título, carta de contraste, os três números e o painel
 *   Vision     a página vista com daltonismo
 *   Mistakes   quatro erros comuns, cometidos e medidos
 *   Fit        onde é fácil e onde é difícil
 *   Cost       o que comunica e quanto custa
 *   Makers     quem faz bem
 *   Closing    para ir além
 */
export default function ContrasteELeitura() {
  const lab = useInk()
  const panelRef = useRef(null)

  return (
    <>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} panelRef={panelRef} />
        <Vision lab={lab} />
        <Mistakes />
        <Fit />
        <Cost />
        <Makers />
        <Closing />
      </ConceptPage>

      <Pill lab={lab} panelRef={panelRef} />

      <svg className={styles.filters} aria-hidden="true" focusable="false">
        {VISIONS.filter((v) => v.filter).map((v) => (
          <filter key={v.id} id={v.filter}>
            <feColorMatrix type="matrix" values={v.matrix} />
          </filter>
        ))}
      </svg>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
