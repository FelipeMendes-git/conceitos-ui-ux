import ConceptPage from '../../../shared/ConceptPage.jsx'
import Dock from './Dock.jsx'
import Gaze from './Gaze.jsx'
import { useHierarchy } from './hierarchy.js'
import { Closing, Cost, Fit, Levels, Opening, Research, Says, Squint, Tools, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * HIERARQUIA VISUAL
 *
 * A página ensina a ordem do olhar usando a própria ordem: em cada bloco, uma
 * coisa só é o número 1, e só ela leva a tangerina.
 *
 *   hierarchy.js  estado do laboratório e cálculo da ordem do olhar
 *   Dock          a barra presa ao pé da janela, com todos os controles
 *   Gaze          as marcas 1, 2, 3 desenhadas sobre a página
 *   Sections      os blocos de conteúdo (textos em data.js)
 */
export default function HierarquiaVisual() {
  const lab = useHierarchy()

  return (
    <ConceptPage className={styles.page} headerClassName={styles.header}>
      <Opening />
      <Tools />
      <Levels />
      <Squint lab={lab} />
      <Research />
      <World lab={lab} />
      <Says />
      <Fit />
      <Cost />
      <Closing />
      <div className={styles.end} />
      {lab.gaze && <Gaze off={lab.off} shout={lab.shout} />}
      <Dock lab={lab} />
    </ConceptPage>
  )
}
