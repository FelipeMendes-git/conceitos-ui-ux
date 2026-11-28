import VerdictTable from '../../../shared/VerdictTable.jsx'
import { VERDICTS } from './data.js'
import Band from './parts/Band.jsx'
import Plate from './parts/Plate.jsx'
import styles from './fit.module.css'

/*
 * "Onde serve": a regra da vitrine e do caixa, e o veredito para cada tipo de
 * site.
 *
 * Numa página comercial, é a tabela de comparação. E é onde a página pratica
 * a própria regra: a tabela é uma peça de consulta, então fica numa folha
 * branca, sem inclinação e sem estampa. É a parte mais calma da tela.
 */
export default function Fit() {
  return (
    <Band id="onde" field="blue" title="Onde serve" tone="paper">
      <Plate tone="mustard" tilt="b" className={styles.rule}>
        <p className={styles.ruleBig}>Vitrine em volume alto, caixa em silêncio.</p>
        <p>
          O excesso vai onde o visitante chega e olha. Sai de onde ele compara,
          preenche, paga ou trabalha.
        </p>
      </Plate>

      <Plate tone="outline" className={styles.sheet}>
        <VerdictTable verdicts={VERDICTS} className={styles.table} />
      </Plate>
    </Band>
  )
}
