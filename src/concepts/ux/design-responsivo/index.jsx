import ConceptPage from '../../../shared/ConceptPage.jsx'
import Handle from './Handle.jsx'
import { useSheet } from './lab.js'
import Panorama from './Panorama.jsx'
import Pieces from './Pieces.jsx'
import Ruler from './Ruler.jsx'
import { Closing, Cost, Fit, Mixups, Reasons, Says, Steps, World } from './Sections.jsx'
import styles from './sheet.module.css'
import page from './styles.module.css'
import './theme.css'

/*
 * DESIGN RESPONSIVO (SPEC-906)
 *
 * A página é uma folha sobre uma mesa, e a largura da folha está na mão de quem
 * lê. O CSS mede a folha, não a janela (consultas de contêiner): por isso tudo
 * se rearruma aqui mesmo, sem mudar o tamanho do navegador.
 *
 *   Ruler     a régua: os dois jeitos, as quatro larguras e o que mudou
 *   Handle    o puxador coral na borda da folha
 *   Panorama  a imagem que muda de recorte
 *   Pieces    as seis peças que se rearrumam, com o estado de agora
 *   Reasons   por que o celular vem primeiro
 *   Steps     o que fazer quando falta espaço
 *   Says      o que comunica
 *   World     no mundo real: a tabela que vira fichas
 *   Fit       onde funciona
 *   Cost      quanto custa
 *   Mixups    o que se confunde com responsivo
 *   Closing   de onde veio e para ir além
 */
export default function DesignResponsivo() {
  const sheet = useSheet()

  return (
    <>
      <Ruler sheet={sheet} />

      <div ref={sheet.deskRef} className={styles.desk}>
        <div className={styles.sheet}>
          <Handle sheet={sheet} />
          <div className={styles.content}>
            <ConceptPage
              className={page.page}
              headerClassName={page.opening}
              lede="Um site só, que se rearruma para cada largura de tela. Esta página é uma folha: puxe a borda coral e veja."
            >
              <Panorama />
              <Pieces sheet={sheet} />
              <Reasons />
              <Steps />
              <Says />
              <World />
              <Fit />
              <Cost />
              <Mixups />
              <Closing />
            </ConceptPage>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {sheet.announcement}
      </p>
    </>
  )
}
