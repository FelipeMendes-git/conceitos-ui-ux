import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useHarmony } from './harmony.js'
import Opening from './Opening.jsx'
import { Closing, Cost, Dose, Fit, Recipes, Sites } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * HARMONIAS DE CORES (SPEC-302)
 *
 * A página está pintada com uma harmonia. A abertura é o laboratório: a
 * receita e a cor de partida, na régua de matizes. A segunda seção traz o
 * outro controle, a dose: uma cor manda ou todas com a mesma força. Cada
 * troca repinta a página inteira, do menu ao rodapé; as faixas das seções
 * giram pelas cores da receita.
 *
 *   Opening   abertura e laboratório
 *   Recipes   as seis receitas, cada uma a partir da cor atual
 *   Dose      uma cor manda: os papéis das cores num site
 *   Sites     seis sites medidos
 *   Fit       onde aplicar
 *   Cost      quanto custa, com o peso desta página
 *   Closing   o que não é, de onde vem e para ir além
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900, sem rolar): 347 kB sem compressão,
   letras incluídas (Red Hat Display e Red Hat Text, mais as da pele padrão,
   que a casca ainda baixa). As receitas não pesam nada: trocar de cor não
   baixa arquivo. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,35 MB'

export default function Harmonias() {
  const lab = useHarmony()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Recipes index={1} lab={lab} />
        <Dose index={2} lab={lab} />
        <Sites index={3} />
        <Fit index={4} />
        <Cost index={5} weight={PAGE_WEIGHT} />
        <Closing index={6} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
