import ConceptPage from '../../../shared/ConceptPage.jsx'
import Opening from './Opening.jsx'
import Sky from './parts/Sky.jsx'
import { Closing, Cost, Fit, Pieces, Site, World } from './Sections.jsx'
import { useParticles } from './useParticles.js'
import './theme.css'
import styles from './styles.module.css'

/*
 * PARTÍCULAS (SPEC-502)
 *
 * A página inteira fica sobre um céu de partículas que cobre a janela, atrás
 * do menu também. O nome da abertura é desenhado só com partículas. Os
 * blocos de texto ficam em painéis lisos, para a leitura não disputar com o
 * movimento.
 *
 *   Opening   abertura e laboratório: movimento, paleta, quantidade,
 *             velocidade, os números ao vivo e o botão de parar
 *   Pieces    as seis peças: a anatomia, cada uma liga e desliga na página
 *   Site      num site de verdade: onde entra e em que dose (com confete)
 *   Fit       onde aplicar, com o que comunica
 *   Cost      quanto custa: peso, processador, celular fraco, menos movimento
 *   World     no mundo real
 *   Closing   o que não é e para ir além
 *
 * O motor (engine.js) é escrito à mão sobre o canvas 2D, sem biblioteca, e
 * só esta tela o baixa. Quem pede menos movimento no aparelho recebe a cena
 * parada; o aparelho que não acompanha recebe metade das partículas.
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900 px, sem rolar), com a compressão gzip que
   a Vercel aplica ao código e aos estilos, letras incluídas: cerca de 335 kB,
   dos quais 13 kB são o código desta tela (motor incluído) e o resto, as
   letras e a casca. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,3 MB'

export default function Particulas() {
  const lab = useParticles()

  return (
    <>
      <Sky lab={lab} />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Pieces index={1} lab={lab} />
        <Site index={2} lab={lab} />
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
