import ConceptPage from '../../../shared/ConceptPage.jsx'
import Curves from './Curves.jsx'
import Distance from './Distance.jsx'
import Opening from './Opening.jsx'
import { RhythmContext, useRhythmLab } from './rhythm.js'
import Rules from './Rules.jsx'
import { Cost, Fit, Related, Says } from './Sections.jsx'
import Switch from './Switch.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * RITMO DO MOVIMENTO
 *
 * A página inteira se move no ritmo que a pessoa escolhe: robótico, chega
 * freando, sai embalado, acelera e freia, ou com mola. A cada troca, o menu e
 * os blocos à vista entram de novo, já com a curva nova.
 *
 *   Opening   abertura: o título que sobe e a partitura do ritmo atual
 *   Curves    mesmo tempo, cinco sensações (o laboratório)
 *   Rules     cada movimento pede uma curva; os cartões fazem o que dizem
 *   Distance  longe demora mais
 *   Says      o que comunica, com quem usa cada tom
 *   Fit       onde aplicar
 *   Cost      quanto custa, com o peso desta página
 *   Related   para ir além
 *   Switch    o seletor de ritmo, fixo no canto da tela
 */

/* O peso desta página, medido na versão de produção em 2026-12-01 (janela de
   1440 × 900 px, sem rolar): cerca de 320 kB. São 110 kB de código e estilos
   (42 kB da tela, o resto da casca), cerca de 85 kB das duas letras da tela
   (Big Shoulders Display e Commissioner) e cerca de 126 kB das letras da pele
   padrão, que a casca ainda baixa. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,32 MB'

export default function RitmoDoMovimento() {
  const lab = useRhythmLab()

  return (
    <RhythmContext.Provider value={lab}>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening />
        <Curves index={0} />
        <Rules index={1} />
        <Distance index={2} />
        <Says index={3} />
        <Fit index={4} />
        <Cost index={5} weight={PAGE_WEIGHT} />
        <Related index={6} />
      </ConceptPage>

      <Switch />

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </RhythmContext.Provider>
  )
}
