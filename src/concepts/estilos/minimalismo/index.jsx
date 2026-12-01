import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useMinimal } from './minimal.js'
import Opening from './Opening.jsx'
import { Costs, Measured, Origin, Says, SitePieces, Traits } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * MINIMALISMO (SPEC-102)
 *
 * A página inteira é minimalista: papel, tinta, uma família de letra e uma
 * cor de destaque só para o que se pode mexer. Nada de caixa, sombra, ícone
 * ou linha decorativa; o espaço separa os blocos.
 *
 *   Opening     abertura e laboratório: o mostrador "quanto tirar desta
 *               página", de "Tudo" a "Vazio demais", que muda a página
 *               inteira e o menu
 *   Traits      o que fica: os cinco traços medidos em 112 sites
 *   SitePieces  num site de verdade: onde entra e onde não se tira
 *   Measured    medido por nós: a primeira tela de seis sites
 *   Says        o que comunica e onde aplicar
 *   Costs       quanto custa
 *   Origin      de onde veio, o que não é e para ir além
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900 px, sem rolar), já com a compressão que a
   Vercel aplica ao código: 266 kB, dos quais 29 kB são a letra da página
   (Instrument Sans) e 125 kB as letras da pele padrão, que a casca ainda
   baixa. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,27 MB'

export default function Minimalismo() {
  const lab = useMinimal()

  return (
    <>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Traits index={1} />
        <SitePieces index={2} />
        <Measured index={3} />
        <Says index={4} />
        <Costs index={5} weight={PAGE_WEIGHT} />
        <Origin index={6} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
