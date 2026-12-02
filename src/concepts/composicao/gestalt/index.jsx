import ConceptPage from '../../../shared/ConceptPage.jsx'
import Control from './Control.jsx'
import { useGestalt } from './gestalt.js'
import { Closing, Cost, Duels, Fit, Opening, Principles, Says, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * PRINCÍPIOS DA GESTALT
 *
 * A página não mostra exemplos dos princípios: as frases dela são os exemplos.
 * Cada uma só é lida como é lida porque o olho agrupa.
 *
 *   gestalt.js  estado do laboratório (o que está desligado)
 *   Control     os controles, no canto da janela
 *   Sections    os blocos de conteúdo (textos em data.js)
 *   theme.css   as cores, o menu e o que acontece ao desligar cada princípio
 */
export default function Gestalt() {
  const lab = useGestalt()

  return (
    <ConceptPage className={styles.page} headerClassName={styles.header}>
      {/* A faixa coral desce por trás da página inteira. Os painéis a cobrem
          aqui e ali, e mesmo assim o olho a vê como uma só. */}
      <div className={styles.ribbon} data-ge-faixa aria-hidden="true" />
      <Opening />
      <Principles lab={lab} />
      <Duels />
      <World />
      <Says />
      <Fit />
      <Cost />
      <Closing />
      <Control lab={lab} />
    </ConceptPage>
  )
}
