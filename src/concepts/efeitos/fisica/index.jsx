import ConceptPage from '../../../shared/ConceptPage.jsx'
import Opening from './Opening.jsx'
import { Closing, Cost, Fit, Pieces, Site, World } from './Sections.jsx'
import { useLab } from './useLab.js'
import './theme.css'
import styles from './styles.module.css'

/*
 * FÍSICA NA INTERFACE (SPEC-506)
 *
 * A página inteira obedece a uma física simples. O título da abertura é
 * feito de bolas com letras, presas no lugar por molas: dá para arrastar,
 * jogar, soltar as molas e ver o título desabar. Os blocos da página caem no
 * lugar ao aparecer e quicam no chão de cada seção, com a gravidade do mundo
 * escolhido. Os botões cedem com mola. Depois de pousar, nenhum texto se
 * mexe.
 *
 *   Opening   abertura e laboratório: o título de bolas, o mundo (veste a
 *             página inteira e faz os blocos pularem), o quique, os números
 *             ao vivo, sacudir e parar
 *   Pieces    as seis peças: a anatomia, cada uma liga e desliga na página
 *   Site      num site de verdade: onde entra e em que dose
 *   Fit       onde aplicar, com o que comunica
 *   Cost      quanto custa: peso, processador, ajuste, menos movimento
 *   World     no mundo real
 *   Closing   o que não é e para ir além
 *
 * Os dois motores (engine.js, o do título; bodies.js, o dos blocos) são
 * escritos à mão, sem biblioteca. Quem pede menos movimento no aparelho
 * recebe tudo parado: o título montado e os blocos no lugar.
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900 px, sem rolar), com a compressão gzip que
   a Vercel aplica ao código e aos estilos, letras incluídas: cerca de 275 kB.
   São 14 kB de código e estilos desta tela (os dois motores de física, 3 kB),
   cerca de 97 kB da casca, 38 kB das três letras da tela e 125 kB das letras
   da pele padrão, que a casca ainda baixa. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,3 MB'

export default function Fisica() {
  const lab = useLab()

  return (
    <div ref={lab.pageRef} className={styles.wrap}>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Pieces lab={lab} />
        <Site />
        <Fit />
        <Cost weight={PAGE_WEIGHT} lab={lab} />
        <World />
        <Closing lab={lab} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </div>
  )
}
