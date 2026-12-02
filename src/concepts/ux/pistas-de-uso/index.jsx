import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useClues } from './lab.js'
import Opening from './Opening.jsx'
import { Closing, Clues, Cost, Fit, Says, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * PISTAS DE USO (SPEC-904)
 *
 * Uma regra rege a página: só tem cor o que reage. As peças que ensinam cada
 * pista são controles de verdade, que mexem na própria página. O laboratório
 * desliga cada pista (ou todas) e muda a força delas.
 *
 *   Opening   o título que se aperta e se arrasta
 *   Clues     as seis pistas, cada uma com a sua peça e a sua chave
 *   Says      o que comunica
 *   Fit       onde funciona
 *   Cost      quanto custa
 *   World     no mundo real, numa lista que desliza
 *   Closing   o que não é e para ir além
 */
export default function PistasDeUso() {
  const lab = useClues()

  return (
    <>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Clues lab={lab} />
        <Says />
        <Fit />
        <Cost />
        <World />
        <Closing />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
