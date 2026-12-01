import { useRef } from 'react'
import ConceptPage from '../../../shared/ConceptPage.jsx'
import Brakes from './Brakes.jsx'
import Clocks from './Clocks.jsx'
import Closing from './Closing.jsx'
import Cost from './Cost.jsx'
import Fit from './Fit.jsx'
import { useJourney, useMotion, useShellOffset } from './motion.js'
import Opening from './Opening.jsx'
import Says from './Says.jsx'
import Scene from './Scene.jsx'
import Signals from './Signals.jsx'
import Sites from './Sites.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * ANIMAÇÕES DE ROLAGEM (SPEC-803)
 *
 * A página explica o movimento que responde à rolagem sendo movida por ela.
 * Quem anima é o próprio navegador: nenhuma ferramenta de animação é baixada.
 * Ao chegar, nada se mexe; tudo o que se move responde ao gesto de quem lê.
 *
 * Cada bloco tem um comportamento de rolagem, e ele é o assunto do bloco:
 *
 *   Opening  abertura: a palavra cortada pela dobra, o campo de cor que sobe
 *            por trás dela e as letras que giram
 *   Clocks   dois relógios: a mesma animação disparada e amarrada (laboratório)
 *   Signals  o que a página lê do gesto: entrada, posição, sentido e pressa
 *   Scene    a única cena presa: a história do conceito andando de lado
 *   Brakes   cinco freios: parado de propósito
 *   Sites    seis sites medidos, numa galeria que encaixa e inclina os cartões
 *   Fit      onde serve: seis tipos de site, em faixas que empilham e recuam
 *   Says     o que comunica: um título enorme que atravessa a janela de lado
 *   Cost     quanto custa: números que correm e fios que se desenham
 *   Closing  para ir além
 *
 * Os títulos dos blocos chegam "rolando", palavra por palavra (parts/Title).
 *
 * O fundo troca de matiz ao longo da página (de coral a verde), e o menu,
 * transparente nesta tela, troca junto. O interruptor de movimento (na
 * abertura e nos freios) e o pedido do aparelho desligam tudo o que gira,
 * desliza, inclina ou prende; o conteúdo fica inteiro.
 */
export default function AnimacoesDeRolagem() {
  const motion = useMotion()
  const rootRef = useRef(null)
  const backdropRef = useRef(null)
  useShellOffset(rootRef)
  useJourney(rootRef, backdropRef)

  return (
    <div ref={rootRef}>
      <div ref={backdropRef} className={styles.backdrop} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <div className={styles.progress} aria-hidden="true">
          <span className={styles.progressFill} />
          <span className={styles.progressTip} />
        </div>

        <Opening motion={motion} />
        <Clocks motion={motion} />
        <Signals motion={motion} />
        <Scene motion={motion} />
        <Brakes motion={motion} />
        <Sites motion={motion} />
        <Fit motion={motion} />
        <Says />
        <Cost motion={motion} />
        <Closing />
      </ConceptPage>
    </div>
  )
}
