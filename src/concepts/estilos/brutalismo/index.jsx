import ConceptPage from '../../../shared/ConceptPage.jsx'
import About from './About.jsx'
import { useBrutalismo } from './brutalismo.js'
import Opening from './Opening.jsx'
import Pieces from './Pieces.jsx'
import { Closing, Cost, Fit, History, Says, Site, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * BRUTALISMO E NEOBRUTALISMO (SPEC-105)
 *
 * Uma tela, dois estilos. A página inteira, menu incluído, troca entre os
 * dois por uma chave na abertura:
 *
 *   neo    contorno preto grosso, sombra dura, cor chapada, letra pesada
 *   bruto  o navegador sem enfeite: Times, Courier, link azul, linha fina
 *
 * A seção "O que é" mostra os dois lado a lado, cada um fixo no seu estilo,
 * seja qual for o modo da página.
 *
 *   Opening   abertura: título, chave de modo, sumário
 *   About     o que é (os dois lado a lado)
 *   Pieces    as seis peças do modo em vista: anatomia e laboratório
 *   Site      num site de verdade: onde cada estilo entra e em que dose
 *   Says      o que comunica
 *   Fit       onde aplicar, com um veredito por estilo
 *   Cost      quanto custa, com o peso desta página
 *   World     no mundo real
 *   History   de onde vem
 *   Closing   o que não é e para ir além
 *
 * O laboratório (brutalismo.js) escreve o modo, as peças desligadas e as
 * medidas do neo no elemento raiz; o theme.css veste a página e o menu.
 */

/* O peso desta página, medido na versão de produção em 2026-12-01 (janela de
   1440 × 900 px, sem rolar, código comprimido como a Vercel entrega): 269 kB.
   São 16 kB de código e estilos da tela, 95 kB da casca, 27 kB da letra da
   tela (Space Grotesk) e 126 kB das letras da pele padrão, que a casca ainda
   baixa. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,27 MB'

export default function Brutalismo() {
  const lab = useBrutalismo()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <About index={0} />
        <Pieces index={1} lab={lab} />
        <Site index={2} />
        <Says index={3} />
        <Fit index={4} />
        <Cost index={5} weight={PAGE_WEIGHT} />
        <World index={6} />
        <History index={7} />
        <Closing index={8} lab={lab} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
