import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useDark } from './dark.js'
import Opening from './Opening.jsx'
import { Cost, Fit, Origin, Reading, Sites, Tunings } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * MODO ESCURO E ESTÉTICA DARK (SPEC-116)
 *
 * A página inteira é escura, e é ela o exemplo: o laboratório da abertura
 * troca o fundo, o texto, a cor de destaque e a forma de separar as camadas
 * da página toda, menu incluído.
 *
 *   Opening   abertura e laboratório: a luz de palco e a mesa de ajustes
 *   Tunings   quatro ajustes, não uma inversão: o que é, com a escada de
 *             superfícies desta página
 *   Sites     oito pretos de verdade, medidos
 *   Reading   o preço é a leitura: o contraste desta página, ao vivo
 *   Fit       o que comunica e onde aplicar
 *   Cost      quanto custa, com o peso desta página
 *   Origin    de onde veio, o que não é e para ir além
 *
 * O laboratório (dark.js) escreve as cores no elemento raiz; o theme.css veste
 * a página e o menu a partir delas.
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900 px, sem rolar), já comprimido: cerca de
   116 kB de código e estilos, mais as letras (Newsreader, Hanken Grotesk e as
   da pele padrão, que a casca ainda baixa). Perto de 0,25 MB no total.
   Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,25 MB'

export default function EsteticaDark() {
  const lab = useDark()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Tunings index={1} lab={lab} />
        <Sites index={2} />
        <Reading index={3} lab={lab} />
        <Fit index={4} />
        <Cost index={5} weight={PAGE_WEIGHT} />
        <Origin index={6} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
