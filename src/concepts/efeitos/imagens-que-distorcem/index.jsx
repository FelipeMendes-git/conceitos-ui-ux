import ConceptPage from '../../../shared/ConceptPage.jsx'
import Opening from './Opening.jsx'
import { Closing, Cost, Effects, Fit, Site, World } from './Sections.jsx'
import { useDistort } from './useDistort.js'
import './theme.css'
import styles from './styles.module.css'

/*
 * IMAGENS QUE SE DISTORCEM (SPEC-507)
 *
 * Todas as fotos desta página se distorcem: ondulam, incham, entortam com a
 * rolagem, separam as cores ou viram mosaico, conforme o efeito escolhido.
 * Não há maquete nem foto de exemplo: as fotos da própria página (seis
 * imagens de satélite em domínio público) são o exemplo.
 *
 *   Opening   abertura e laboratório: a foto grande que troca derretendo,
 *             o efeito (veste todas as fotos e o destaque da página), a
 *             força e o botão de parar
 *   Effects   os cinco efeitos, cada um com uma foto e o botão de vestir
 *             a página com ele
 *   Site      num site de verdade: onde entra e onde fica de fora
 *   Fit       onde aplicar, com o que comunica
 *   Cost      quanto custa: peso, placa de vídeo, produção, menos movimento
 *   World     no mundo real
 *   Closing   o que não é e para ir além
 *
 * O motor (engine.js) é escrito à mão sobre o desenho da placa de vídeo,
 * sem biblioteca. Quem pede menos movimento no aparelho recebe as fotos
 * paradas; o aparelho sem placa de vídeo recebe as fotos comuns.
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900 px, rolando até o fim), com a compressão
   gzip que a Vercel aplica ao código e aos estilos, letras incluídas: cerca
   de 1.410 kB, dos quais 1.120 kB são as seis fotos, 15 kB o código desta
   tela (motor incluído) e o resto, as letras e a casca. Se a tela mudar,
   medir de novo. */
const PAGE_WEIGHT = '1,4 MB'

export default function ImagensQueDistorcem() {
  const lab = useDistort()

  return (
    <>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Effects index={1} lab={lab} />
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
