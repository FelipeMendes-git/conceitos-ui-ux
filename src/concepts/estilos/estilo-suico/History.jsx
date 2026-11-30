import { HISTORY } from './data.js'
import GridSection from './parts/GridSection.jsx'
import Pairs from './parts/Pairs.jsx'
import text from './parts/text.module.css'
import styles from './history.module.css'

/*
 * De onde vem: a cronologia do estilo na web, com os anos na coluna da
 * esquerda. A origem fora da web cabe em duas frases, no fim.
 */
export default function History() {
  return (
    <GridSection id="de-onde-vem" number={7} title="De onde vem">
      <Pairs items={HISTORY} tone="year" />
      <p className={`${text.body} ${styles.origin}`}>
        Antes da web: Zurique e Basileia, anos 1950 e 1960, com Müller-Brockmann,
        Armin Hofmann e Emil Ruder. A Helvetica e a Univers são de 1957.
      </p>
    </GridSection>
  )
}
