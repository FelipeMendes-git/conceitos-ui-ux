import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useBrand } from './brand.js'
import Opening from './Opening.jsx'
import { Anatomy, Closing, Faq, Fit, Recognize, Sectors } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * CORES E MARCA
 *
 * A página é uma marca, e fala a língua de um manual de marca online: campo
 * de cor, amostras com nome e código, "Use" e "Evite", perguntas frequentes.
 * A cor de marca dela foi escolhida pelo método que a tela ensina (o maior
 * vão entre as cores de nove marcas medidas) e aparece só onde uma marca
 * põe a sua cor. O laboratório da abertura troca essa cor; o interruptor do
 * bloco 02 a retira.
 *
 *   Opening    campo de cor e laboratório "A prateleira"
 *   Recognize  as nove cores sem nome: fama e exclusividade
 *   Anatomy    onde a cor entra nesta página, Use / Evite
 *   Sectors    a cor de cada setor, medida
 *   Fit        quanto de marca cabe em cada tipo de site
 *   Faq        o que custa ter uma cor
 *   Closing    para ir além
 */
export default function CoresEMarca() {
  const lab = useBrand()

  return (
    <>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <div className={styles.column}>
          <Recognize lab={lab} />
          <Anatomy lab={lab} />
          <Sectors />
          <Fit />
          <Faq />
          <Closing />
        </div>
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
