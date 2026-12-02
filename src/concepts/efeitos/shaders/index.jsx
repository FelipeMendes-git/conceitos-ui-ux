import ConceptPage from '../../../shared/ConceptPage.jsx'
import Opening from './Opening.jsx'
import Surface from './parts/Surface.jsx'
import { Closing, Cost, Fit, Pieces, Site, World } from './Sections.jsx'
import { useShader } from './useShader.js'
import './theme.css'
import styles from './styles.module.css'

/*
 * SHADERS E TEXTURAS VIVAS (SPEC-503)
 *
 * A página inteira fica sobre uma superfície viva, pintada por um shader que
 * cobre a janela, atrás do menu também. O título "Shaders" é pintado pelo
 * mesmo shader, por dentro das letras, sobre um papel que ele também pinta.
 * O texto fica em folhas de papel lisas; a textura aparece pelos vãos.
 *
 *   Opening   abertura e laboratório: matéria (veste a página inteira),
 *             escala, velocidade, os números ao vivo e o botão de parar
 *   Pieces    as seis peças: a anatomia, cada uma liga e desliga no fundo
 *   Site      num site de verdade: onde entra e em que dose
 *   Fit       onde aplicar, com o que comunica
 *   Cost      quanto custa: peso, placa de vídeo ao vivo, produção, menos movimento
 *   World     no mundo real
 *   Closing   o que não é e para ir além
 *
 * O shader (stage.js) é escrito à mão, sem biblioteca. Quem pede menos
 * movimento recebe a textura parada; o aparelho que não acompanha recebe
 * menos nitidez; sem placa de vídeo, um degradê fixo e o título em texto.
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900 px, sem rolar), com a compressão gzip que
   a Vercel aplica ao código e aos estilos, letras incluídas. Se a tela mudar,
   medir de novo. */
const PAGE_WEIGHT = '0,3 MB'

export default function Shaders() {
  const lab = useShader()

  return (
    <>
      <Surface lab={lab} />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Pieces index={1} lab={lab} />
        <Site index={2} />
        <Fit index={3} />
        <Cost index={4} weight={PAGE_WEIGHT} lab={lab} />
        <World index={5} />
        <Closing index={6} lab={lab} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
