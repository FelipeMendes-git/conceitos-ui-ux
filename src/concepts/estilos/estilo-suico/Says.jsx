import { SAYS } from './data.js'
import GridSection from './parts/GridSection.jsx'
import Pairs from './parts/Pairs.jsx'
import text from './parts/text.module.css'

/*
 * O que comunica: a mensagem do estilo para a marca, com quem combina, com
 * quem não combina, a ressalva dos estudos e o risco.
 */
export default function Says() {
  return (
    <GridSection id="o-que-comunica" number={5} title="O que comunica">
      <p className={text.lead}>
        Clareza, precisão, neutralidade. Diz ao visitante: a informação está aqui,
        sem rodeio.
      </p>
      <Pairs items={SAYS} className={text.after} />
    </GridSection>
  )
}
