import ConceptPage from '../../../shared/ConceptPage.jsx'
import Dock from './Dock.jsx'
import { useEspaco } from './espaco.js'
import Opening from './Opening.jsx'
import { Alone, Beyond, Costs, Fit, Jobs, Near, Says, Scale, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * ESPAÇO EM BRANCO (SPEC-402)
 *
 * A quantidade de coisas nesta página nunca muda; só a distância entre elas.
 * Cada vão é um elemento de verdade (parts/Gap.jsx), com um degrau da escala
 * e uma função, e o laboratório multiplica, iguala ou pinta todos de uma vez.
 *
 *   Opening   abertura: o nome, um ponto sozinho no vazio e a cor do vazio
 *   Jobs      as quatro funções do vazio (a legenda da pintura)
 *   Near      perto e longe, e a chave que iguala todos os vãos
 *   Scale     a escala de espaços, desenhada com os vãos dela
 *   Alone     vazio ativo: uma frase comum numa faixa inteira
 *   Says      o que comunica
 *   World     cinco sites medidos, e esta janela ao vivo
 *   Fit       onde aplicar
 *   Costs     quanto custa
 *   Beyond    para ir além
 *   Dock      a régua do laboratório, sempre à vista
 */
export default function EspacoEmBranco() {
  const lab = useEspaco()

  return (
    <div className={styles.layout}>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Jobs />
        <Near lab={lab} />
        <Scale />
        <Alone />
        <Says />
        <World />
        <Fit />
        <Costs />
        <Beyond />
      </ConceptPage>

      <Dock lab={lab} />

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </div>
  )
}
