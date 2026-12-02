import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useWay, WayContext } from './lab.js'
import Opening from './Opening.jsx'
import { Closing, Cost, Fit, Says, Ways, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * TIPOGRAFIA COMO IMAGEM (SPEC-207)
 *
 * A página não tem foto nem ilustração: o nome, os títulos e os números são
 * as imagens. O laboratório da abertura troca o jeito de todos de uma vez
 * (janela, gigante, eco, cena ou só texto), com as cores da página e do menu.
 * O texto corrido nunca entra no efeito.
 *
 *   Opening   o nome como imagem e o laboratório
 *   Ways      os quatro jeitos e a palavra do leitor
 *   Says      o que comunica
 *   Fit       onde funciona
 *   Cost      quanto custa
 *   World     no mundo real
 *   Closing   o que não é e para ir além
 */
export default function TipografiaComoImagem() {
  const lab = useWay()

  return (
    <WayContext.Provider value={lab.way}>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Ways lab={lab} />
        <Says />
        <Fit />
        <Cost />
        <World />
        <Closing />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </WayContext.Provider>
  )
}
