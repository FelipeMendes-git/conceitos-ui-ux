import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useMaterial } from './material.js'
import Opening from './Opening.jsx'
import { Cost, Fit, Layers, Origin, Palette, Pieces } from './Sections.jsx'
import md from './parts/md.module.css'
import './theme.css'
import styles from './styles.module.css'

/*
 * MATERIAL DESIGN (SPEC-108)
 *
 * A página é feita em Material: todas as cores saem de uma cor de origem,
 * cada peça tem um papel com um tom fixo, a altura é dita pelo tom e as
 * peças são as do kit (gaveta de navegação, botões segmentados, cartões,
 * selos, botão flutuante).
 *
 *   Opening  abertura e laboratório: cor de origem, tema e versão
 *            (2014, 2021, 2025), que mudam a página e o menu
 *   Palette  uma cor vira a página inteira: as famílias de tons
 *   Layers   a altura virou tom: as cinco camadas de superfície
 *   Pieces   um kit de peças com regras, e o Material Expressivo
 *   Fit      o que comunica e onde aplicar
 *   Cost     quanto custa, com o peso desta página
 *   Origin   de onde veio, o que não é e para ir além
 *
 * O laboratório (material.js) calcula as cores e as escreve no elemento
 * raiz; o theme.css veste a página e o menu a partir delas.
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900 px, sem rolar), já com o código
   comprimido: cerca de 110 kB de código e estilos, 58 kB da Roboto Flex
   (só os eixos de peso e largura) e as letras da pele padrão, que a casca
   ainda baixa. Perto de 0,3 MB no total. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,3 MB'

export default function MaterialDesign() {
  const lab = useMaterial()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Palette index={1} lab={lab} />
        <Layers index={2} lab={lab} />
        <Pieces index={3} era={lab.era} />
        <Fit index={4} era={lab.era} />
        <Cost index={5} era={lab.era} weight={PAGE_WEIGHT} />
        <Origin index={6} era={lab.era} />
      </ConceptPage>

      {/* O botão flutuante: a ação principal da tela, que só aparece quando
          há algo para desfazer. */}
      {!lab.pristine && (
        <button type="button" className={md.fab} onClick={lab.reset}>
          <svg className={md.fabIcon} viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" />
          </svg>
          Voltar ao começo
        </button>
      )}

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
