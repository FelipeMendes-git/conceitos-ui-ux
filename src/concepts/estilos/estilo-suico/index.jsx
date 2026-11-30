import { useCallback, useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import ConceptPage from '../../../shared/ConceptPage.jsx'
import Closing from './Closing.jsx'
import Cost from './Cost.jsx'
import { COMPOSITIONS } from './data.js'
import Fit from './Fit.jsx'
import { describeMeasures, useGrid } from './grid.js'
import GridOverlay from './GridOverlay.jsx'
import History from './History.jsx'
import NotThis from './NotThis.jsx'
import Opening from './Opening.jsx'
import GridDock from './parts/GridDock.jsx'
import Pieces from './Pieces.jsx'
import Rules from './Rules.jsx'
import Says from './Says.jsx'
import Sites from './Sites.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * ESTILO SUÍÇO (SPEC-112)
 *
 * A página explica o estilo suíço dentro de um site, sendo um: uma grade só,
 * uma família de letra, tudo à esquerda, e um vermelho que só aparece como
 * sinal. Fala a língua de um site de serviço (sumário, regras, fichas,
 * quadros de dados), com o conteúdo dela mesma.
 *
 *   GridOverlay  a grade à mostra, por cima da página inteira
 *   GridDock     "Esconder a grade" preso ao pé da janela, com a grade à mostra
 *   Opening      abertura: o cartaz, o sumário e o laboratório
 *   Rules        as seis regras, cada uma cumprida pelo próprio bloco
 *   Pieces       ficha técnica: as peças de um site no estilo
 *   Sites        quadro de dados: sete sites medidos, e esta página
 *   Fit          tabela comparativa: cartaz na vitrine, sistema na tarefa
 *   Says         o que comunica
 *   Cost         ficha de custos
 *   History      cronologia: de onde vem, na web
 *   NotThis      enganos ao lado das correções: o que não é
 *   Closing      rodapé em grade: para ir além
 *
 * O laboratório mexe na estrutura da própria página: mostra a grade (do menu
 * ao rodapé) e rearruma a abertura em quatro composições na mesma grade.
 */
export default function EstiloSuico() {
  const grid = useGrid()
  // Duas medidas da mesma escolha: "selected" é a opção marcada no seletor,
  // que muda na hora do clique; "composition" é o arranjo da abertura, que
  // muda dentro da troca animada, um quadro depois. Separadas, um segundo
  // clique rápido nunca se perde enquanto a animação anterior começa.
  const [selected, setSelected] = useState('bandeira')
  const [composition, setComposition] = useState('bandeira')
  const [measures, setMeasures] = useState(null)
  const [titleSize, setTitleSize] = useState(null)
  // O que um leitor de tela ouve quando algo muda na página.
  const [announcement, setAnnouncement] = useState('')

  const compose = useCallback(
    (next) => {
      const item = COMPOSITIONS.find((entry) => entry.id === next)
      setSelected(next)
      let applied = false
      const apply = () => {
        if (applied) return
        applied = true
        flushSync(() => setComposition(next))
      }
      // A troca animada só onde o navegador sabe fazê-la e quem lê não pediu
      // menos movimento; nos outros casos, a troca é instantânea.
      if (!grid.calm && document.startViewTransition) {
        const transition = document.startViewTransition(apply)
        // Uma troca rápida interrompe a anterior. A página já mudou; só a
        // animação da anterior foi pulada, e isso não é erro.
        const ignore = () => {}
        transition.ready.catch(ignore)
        transition.finished.catch(ignore)
        transition.updateCallbackDone.catch(ignore)
        // Se o navegador não desenhar o próximo quadro logo (aba em segundo
        // plano, máquina ocupada), a troca não pode ficar esperando: pula a
        // animação, e a composição muda na hora.
        window.setTimeout(() => {
          if (!applied) transition.skipTransition()
        }, 250)
      } else {
        apply()
      }
      setAnnouncement(`Composição ${item.name}. ${item.caption}`)
    },
    [grid.calm],
  )

  // A grade liga e desliga por três caminhos (os dois botões e a tecla Esc);
  // o anúncio acompanha o estado, venha de onde vier. As medidas vêm de uma
  // referência: mudar o tamanho da janela não repete o anúncio.
  const measuresRef = useRef(measures)
  useEffect(() => {
    measuresRef.current = measures
  }, [measures])
  const lastShown = useRef(grid.shown)
  useEffect(() => {
    if (lastShown.current === grid.shown) return
    lastShown.current = grid.shown
    const current = measuresRef.current
    setAnnouncement(
      grid.shown
        ? `Grade à mostra${current ? `: ${describeMeasures(current)}` : ''}. Esc esconde a grade.`
        : 'Grade escondida.',
    )
  }, [grid.shown])

  return (
    <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
      <GridOverlay state={grid.state} onMeasure={setMeasures} />
      <Opening
        composition={composition}
        selected={selected}
        onCompose={compose}
        grid={grid}
        measures={measures}
        onTitleSize={setTitleSize}
      />
      <Rules grid={grid} measures={measures} titleSize={titleSize} />
      <Pieces />
      <Sites />
      <Fit titleSize={titleSize} />
      <Says />
      <Cost />
      <History />
      <NotThis />
      <Closing />
      <GridDock grid={grid} />
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
    </ConceptPage>
  )
}
