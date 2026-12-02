import ConceptPage from '../../../shared/ConceptPage.jsx'
import Dock from './Dock.jsx'
import Jobs from './Jobs.jsx'
import { MotionContext, useMotionLab } from './motion.js'
import Opening from './Opening.jsx'
import { Cost, Fit, Origin, Related, Says } from './Sections.jsx'
import Timing from './Timing.jsx'
import Tricks from './Tricks.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * PRINCÍPIOS DE ANIMAÇÃO
 *
 * Cada movimento desta página responde a uma das quatro perguntas de quem
 * usa uma interface (funcionou? de onde veio? é a mesma coisa? para onde
 * olho?) e conta, no pé da janela, qual delas respondeu. O laboratório troca
 * o jeito de a página inteira se mover: com propósito, por enfeite ou parada.
 *
 *   Opening   abertura: o título que cai, estica e assenta
 *   Jobs      os quatro trabalhos, feitos pelos próprios cartões
 *   Tricks    o que veio do desenho animado e serve a uma tela
 *   Timing    quanto dura cada movimento
 *   Says      o que comunica
 *   Fit       onde aplicar
 *   Cost      quanto custa, com o peso desta página
 *   Origin    de onde veio e quem usa
 *   Related   para ir além
 *   Dock      o laboratório, fixo no pé da janela
 */

/* O peso desta página, medido na versão de produção em 2026-12-01 (janela de
   1440 × 900 px, sem rolar): cerca de 320 kB. São 117 kB de código e estilos
   (35 kB da tela, o resto da casca), 77 kB das duas letras da tela (Anybody e
   Figtree) e cerca de 126 kB das letras da pele padrão, que a casca ainda
   baixa. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,32 MB'

export default function PrincipiosDeAnimacao() {
  const lab = useMotionLab()

  return (
    <MotionContext.Provider value={lab}>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening />
        <Jobs index={0} />
        <Tricks index={1} />
        <Timing index={2} />
        <Says index={3} />
        <Fit index={4} />
        <Cost index={5} weight={PAGE_WEIGHT} />
        <Origin index={6} />
        <Related index={7} />
      </ConceptPage>

      <Dock />

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </MotionContext.Provider>
  )
}
