import { useEffect, useRef, useState } from 'react'
import ConceptPage from '../../../shared/ConceptPage.jsx'
import { KINDS } from './data.js'
import { useEmptyLab } from './empty.js'
import Opening from './Opening.jsx'
import { Closing, Cost, Fit, Kinds, Search, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * ESTADOS VAZIOS
 *
 * A página esvazia de verdade. O laboratório troca o conteúdo dos blocos, e
 * a lista do menu, pelo vazio do tipo escolhido, na voz que orienta ou na
 * muda. Cada vazio que orienta tem um botão que enche o próprio bloco.
 *
 *   Opening   abertura e laboratório: o contador de blocos vazios, o tipo de
 *             vazio, a voz
 *   Kinds     os quatro vazios: cada um esvazia a página no seu tipo
 *   Search    as peças de um vazio: uma busca de verdade nesta página, que
 *             vem com uma palavra que não está aqui
 *   Fit       onde aplicar, com o que comunica
 *   Cost      quanto custa
 *   World     no mundo real, com a origem em uma linha
 *   Closing   o que não é e para ir além
 *
 * O laboratório (empty.js) escreve as escolhas no elemento raiz; o
 * theme.css esvazia o menu a partir delas. Block (parts/) decide, bloco a
 * bloco, se mostra o conteúdo ou o vazio.
 */
export default function EstadosVazios() {
  const lab = useEmptyLab()
  const labRef = useRef(null)
  const [labInView, setLabInView] = useState(true)

  // Enquanto o laboratório está fora da tela, uma barra fixa diz que a página
  // está vazia e enche tudo de volta sem precisar rolar até o topo.
  useEffect(() => {
    const el = labRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setLabInView(e.isIntersecting), { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const showBar = lab.kind !== 'cheia' && !labInView

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />

      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} labRef={labRef} />
        <Kinds index={1} lab={lab} />
        <Search index={2} lab={lab} />
        <Fit index={3} lab={lab} />
        <Cost index={4} lab={lab} />
        <World index={5} lab={lab} />
        <Closing index={6} lab={lab} />
      </ConceptPage>

      {showBar && (
        <div className={styles.bar} role="region" aria-label="Laboratório">
          <p className={styles.barText}>
            <span>Página vazia</span>
            <strong>{KINDS.find((k) => k.id === lab.kind)?.name}</strong>
          </p>
          <button type="button" className="ev-action" onClick={lab.reset}>
            Encher tudo
          </button>
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}
