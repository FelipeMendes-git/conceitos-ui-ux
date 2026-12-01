import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useEdition } from './edition.js'
import Opening from './Opening.jsx'
import { Costs, Measured, Origin, Pieces, Says, SiteParts } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * EDITORIAL (SPEC-113)
 *
 * A página inteira é uma revista: papel creme, tinta, uma cor especial, três
 * famílias de letra (título, texto, rótulo), fios, chapéus, capitular,
 * citação em destaque, notas de margem e fólio no pé de cada seção.
 *
 *   Opening     página de rosto e laboratório: a mesa de diagramação (escala
 *               do título, largura da coluna, peças de revista) muda a página
 *               inteira e o menu; embaixo, o começo da matéria
 *   Pieces      as peças da página, cada uma nela mesma
 *   SiteParts   num site de verdade, como um sumário
 *   Measured    medido por nós: tabela com legenda
 *   Says        o que comunica e onde serve
 *   Costs       quanto custa
 *   Origin      de onde veio, o que não é e para ir além
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900, sem rolar, sem cache), com o código
   comprimido como a Vercel entrega: cerca de 0,5 MB. As letras próprias da
   página são 268 kB (a do texto, sozinha, 195 kB em romano e itálico); a
   foto, 69 kB; as letras da pele padrão, que a casca ainda baixa, 125 kB.
   Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,5 MB'

export default function Editorial() {
  const lab = useEdition()

  return (
    <>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Pieces />
        <SiteParts />
        <Measured />
        <Says />
        <Costs weight={PAGE_WEIGHT} />
        <Origin />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
