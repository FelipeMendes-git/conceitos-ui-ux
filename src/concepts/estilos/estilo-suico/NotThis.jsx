import { NOT_THIS } from './data.js'
import GridSection from './parts/GridSection.jsx'
import Pairs from './parts/Pairs.jsx'

/*
 * O que não é: quatro enganos comuns, cada um ao lado da correção. A última
 * aponta para a abertura, que prova que a grade não engessa.
 */
export default function NotThis() {
  return (
    <GridSection id="o-que-nao-e" number={8} title="O que não é">
      <Pairs items={NOT_THIS} />
    </GridSection>
  )
}
