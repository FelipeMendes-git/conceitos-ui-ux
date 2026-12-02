import { useEffect, useRef, useState } from 'react'
import ConceptPage from '../../../shared/ConceptPage.jsx'
import { useNavLab } from './lab.js'
import Opening from './Opening.jsx'
import { Closing, Cost, Fit, Patterns, Site } from './Sections.jsx'
import TabBar from './TabBar.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * PADRÕES DE NAVEGAÇÃO
 *
 * A página não desenha um menu de exemplo: o exemplo é a navegação do
 * próprio guia. O laboratório troca o menu do guia entre os quatro padrões
 * (lateral, topo, gaveta, abas embaixo), e a abertura é uma placa de
 * sinalização que aponta para cada peça real: o menu, o "você está aqui",
 * a trilha e o anterior/próxima do fim.
 *
 * Tudo o que navega é verde-placa; onde você está, amarelo.
 *
 *   Opening   abertura: trilha, título e a placa
 *   Patterns  troque a navegação do guia (laboratório)
 *   Site      quatro sites medidos e a navegação dentro de um sistema
 *   Fit       o que comunica e qual padrão serve a cada tipo de site
 *   Cost      quanto custa, com o peso desta página
 *   Closing   o que não é e para ir além
 */

/* O peso desta página, medido na versão de produção servida localmente em
   2026-12-01 (janela de 1440 × 900 px, sem rolar): 356 kB sem compressão,
   letras incluídas (110 kB comprimidos). Se a tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,35 MB'

function useInView(ref) {
  const [inView, setInView] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
  return inView
}

export default function Navegacao() {
  const lab = useNavLab()
  const labRef = useRef(null)
  const labInView = useInView(labRef)

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} />
        <Patterns index={1} lab={lab} labRef={labRef} />
        <Site index={2} />
        <Fit index={3} />
        <Cost index={4} weight={PAGE_WEIGHT} />
        <Closing index={5} />
      </ConceptPage>

      {lab.pattern === 'abas' && <TabBar />}

      {/* Com o menu trocado e o laboratório fora da tela, um atalho para
          voltar ao menu de sempre sem procurar o laboratório. */}
      {!lab.pristine && !labInView && (
        <button type="button" className={styles.reset} onClick={lab.reset}>
          Voltar ao menu lateral
        </button>
      )}

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
