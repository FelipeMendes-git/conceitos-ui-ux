import ConceptPage from '../../../shared/ConceptPage.jsx'
import Layer from './Layer.jsx'
import { useLoading } from './loading.js'
import Opening from './Opening.jsx'
import { Cares, Closing, Cost, Fit, Ruler, Site } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * ESTADOS DE CARREGAMENTO (SPEC-702)
 *
 * A página carrega de verdade, com o indicador que a pessoa escolher: nenhum,
 * o ícone que gira no lugar, a barra fina no alto da janela ou a
 * porcentagem. A régua da primeira seção mede cada carregamento enquanto ele
 * acontece e mostra em que faixa de espera ele caiu.
 *
 *   Opening   abertura e laboratório: quanto demora, qual indicador, carregar
 *   Ruler     a régua da espera: o indicador certo para cada faixa de tempo
 *   Cares     os quatro cuidados, cada um liga e desliga na página
 *   Site      num site de verdade, com os casos da pesquisa
 *   Fit       onde aplicar, com o que comunica
 *   Cost      quanto custa
 *   Closing   o que não é e para ir além
 *
 * Layer desenha o que fica por cima da página (a barra do topo, o painel da
 * porcentagem, o véu que trava tudo). O laboratório (loading.js) escreve o
 * estado no elemento raiz; o theme.css esmaece e trava a página a partir dele.
 */
export default function EstadosDeCarregamento() {
  const lab = useLoading()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Ruler index={1} lab={lab} />
        <Cares index={2} lab={lab} />
        <Site index={3} />
        <Fit index={4} />
        <Cost index={5} />
        <Closing index={6} lab={lab} />
      </ConceptPage>

      <Layer lab={lab} />

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
