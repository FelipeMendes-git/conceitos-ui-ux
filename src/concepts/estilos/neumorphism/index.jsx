import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useNeu } from './neu.js'
import Opening from './Opening.jsx'
import { Contrast, Cost, Fit, Origin, Parts, Site } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * NEUMORPHISM (SPEC-104)
 *
 * A página inteira é uma superfície de uma cor só. Toda peça tem a cor do
 * fundo e é desenhada por duas sombras, que seguem uma única luz. O menu é
 * mais uma peça saltada, com o item atual afundado.
 *
 *   Opening   abertura e laboratório: o botão giratório da luz, o relevo,
 *             o contraste e a superfície, que mudam a página e o menu
 *   Parts     uma superfície, duas sombras: o que é
 *   Contrast  o preço é o contraste: réguas que medem esta página ao vivo
 *   Site      num site de verdade: onde entra e onde sai
 *   Fit       o que comunica e onde aplicar
 *   Cost      quanto custa, com o peso desta página
 *   Origin    de onde veio, o que não é e para ir além
 *
 * O laboratório (neu.js) escreve as escolhas no elemento raiz; o theme.css
 * veste a página e o menu a partir delas.
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900 px, sem rolar), já com o código
   comprimido: cerca de 110 kB de código e estilos, mais as letras (Outfit e
   as da pele padrão, que a casca ainda baixa). Perto de 0,27 MB no total.
   Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,27 MB'

export default function Neumorphism() {
  const lab = useNeu()

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Parts index={1} />
        <Contrast index={2} lab={lab} />
        <Site index={3} />
        <Fit index={4} />
        <Cost index={5} weight={PAGE_WEIGHT} />
        <Origin index={6} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
