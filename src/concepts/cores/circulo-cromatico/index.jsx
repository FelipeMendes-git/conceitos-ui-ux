import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useCirculo } from './color.js'
import Opening from './Opening.jsx'
import Pieces from './Pieces.jsx'
import { Closing, Cost, Fit, History, Site } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * CÍRCULO CROMÁTICO (SPEC-301)
 *
 * A abertura é o laboratório: um círculo grande em que se escolhe a cor, e
 * controles que pintam a página inteira a partir dela (esquema, saturação,
 * luminosidade e círculo do pintor ou da tela). Cada faixa da página tira a
 * sua cor de uma fatia do círculo; o esquema decide qual.
 *
 *   Opening   abertura e laboratório
 *   Pieces    as seis peças: a anatomia, cada uma acesa no seu círculo
 *   Site      num site de verdade: de que fatia sai cada cor da interface
 *   Fit       onde aplicar
 *   Cost      quanto custa, com o peso desta página
 *   History   de onde vem, até os celulares de hoje
 *   Closing   o que não é e para ir além
 *
 * O laboratório (color.js) escreve as medidas no elemento raiz; o theme.css
 * e as faixas (parts/Block) vestem a página e o menu a partir delas.
 */

/* O peso desta página, medido na versão de produção em 2026-12-01 (janela de
   1440 × 900 px, sem rolar, código comprimido como a Vercel entrega): 284 kB.
   São cerca de 15 kB de código e estilos da tela, 95 kB da casca, 27 kB da
   letra da tela (Jost) e o resto das letras da pele padrão, que a casca ainda
   baixa. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,28 MB'

export default function CirculoCromatico() {
  const lab = useCirculo()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Pieces index={1} lab={lab} />
        <Site index={2} lab={lab} />
        <Fit index={3} lab={lab} />
        <Cost index={4} lab={lab} weight={PAGE_WEIGHT} />
        <History index={5} lab={lab} />
        <Closing index={6} lab={lab} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
