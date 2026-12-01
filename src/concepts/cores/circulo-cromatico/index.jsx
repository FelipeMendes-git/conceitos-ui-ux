import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useCirculo } from './color.js'
import Lab from './Lab.jsx'
import Opening from './Opening.jsx'
import Dock from './parts/Dock.jsx'
import Pieces from './Pieces.jsx'
import { About, Closing, Cost, Fit, History, Says, Site, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * CÍRCULO CROMÁTICO (SPEC-301)
 *
 * A página é uma volta no círculo. A abertura fica na fatia da cor escolhida
 * e cada uma das onze seções anda uma fatia (30 graus): a última termina
 * logo antes de onde a primeira começou. Cada faixa usa a sua fatia em três
 * tons (fundo claro, placa média, número escuro), e os links e botões usam a
 * fatia oposta. O texto corrido é sempre tinta escura.
 *
 *   Opening   abertura: título, girar a página, pintor ou tela, e o círculo
 *             grande, que também é o sumário
 *   About     o que é
 *   Pieces    as seis peças: a anatomia, cada uma acesa no seu círculo
 *   Lab       laboratório: escolher a cor no círculo, saturação, luminosidade
 *   Site      num site de verdade: de que fatia sai cada cor da interface
 *   Says      o que comunica
 *   Fit       onde aplicar
 *   Cost      quanto custa, com o peso desta página
 *   World     no mundo real
 *   History   de onde vem
 *   Closing   o que não é e para ir além
 *
 * Dock é a bússola do canto: o ponteiro mostra a fatia da seção na tela.
 *
 * O laboratório (color.js) escreve as cores no elemento raiz; o theme.css
 * veste a página e o menu a partir delas.
 */

/* O peso desta página, medido na versão de produção em 2026-12-01 (janela de
   1440 × 900 px, sem rolar, código comprimido como a Vercel entrega): 289 kB.
   São 19 kB de código e estilos da tela, 95 kB da casca, 27 kB da letra da
   tela (Jost) e 148 kB das letras da pele padrão, que a casca ainda baixa.
   Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,29 MB'

export default function CirculoCromatico() {
  const lab = useCirculo()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <About index={1} lab={lab} />
        <Pieces index={2} lab={lab} />
        <Lab index={3} lab={lab} />
        <Site index={4} lab={lab} />
        <Says index={5} lab={lab} />
        <Fit index={6} lab={lab} />
        <Cost index={7} lab={lab} weight={PAGE_WEIGHT} />
        <World index={8} lab={lab} />
        <History index={9} lab={lab} />
        <Closing index={10} lab={lab} />
      </ConceptPage>

      <Dock lab={lab} />

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
