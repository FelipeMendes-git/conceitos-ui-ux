import ConceptPage from '../../../shared/ConceptPage.jsx'
import Opening from './Opening.jsx'
import { usePalette } from './palette.js'
import { Closing, Cost, Neutrals, Scale, States, Systems, Fit } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * CONSTRUINDO UMA PALETA
 *
 * A página inteira é pintada com uma paleta calculada a partir de uma cor
 * só, pelo método que a tela ensina: uma escada de doze tons da cor de
 * partida, doze cinzas e quatro cores de aviso. Não existe nenhuma outra cor
 * na página. Trocar a cor de partida repinta tudo, do menu ao rodapé.
 *
 *   Opening   a escada de tons e a cor de partida (laboratório)
 *   Scale     o trabalho de cada degrau, com 3, 5 ou 12 tons
 *   Neutrals  os cinzas, puros ou puxados para a cor
 *   States    as cores de aviso, como avisos desta página sobre ela mesma
 *   Fit       onde serve
 *   Cost      quanto custa
 *   Systems   quem faz assim
 *   Closing   para ir além
 */
export default function ConstruindoUmaPaleta() {
  const lab = usePalette()

  return (
    <>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <div className={styles.column}>
          <Scale lab={lab} />
          <Neutrals lab={lab} />
          <States lab={lab} />
          <Fit />
          <Cost />
          <Systems />
          <Closing />
        </div>
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
