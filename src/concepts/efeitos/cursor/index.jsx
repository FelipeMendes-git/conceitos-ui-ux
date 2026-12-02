import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useCursor } from './cursor.js'
import Opening from './Opening.jsx'
import Pointer from './Pointer.jsx'
import { Closing, Cost, Fit, Pieces, Site, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * CURSOR E EFEITOS DE MOUSE (SPEC-505)
 *
 * O cursor desta página é o da tela, em toda a janela, menu incluído. O
 * título sente a aproximação da mão; os painéis acendem onde ela passa; os
 * botões puxam o cursor como ímã. No toque, onde não há cursor, a página
 * responde ao dedo.
 *
 *   Opening   abertura e laboratório: os quatro cursores e a leitura ao vivo
 *   Pieces    as seis peças: a anatomia, cada uma liga e desliga na página
 *   Site      num site de verdade: onde entra e em que dose
 *   Fit       onde aplicar, com o que comunica
 *   Cost      quanto custa: peso, toque, cursor grande, menos movimento
 *   World     no mundo real
 *   Closing   o que não é e para ir além
 *
 * O movimento (Pointer.jsx) é escrito à mão, sem biblioteca. Quem pede menos
 * movimento recebe o cursor colado à mão, sem atraso, rastro nem ímã.
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção (janela de
   1440 × 900 px, sem rolar), com a compressão gzip que a Vercel aplica: cerca
   de 270 kB. São 13 kB de código e estilos da tela (cursor e seis peças
   incluídos), 34 kB das duas letras Funnel, 95 kB da casca e 126 kB das letras
   da pele padrão, que a casca ainda baixa. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,27 MB'

export default function Cursor() {
  const lab = useCursor()

  return (
    <>
      <Pointer lab={lab} />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Pieces index={1} lab={lab} />
        <Site index={2} />
        <Fit index={3} />
        <Cost index={4} weight={PAGE_WEIGHT} lab={lab} />
        <World index={5} />
        <Closing index={6} lab={lab} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
