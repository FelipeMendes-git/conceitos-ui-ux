import ConceptPage from '../../../shared/ConceptPage.jsx'
import Guide from './Guide.jsx'
import { useVoice } from './lab.js'
import Opening from './Opening.jsx'
import { Closing, Cost, Fit, Rules, Says, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * TEXTO QUE ORIENTA (SPEC-909)
 *
 * A página é sinalizada como uma estrada: títulos em placas, cada um dizendo o
 * que vem a seguir. O laboratório reescreve os títulos, as chamadas e o
 * formulário em três redações (orienta, enrola, fala de máquina). Os textos
 * que ensinam não mudam: a pessoa sempre consegue aprender e voltar.
 *
 *   Opening   a placa grande e as três redações
 *   Guide     um formulário que funciona e o trabalho de cada palavra
 *   Rules     quatro regras
 *   Says      o que comunica
 *   Fit       onde funciona
 *   Cost      quanto custa
 *   World     no mundo real
 *   Closing   o que não é e para ir além
 */
export default function TextoQueOrienta() {
  const lab = useVoice()

  return (
    <>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Guide lab={lab} />
        <Rules lab={lab} />
        <Says lab={lab} />
        <Fit lab={lab} />
        <Cost lab={lab} />
        <World lab={lab} />
        <Closing lab={lab} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
