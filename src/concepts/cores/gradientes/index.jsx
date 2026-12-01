import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useGradient } from './gradient.js'
import Opening from './Opening.jsx'
import { Closing, Cost, Fit, Pieces, Site, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * GRADIENTES (SPEC-309)
 *
 * A página é feita de gradientes: o fundo da janela, o contorno do menu e de
 * cada painel, o nome, os números e os botões. O laboratório, na abertura,
 * troca as cores, a forma, o caminho da mistura e a direção, ou tira o
 * gradiente de tudo, e a página inteira muda junto.
 *
 *   Opening   abertura e laboratório
 *   Pieces    as seis peças: a anatomia, desenhada com as cores da página
 *   Site      num site de verdade: onde entra e em que dose
 *   Fit       onde aplicar, com o que comunica
 *   Cost      quanto custa, com o peso desta página
 *   World     no mundo real, com a origem em uma linha
 *   Closing   o que não é e para ir além
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900 px, sem rolar): 660 kB sem compressão,
   letras incluídas (Sora e Manrope, mais as da pele padrão, que a casca ainda
   baixa). Com a compressão da Vercel, a página fica perto de 0,4 MB. Os
   gradientes não pesam nada: não há imagem. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,4 MB'

export default function Gradientes() {
  const lab = useGradient()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Pieces index={1} />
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
