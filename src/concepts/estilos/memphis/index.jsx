import ConceptPage from '../../../shared/ConceptPage.jsx'
import About from './About.jsx'
import Closing from './Closing.jsx'
import Cost from './Cost.jsx'
import Fit from './Fit.jsx'
import History from './History.jsx'
import { useMemphis } from './memphis.js'
import Opening from './Opening.jsx'
import Pieces from './Pieces.jsx'
import Says from './Says.jsx'
import Site from './Site.jsx'
import World from './World.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * MEMPHIS (SPEC-115)
 *
 * A página é feita das seis peças do estilo: formas soltas, padrões em preto
 * e branco, cores que brigam, contorno preto, blocos fora do prumo e letra
 * geométrica gorda. O texto corrido fica sempre sobre o papel liso: o estilo
 * vai nas bordas, nos títulos e nos cartões, como deve ir num site de verdade.
 *
 *   Opening   abertura: o título como composição, paleta, embaralhar, sumário
 *   About     o que é
 *   Pieces    as seis peças: anatomia e laboratório (liga e desliga cada uma)
 *   Site      num site de verdade: onde entra e em que dose
 *   Says      o que comunica
 *   Fit       onde aplicar
 *   Cost      quanto custa, com o peso desta página
 *   World     no mundo real
 *   History   de onde vem
 *   Closing   o que não é e para ir além
 *
 * O laboratório (memphis.js) escreve a paleta e as peças desligadas no
 * elemento raiz; o theme.css veste a página e o menu a partir delas.
 */

/* O peso desta página, medido na versão de produção em 2026-12-01 (janela de
   1440 × 900 px, sem rolar): 333 kB. São 25 kB de código e estilos da tela, 95
   kB da casca, 90 kB das duas letras da tela (Unbounded e Lexend) e 126 kB das
   letras da pele padrão, que a casca ainda baixa. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,33 MB'

export default function Memphis() {
  const lab = useMemphis()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <About index={0} round={lab.round} />
        <Pieces index={1} lab={lab} />
        <Site index={2} round={lab.round} />
        <Says index={3} round={lab.round} />
        <Fit index={4} round={lab.round} />
        <Cost index={5} round={lab.round} weight={PAGE_WEIGHT} />
        <World index={6} round={lab.round} />
        <History index={7} round={lab.round} />
        <Closing index={8} lab={lab} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
