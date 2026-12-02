import ConceptPage from '../../../shared/ConceptPage.jsx'
import { DepthContext, useDepthLab } from './depth.js'
import Dial from './Dial.jsx'
import Opening from './Opening.jsx'
import { Cost, Fit, Layers, Related, Says, Site } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * PARALLAX
 *
 * A página inteira é feita de camadas que andam em velocidades diferentes
 * quando ela rola: a paisagem e o título da abertura, o número grande atrás
 * de cada título, as faixas no pé do menu. No canto, a pessoa escolhe a dose
 * (plano, sutil, exagerado) e pode pôr cada camada à mostra, com o nome e a
 * velocidade.
 *
 *   Opening   abertura: a paisagem em cinco faixas e o título em quatro cópias
 *   Layers    quatro camadas, quatro velocidades (o que é e anatomia)
 *   Site      num site de verdade: onde entra e onde fica de fora
 *   Says      o que comunica, com três momentos do efeito na web
 *   Fit       onde aplicar
 *   Cost      quanto custa, com o peso desta página
 *   Related   para ir além
 *   Dial      o seletor de profundidade, fixo no canto da tela
 *
 * O motor das camadas está em depth.js.
 */

/* O peso desta página, medido na versão de produção em 2026-12-01 (janela de
   1440 × 900 px): cerca de 110 kB de código e estilos (30 kB da tela, o resto
   da casca), mais as duas letras da tela (Tilt Warp e Mona Sans) e as da pele
   padrão, que a casca ainda baixa: cerca de 0,3 MB no total. Não há imagens:
   a paisagem é desenhada. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,3 MB'

export default function Parallax() {
  const lab = useDepthLab()

  return (
    <DepthContext.Provider value={lab}>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening />
        <Layers index={0} />
        <Site index={1} />
        <Says index={2} />
        <Fit index={3} />
        <Cost index={4} weight={PAGE_WEIGHT} />
        <Related index={5} />
      </ConceptPage>

      <Dial />

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </DepthContext.Provider>
  )
}
