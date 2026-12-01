import ConceptPage from '../../../shared/ConceptPage.jsx'
import Opening from './Opening.jsx'
import Scene from './parts/Scene.jsx'
import { Closing, Cost, Fit, Pieces, Site, World } from './Sections.jsx'
import { useCamera } from './useCamera.js'
import './theme.css'
import styles from './styles.module.css'

/*
 * CÂMERA GUIADA PELA ROLAGEM (SPEC-504)
 *
 * A página inteira fica na frente de uma cena 3D que cobre a janela, atrás
 * do menu também. Rolar a página empurra a câmera por essa cena: cada seção
 * é um quadro, com uma peça própria, e a câmera viaja de uma para a outra na
 * passagem entre as seções. O texto fica à esquerda, em painéis lisos; em
 * telas largas a direita fica livre para o quadro.
 *
 *   Opening   abertura e laboratório: trajeto, lente, quadro ao vivo e o
 *             botão de parar
 *   Pieces    as seis peças: a anatomia, cada uma liga e desliga na página
 *   Site      num site de verdade: onde entra e em que dose
 *   Fit       onde aplicar, com o que comunica
 *   Cost      quanto custa: peso, placa de vídeo, produção, menos movimento
 *   World     no mundo real
 *   Closing   o que não é e para ir além
 *
 * A cena (stage.js) usa Three.js, e só as telas de 3D baixam a biblioteca.
 * A rolagem nunca é travada nem acelerada: a câmera só lê onde ela está.
 * Quem pede menos movimento no aparelho recebe a câmera parada, que troca de
 * quadro por cortes; o aparelho que não acompanha recebe menos nitidez; o
 * navegador sem placa de vídeo recebe um céu pintado.
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900 px, sem rolar), com a compressão gzip que
   a Vercel aplica ao código e aos estilos, letras incluídas: cerca de 480 kB,
   dos quais 155 kB são o código desta tela (Three.js incluído) e o resto, as
   letras e a casca. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,5 MB'

export default function CameraNaRolagem() {
  const lab = useCamera()

  return (
    <>
      <Scene lab={lab} />

      <div ref={lab.pageRef}>
        <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
          <Opening lab={lab} />
          <Pieces index={1} lab={lab} />
          <Site index={2} />
          <Fit index={3} />
          <Cost index={4} weight={PAGE_WEIGHT} lab={lab} />
          <World index={5} />
          <Closing index={6} lab={lab} />
        </ConceptPage>
      </div>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
