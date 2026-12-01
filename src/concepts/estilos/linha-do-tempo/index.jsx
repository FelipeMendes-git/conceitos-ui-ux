import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useEra } from './era.js'
import Opening from './Opening.jsx'
import { Branches, Pendulum, SameButton, Wave } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * LINHA DO TEMPO DOS ESTILOS (SPEC-117)
 *
 * Uma tela de síntese: dezoito anos de estilos de interface, de 2007 a 2025,
 * cada um nascido do problema que o anterior deixou. A página não tem pele
 * própria: veste a época escolhida na régua da abertura, menu incluído.
 *
 *   Opening     abertura e laboratório: a régua de sete épocas, que muda a
 *               página inteira, e o que cada época respondeu, trouxe e deixou
 *   Pendulum    o pêndulo entre imitar objetos e assumir a tela
 *   SameButton  o mesmo botão nas sete épocas: o que muda e o que fica
 *   Branches    os estilos que nasceram ao lado, voltam ou ficam fora da onda
 *   Wave        seguir a onda ou ficar na base: o que comunica, onde serve,
 *               quanto custa
 *
 * O estado (a época atual) mora em era.js; o theme.css faz o resto.
 */
export default function LinhaDoTempo() {
  const lab = useEra()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Pendulum index={1} lab={lab} />
        <SameButton index={2} lab={lab} />
        <Branches index={3} />
        <Wave index={4} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
