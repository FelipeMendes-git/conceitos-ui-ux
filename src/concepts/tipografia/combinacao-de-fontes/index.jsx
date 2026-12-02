import ConceptPage from '../../../shared/ConceptPage.jsx'
import Opening from './Opening.jsx'
import { Closing, Cost, Fit, Relations, Roles, Sites } from './Sections.jsx'
import { usePair } from './pair.js'
import './theme.css'
import styles from './styles.module.css'

/*
 * COMBINAÇÃO DE FONTES (SPEC-205)
 *
 * A página está escrita num par: uma letra nos títulos, outra no texto, e
 * cada bloco anota qual é qual. O laboratório, na abertura, troca as duas
 * letras separadamente, na página e no menu, e diz se o par combina.
 *
 *   Opening    abertura e laboratório (o par e o veredito)
 *   Relations  as seis relações, cada cartão escrito no próprio par
 *   Roles      quem faz o quê: que parte da interface vai em cada letra
 *   Sites      seis sites medidos
 *   Fit        onde aplicar
 *   Cost       quanto custa
 *   Closing    o que não é, de onde vem e para ir além
 */
export default function CombinacaoDeFontes() {
  const lab = usePair()

  return (
    <>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Relations index={1} lab={lab} />
        <Roles index={2} lab={lab} />
        <Sites index={3} lab={lab} />
        <Fit index={4} lab={lab} />
        <Cost index={5} lab={lab} />
        <Closing index={6} lab={lab} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
