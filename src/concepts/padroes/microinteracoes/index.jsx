import { useEffect, useRef, useState } from 'react'
import ConceptPage from '../../../shared/ConceptPage.jsx'
import { MODES, SECTIONS } from './data.js'
import { useMicroLab } from './lab.js'
import { Closing, Cost, Fit, Parts, Site } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * MICROINTERAÇÕES
 *
 * A página é feita de microinterações que funcionam: "Lida" em cada seção
 * (com o contador fixo no canto, guardado neste navegador), "Copiar link" ao
 * lado de cada título e as letras do título, que respondem ao mouse. O
 * laboratório troca o retorno da página inteira, menu incluído: nenhum, na
 * medida ou exagerado.
 *
 *   abertura   título, frase e o laboratório
 *   Parts      as quatro partes, desmontando o "Lida"
 *   Site       quatro casos e as regras dentro de um sistema
 *   Fit        o que comunica e onde aplicar
 *   Cost       quanto custa, com o peso desta página
 *   Closing    o que não é e para ir além
 */

/* O peso desta página, medido em 2026-12-02 na versão de produção servida
   localmente (janela de 1440 × 900 px, sem rolar), letras incluídas. Se a
   tela mudar, medir de novo. */
const PAGE_WEIGHT = '0,36 MB'

const TITLE = 'Microinterações'

function useInView(ref) {
  const [inView, setInView] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return undefined
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
  return inView
}

function Lab({ lab, labRef }) {
  const current = MODES.find((m) => m.id === lab.mode)
  return (
    <fieldset ref={labRef} className={styles.lab}>
      <legend className={styles.labTitle}>Retorno da página</legend>
      <div className={styles.switch} data-mode={lab.mode}>
        <span className={styles.thumb} aria-hidden="true" />
        {MODES.map((m) => (
          <label key={m.id} className={styles.option}>
            <input
              type="radio"
              name="mi-retorno"
              value={m.id}
              checked={lab.mode === m.id}
              onChange={() => lab.setMode(m.id)}
            />
            <span>{m.label}</span>
          </label>
        ))}
      </div>
      <p className={styles.labText} key={current.id}>
        {current.text}
      </p>
    </fieldset>
  )
}

/* O contador fixo no canto: o retorno e o ciclo do "Lida". */
function Dock({ lab, showReset }) {
  return (
    <div className={styles.dock} role="region" aria-label="Seções lidas">
      <div className={styles.meter} data-mi-loop>
        <span className={styles.meterBars} aria-hidden="true" data-mi-feedback-el>
          {SECTIONS.map((s) => (
            <span key={s.id} data-on={lab.seen.has(s.id) || undefined} />
          ))}
        </span>
        <span className={styles.meterText}>
          <strong>{lab.seen.size}</strong> de {SECTIONS.length} lidas
        </span>
        <span className={styles.saved}>guardado neste navegador</span>
      </div>
      {showReset && (
        <button type="button" className={styles.reset} onClick={lab.reset}>
          Voltar ao normal
        </button>
      )}
    </div>
  )
}

export default function Microinteracoes() {
  const lab = useMicroLab()
  const labRef = useRef(null)
  const labInView = useInView(labRef)

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <section className={styles.opening} aria-label="Abertura">
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Padrões de interface</p>
            {/* Cada letra é uma microinteração: responde ao mouse. O título
                de verdade está no cabeçalho escondido da moldura. */}
            <p className={styles.title} aria-hidden="true">
              {[...TITLE].map((letter, i) => (
                <span key={i} className={styles.letter} style={{ '--i': i }}>
                  {letter}
                </span>
              ))}
            </p>
          </div>
          <p className={styles.lede}>
            A resposta pequena a um gesto: o coração que responde ao curtir, a lista que se atualiza
            ao puxar, o “desfazer” depois de enviar. Esta página é feita delas. Marque uma seção como
            lida, copie um link, passe o mouse no título e troque o retorno da página inteira.
          </p>
          <Lab lab={lab} labRef={labRef} />
        </section>

        <Parts index={1} lab={lab} />
        <Site index={2} lab={lab} />
        <Fit index={3} lab={lab} />
        <Cost index={4} lab={lab} weight={PAGE_WEIGHT} />
        <Closing index={5} lab={lab} />
      </ConceptPage>

      <Dock lab={lab} showReset={!lab.pristine && !labInView} />

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
