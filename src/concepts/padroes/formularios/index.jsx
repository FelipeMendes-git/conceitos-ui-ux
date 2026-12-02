import { useEffect, useRef, useState } from 'react'
import ConceptPage from '../../../shared/ConceptPage.jsx'
import Lab from './Lab.jsx'
import { useCleanRoot, useFormLab, usePageSettings } from './lab.js'
import PageForm from './PageForm.jsx'
import { Closing, Cost, Fit, Site } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * FORMULÁRIOS
 *
 * A página tem um formulário de verdade, "Ajuste esta página", e ao lado
 * dele o laboratório. Enviar o formulário muda a página (a letra e a tabela
 * "Onde aplicar"); o laboratório muda o formulário e, no rótulo e nas
 * colunas, a página inteira. Nada é enviado para lugar nenhum.
 *
 *   abertura   título, frase, o formulário e o laboratório
 *   Site       quatro números de pesquisa e o formulário dentro de sistemas
 *   Fit        o que comunica e onde aplicar
 *   Cost       quanto custa, com o peso desta página
 *   Closing    o que não é e para ir além
 */

/* O peso desta página, medido em 2026-12-01 na versão de produção servida localmente
   (janela de 1440 × 900 px, sem rolar), letras incluídas. Se a tela mudar,
   medir de novo. */
const PAGE_WEIGHT = '0,36 MB'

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

export default function Formularios() {
  useCleanRoot()
  const lab = useFormLab()
  const [settings, setSettings] = usePageSettings()
  const labRef = useRef(null)
  const labInView = useInView(labRef)

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <section className={styles.opening} aria-label="Abertura">
          <p className={styles.eyebrow} aria-hidden="true">
            Padrões de interface
          </p>
          <p className={styles.title} aria-hidden="true" data-fm-heading>
            Formulários
          </p>
          <p className={styles.lede} data-flow>
            Todo cadastro, compra, busca e contato é um formulário: o lugar onde o site pergunta.
            Rótulo, ordem e o momento do erro decidem se a pessoa termina ou desiste. Esta página
            tem um de verdade. Preencha.
          </p>

          <div className={styles.bench}>
            <PageForm lab={lab} settings={settings} onApply={setSettings} />
            <Lab lab={lab} labRef={labRef} />
          </div>
        </section>

        <Site index={1} />
        <Fit index={2} />
        <Cost index={3} weight={PAGE_WEIGHT} />
        <Closing index={4} />
      </ConceptPage>

      {!lab.pristine && !labInView && (
        <div className={styles.bar} role="region" aria-label="Laboratório mexido">
          <span className={styles.barText}>O laboratório mudou esta página.</span>
          <button type="button" className={styles.reset} onClick={lab.reset}>
            Voltar ao normal
          </button>
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
