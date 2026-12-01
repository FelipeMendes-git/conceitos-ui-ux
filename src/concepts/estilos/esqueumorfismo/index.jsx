import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useSkeuo } from './skeuo.js'
import Opening from './Opening.jsx'
import { Anatomy, Cost, Fit, Origin, Signals, Site } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * ESQUEUMORFISMO (SPEC-107)
 *
 * A página é uma mesa: o fundo e o menu são de couro, madeira ou feltro; o
 * texto mora em fichas de papel pousadas sobre ela; os controles ficam numa
 * placa de metal com parafusos.
 *
 *   Opening   abertura e laboratório: a chave "quanto de objeto" (plano,
 *             só o toque, objeto inteiro) e o material da mesa, que mudam
 *             a página inteira e o menu
 *   Anatomy   o que faz uma tela parecer objeto
 *   Signals   o objeto ensina o uso (e os ícones que sobraram dele)
 *   Site      num site, hoje: onde entra e onde sai
 *   Fit       o que comunica e onde aplicar
 *   Cost      quanto custa, com o peso desta página
 *   Origin    de onde veio, o que não é e para ir além
 *
 * O laboratório (skeuo.js) escreve as escolhas no elemento raiz; o theme.css
 * veste a página e o menu a partir delas.
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900 px, sem rolar), com o código comprimido:
   código, estilos e as duas letras (Zilla Slab e Alegreya), mais as letras
   da pele padrão que a casca ainda baixa. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,3 MB'

/* Os degradês com que os ícones da seção 2 são pintados no objeto inteiro.
   Ficam num desenho invisível; os ícones apontam para eles pelo nome. */
function Gradients() {
  return (
    <svg className={styles.defs} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="skg-metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2f4f6" />
          <stop offset="0.45" stopColor="#b8bec7" />
          <stop offset="0.55" stopColor="#d9dde2" />
          <stop offset="1" stopColor="#7d848e" />
        </linearGradient>
        <linearGradient id="skg-paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dedbd2" />
        </linearGradient>
        <linearGradient id="skg-plastic" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4f7fc8" />
          <stop offset="0.5" stopColor="#24529a" />
          <stop offset="1" stopColor="#163a72" />
        </linearGradient>
        <linearGradient id="skg-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b6068" />
          <stop offset="0.5" stopColor="#2a2d32" />
          <stop offset="1" stopColor="#111316" />
        </linearGradient>
        <linearGradient id="skg-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2605a" />
          <stop offset="0.5" stopColor="#b3302c" />
          <stop offset="1" stopColor="#7d1b19" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export default function Esqueumorfismo() {
  const lab = useSkeuo()

  return (
    <>
      <div className={styles.desk} aria-hidden="true" />
      <Gradients />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Anatomy index={0} />
        <Signals index={1} />
        <Site index={2} />
        <Fit index={3} />
        <Cost index={4} weight={PAGE_WEIGHT} />
        <Origin index={5} />
      </ConceptPage>

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
