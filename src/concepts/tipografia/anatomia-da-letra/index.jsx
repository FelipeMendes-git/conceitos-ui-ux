import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useAnatomy } from './lab.js'
import Opening from './Opening.jsx'
import { Closing, Cost, Family, Fit, Groups, Lines, Parts, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * ANATOMIA DA LETRA E FAMÍLIAS (SPEC-201)
 *
 * A página inteira é uma família só, a Roboto Serif. Os títulos levam as
 * réguas da letra (linha de base, altura-x, maiúsculas, ascendente e
 * descendente), medidas da própria fonte no navegador. O laboratório, na
 * abertura, muda o peso, a largura e o estilo da família na página toda e
 * liga as réguas em todo o texto.
 *
 *   Opening   abertura e laboratório
 *   Lines     as cinco linhas
 *   Parts     as partes do desenho, pintadas na letra da página
 *   Family    uma família: pesos, itálico e tamanho óptico
 *   Groups    as seis famílias de letra
 *   Fit       onde aplicar
 *   Cost      quanto custa, com o peso desta página
 *   World     no mundo real, medido, com a origem em uma frase
 *   Closing   o que não é e para ir além
 */

/* O que esta página baixa de letra, medido em 2026-12-01 nos arquivos que o
   Google Fonts entrega a um Chrome atual: Roboto Serif romana 428 kB e
   itálica 370 kB (só o alfabeto latino), mais 70 kB das cinco letras dos
   grupos, pedidas só com as letras usadas. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '≈ 870 kB'

export default function AnatomiaDaLetra() {
  const lab = useAnatomy()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Lines index={1} />
        <Parts index={2} />
        <Family index={3} lab={lab} />
        <Groups index={4} />
        <Fit index={5} />
        <Cost index={6} weight={PAGE_WEIGHT} />
        <World index={7} />
        <Closing index={8} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
