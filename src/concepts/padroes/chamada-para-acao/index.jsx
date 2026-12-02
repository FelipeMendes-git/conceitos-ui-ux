import { useEffect, useRef, useState } from 'react'
import ConceptPage from '../../../shared/ConceptPage.jsx'
import Cta from './Cta.jsx'
import { useCtaLab, useNextScreen } from './lab.js'
import Opening from './Opening.jsx'
import { Closing, Cost, Decisions, Fit, Site } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * CHAMADA PARA AÇÃO (SPEC-711)
 *
 * A página é uma página de conversão de verdade, sem produto inventado: ela
 * quer que o leitor siga para a próxima tela do guia. A chamada principal
 * leva para lá; a alternativa, mais fraca, para o código no GitHub. A laranja
 * só aparece na chamada.
 *
 *   Opening    abertura: a chamada da página, com quatro anotações
 *   Decisions  as quatro decisões: anatomia e laboratório
 *   Site       quatro sites medidos e a chamada dentro de um sistema
 *   Fit        o que comunica e onde aplicar
 *   Cost       quanto custa, com o peso desta página
 *   Closing    o que não é, para ir além e a chamada final
 *
 * O laboratório (lab.js) escreve as escolhas no elemento raiz; o theme.css
 * veste as chamadas, a página e o menu a partir delas.
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida
   localmente (janela de 1440 × 900 px, sem rolar): 355 kB sem compressão,
   letras incluídas. Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,35 MB'

function useInView(ref, initial) {
  const [inView, setInView] = useState(initial)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
  return inView
}

export default function ChamadaParaAcao() {
  const lab = useCtaLab()
  const next = useNextScreen('padroes/chamada-para-acao')
  const openingRef = useRef(null)
  const labRef = useRef(null)
  const finalRef = useRef(null)
  const openingInView = useInView(openingRef, true)
  const labInView = useInView(labRef, true)
  const finalInView = useInView(finalRef, false)

  // A barra de baixo tem duas funções. Em "Fixo na tela", é a chamada que
  // acompanha a leitura (some na abertura e no fim, onde a chamada já está à
  // vista). Com o laboratório mexido e fora da tela, ela oferece voltar ao
  // normal sem rolar até ele.
  const showSticky = lab.place === 'fixo' && !openingInView && !finalInView
  const showReset = !lab.pristine && !labInView
  const showBar = showSticky || showReset

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <div ref={openingRef}>
          <Opening lab={lab} next={next} />
        </div>
        <Decisions index={1} lab={lab} labRef={labRef} />
        <Site index={2} />
        <Fit index={3} />
        <Cost index={4} weight={PAGE_WEIGHT} />
        <div ref={finalRef}>
          <Closing index={5} lab={lab} next={next} />
        </div>
      </ConceptPage>

      {showBar && (
        <div className={styles.bar} role="region" aria-label="Barra de chamada">
          {showReset && (
            <button type="button" className={styles.reset} onClick={lab.reset}>
              Voltar ao normal
            </button>
          )}
          {showSticky && <Cta lab={lab} next={next} size="m" className={styles.barCta} />}
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
