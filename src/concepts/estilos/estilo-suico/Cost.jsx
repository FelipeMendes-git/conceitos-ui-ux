import { COSTS } from './data.js'
import GridSection from './parts/GridSection.jsx'
import Pairs from './parts/Pairs.jsx'
import text from './parts/text.module.css'

/*
 * Quanto custa: a ficha de custos. Cada custo começa por um número que o
 * resume; o da velocidade é o peso desta página, medido como o dos sites.
 */
export default function Cost() {
  return (
    <GridSection id="quanto-custa" number={6} title="Quanto custa">
      <p className={text.lead}>Barato de carregar, trabalhoso de fazer bem.</p>
      <Pairs items={COSTS} className={text.after} />
    </GridSection>
  )
}
