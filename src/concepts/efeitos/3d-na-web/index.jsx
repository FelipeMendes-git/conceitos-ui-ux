import ConceptPage from '../../../shared/ConceptPage.jsx'
import Opening from './Opening.jsx'
import Scene from './parts/Scene.jsx'
import { Closing, Cost, Fit, Pieces, Site, World } from './Sections.jsx'
import { useStage } from './useStage.js'
import './theme.css'
import styles from './styles.module.css'

/*
 * 3D NA WEB (SPEC-501)
 *
 * A página inteira fica na frente de uma cena 3D que cobre a janela, atrás
 * do menu também. O título da abertura é a própria cena: "3D na web" em
 * letras de volume, com luz e sombra, que se inclinam para o mouse e giram
 * quando arrastadas. Formas sólidas flutuam a distâncias diferentes. Os
 * blocos de texto ficam em painéis lisos, para a leitura não disputar com a
 * cena.
 *
 *   Opening   abertura e laboratório: material, luz (veste a página
 *             inteira), profundidade das letras, os números ao vivo e o
 *             botão de parar
 *   Pieces    as seis peças: a anatomia, cada uma liga e desliga na cena
 *   Site      num site de verdade: onde entra e em que dose
 *   Fit       onde aplicar, com o que comunica
 *   Cost      quanto custa: peso, placa de vídeo, produção, menos movimento
 *   World     no mundo real
 *   Closing   o que não é e para ir além
 *
 * A cena (stage.js) usa Three.js, e só esta tela baixa a biblioteca. Quem
 * pede menos movimento no aparelho recebe a cena parada; o aparelho que não
 * acompanha recebe menos nitidez e uma sombra mais simples; o navegador sem
 * placa de vídeo recebe o título em texto.
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900 px, sem rolar), com a compressão gzip que
   a Vercel aplica ao código e aos estilos, letras incluídas: cerca de 365 kB,
   dos quais 154 kB são o código desta tela (Three.js incluído) e o resto, as
   letras e a casca. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,4 MB'

export default function TresDNaWeb() {
  const lab = useStage()

  return (
    <>
      <Scene lab={lab} />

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
