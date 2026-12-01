import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useSkeleton } from './skeleton.js'
import Opening from './Opening.jsx'
import { Closing, Cost, Fit, Pieces, Site, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * SKELETON (SPEC-701)
 *
 * A página carrega de verdade: ao abrir, cada parte aparece primeiro como
 * esqueleto (blocos cinza no formato do conteúdo) e o texto chega por partes,
 * de cima para baixo. O laboratório recarrega a página do jeito que a pessoa
 * escolher.
 *
 *   Opening   abertura e laboratório: com ou sem esqueleto, quanto a página
 *             demora, como o esqueleto se mexe, recarregar
 *   Pieces    as seis peças: a anatomia, cada uma liga e desliga na página
 *   Site      num site de verdade: onde entra e em que dose
 *   Fit       onde aplicar, com o que comunica
 *   Cost      quanto custa, com o peso desta página
 *   World     no mundo real, com o nome em uma linha
 *   Closing   o que não é e para ir além
 *
 * O laboratório (skeleton.js) escreve as escolhas no elemento raiz; o
 * theme.css desenha o esqueleto a partir delas, menu incluído.
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900 px, sem rolar): 560 kB sem compressão,
   letras incluídas (Inter, Inter Tight e JetBrains Mono, mais as da pele
   padrão, que a casca ainda baixa). Com a compressão da Vercel, o código e os
   estilos encolhem e a página fica perto de 0,4 MB. Se a tela mudar, medir de
   novo. */
const PAGE_WEIGHT = '0,4 MB'

export default function Skeleton() {
  const lab = useSkeleton()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Pieces index={1} lab={lab} />
        <Site index={2} lab={lab} />
        <Fit index={3} lab={lab} />
        <Cost index={4} lab={lab} weight={PAGE_WEIGHT} />
        <World index={5} lab={lab} />
        <Closing index={6} lab={lab} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
