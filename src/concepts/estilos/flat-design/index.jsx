import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useFlat } from './flat.js'
import Opening from './Opening.jsx'
import { Closing, Cost, Fit, Pieces, Site, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * FLAT DESIGN (SPEC-106)
 *
 * A página inteira é plana: blocos de cor chapada, letra forte, ícones de
 * silhueta e botões que são só um retângulo de cor. Nenhuma sombra, brilho,
 * degradê ou textura. O menu é uma faixa de cor colada na borda.
 *
 *   Opening   abertura e laboratório: o flat ligado ou desligado, a paleta,
 *             os cantos e o espaço
 *   Pieces    as cinco peças: a anatomia, cada uma liga e desliga na página
 *   Site      num site de verdade: onde entra e em que dose
 *   Fit       onde aplicar, com o que comunica
 *   Cost      quanto custa, com o peso desta página, numa faixa escura
 *   World     no mundo real, com a origem em uma linha
 *   Closing   o que não é e para ir além
 *
 * O laboratório (flat.js) escreve as escolhas no elemento raiz; o theme.css
 * veste a página e o menu a partir delas.
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900 px, sem rolar), já com a compressão que a
   Vercel aplica ao código: cerca de 350 kB, dos quais perto de 250 kB são
   letras (Montserrat e Open Sans, mais as da pele padrão, que a casca ainda
   baixa). Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,35 MB'

export default function FlatDesign() {
  const lab = useFlat()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Pieces index={1} lab={lab} />
        <Site index={2} />
        <Fit index={3} />
        <Cost index={4} weight={PAGE_WEIGHT} />
        <World index={5} />
        <Closing index={6} lab={lab} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
