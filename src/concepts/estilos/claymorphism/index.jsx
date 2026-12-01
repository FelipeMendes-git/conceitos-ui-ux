import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useClay } from './clay.js'
import Opening from './Opening.jsx'
import { Closing, Cost, Fit, Pieces, Site, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * CLAYMORPHISM (SPEC-109)
 *
 * A página inteira é de massinha: peças de cores doces, bem arredondadas,
 * com brilho e fundo por dentro e uma sombra no chão. O menu é mais uma
 * peça, flutuando.
 *
 *   Opening   abertura e laboratório: a massinha ligada ou desligada, a
 *             paleta, quanto as peças estufam e quanto flutuam
 *   Pieces    as seis peças: a anatomia, cada uma liga e desliga na página
 *   Site      num site de verdade: onde entra e em que dose
 *   Fit       onde aplicar, com o que comunica
 *   Cost      quanto custa, com o peso desta página
 *   World     no mundo real, com o nome em uma linha
 *   Closing   o que não é e para ir além
 *
 * O laboratório (clay.js) escreve as escolhas no elemento raiz; o theme.css
 * veste a página e o menu a partir delas.
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900 px, sem rolar): 345 kB sem compressão,
   letras incluídas (Fredoka e Nunito, mais as da pele padrão, que a casca
   ainda baixa). Com a compressão da Vercel, o código e os estilos encolhem e
   a página fica perto de 0,3 MB. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,3 MB'

export default function Claymorphism() {
  const lab = useClay()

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
