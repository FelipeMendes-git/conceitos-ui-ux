import ConceptPage from '../../../shared/ConceptPage.jsx'
import About from './About.jsx'
import { useBento } from './bento.js'
import { SECTIONS } from './data.js'
import Opening from './Opening.jsx'
import Pieces from './Pieces.jsx'
import { Closing, Cost, Fit, History, Says, Site, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * BENTO GRID (SPEC-110)
 *
 * A página inteira é um bento: cada bloco é uma grade de seis colunas com
 * caixas de tamanhos diferentes, o mesmo vão e os mesmos cantos, e uma
 * caixa-âncora escura por onde o olho entra. O menu é mais uma caixa.
 *
 *   Opening   abertura: título na âncora, sumário, chave bento ou não, números
 *   About     o que é
 *   Pieces    as seis peças: anatomia e laboratório (liga e desliga cada uma,
 *             vão, cantos e a largura da página)
 *   Site      num site de verdade: onde entra e em que dose
 *   Says      o que comunica
 *   Fit       onde aplicar
 *   Cost      quanto custa, com o peso desta página
 *   World     no mundo real
 *   History   de onde vem
 *   Closing   o que não é e para ir além
 *
 * O laboratório (bento.js) escreve as peças desligadas e as medidas no
 * elemento raiz; o theme.css e parts/tile.module.css vestem a página e o
 * menu a partir delas.
 */

/* O peso desta página, medido na versão de produção em 2026-12-01 (janela de
   1440 × 900 px, sem rolar, código comprimido): 295 kB. São 15 kB de código e
   estilos da tela, 94 kB da casca, 52 kB das letras da tela (Geist e Geist
   Mono) e 126 kB das letras da pele padrão, que a casca ainda baixa. Se a
   tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,3 MB'

export default function BentoGrid() {
  const lab = useBento()
  const total = SECTIONS.length

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <About index={0} total={total} />
        <Pieces index={1} total={total} lab={lab} />
        <Site index={2} total={total} />
        <Says index={3} total={total} />
        <Fit index={4} total={total} />
        <Cost index={5} total={total} weight={PAGE_WEIGHT} />
        <World index={6} total={total} />
        <History index={7} total={total} />
        <Closing index={8} total={total} lab={lab} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
