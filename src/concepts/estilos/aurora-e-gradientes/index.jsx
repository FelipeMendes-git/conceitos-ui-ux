import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useAurora } from './aurora.js'
import Opening from './Opening.jsx'
import { Cost, Fit, Layers, Reading, Site, Who } from './Sections.jsx'
import Sky, { EdgeGlow } from './Sky.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * AURORA E GRADIENTES (SPEC-111)
 *
 * A página inteira é uma aurora: manchas de cor compridas e borradas, que
 * derivam devagar atrás de tudo, menu incluído. O texto é liso e fica sobre
 * o escuro.
 *
 *   Opening   abertura e laboratório: cores, intensidade e movimento da
 *             aurora da página inteira
 *   Layers    cinco camadas: a página desmontada, uma camada por vez
 *   Reading   o texto fica fora da luz: o contraste desta aurora, ao vivo
 *   Site      num site de verdade: onde entra e onde sai
 *   Fit       o que comunica e onde aplicar
 *   Cost      quanto custa, com o peso desta página
 *   Who       quem usa (medido por nós), de onde veio, o que não é
 *
 * O estado mora em aurora.js e é escrito no elemento raiz; o theme.css e o
 * céu (Sky.jsx) se vestem a partir dele.
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900 px, sem rolar), com o código comprimido:
   código, estilos e as letras (Instrument Serif e Onest, mais as da pele
   padrão, que a casca ainda baixa). Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,3 MB'

export default function AuroraEGradientes() {
  const aurora = useAurora()

  return (
    <>
      <Sky />
      <EdgeGlow flash={aurora.flash} />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening aurora={aurora} />
        <Layers index={1} aurora={aurora} />
        <Reading index={2} aurora={aurora} />
        <Site index={3} />
        <Fit index={4} />
        <Cost index={5} weight={PAGE_WEIGHT} />
        <Who index={6} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {aurora.announcement}
      </p>
    </>
  )
}
