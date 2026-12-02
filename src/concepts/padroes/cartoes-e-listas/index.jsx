import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import ConceptPage from '../../../shared/ConceptPage.jsx'
import { FORMS } from './data.js'
import { Closing, Cost, Fit, Kinds, Opening, Parts, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * CARTÕES E LISTAS
 *
 * A página inteira muda de forma. O laboratório escolhe cartões, lista ou
 * tabela, e todas as coleções da página (e o menu) passam a ser mostradas
 * assim. É a mesma informação; só a forma muda, e com ela o que fica fácil.
 *
 *   Opening  abertura e laboratório
 *   Kinds    folhear, procurar ou comparar: as três formas
 *   Parts    as peças de um cartão, num cartão desta página, e as regras
 *   Fit      onde aplicar
 *   Cost     quanto custa
 *   World    no mundo real
 *   Closing  o que não é e para ir além
 *
 * Collection é a peça que desenha uma coleção na forma escolhida.
 */
export default function CartoesEListas() {
  const lab = useFormLab()
  const labRef = useRef(null)
  const [labInView, setLabInView] = useState(true)

  // Quando o laboratório sai da tela, uma barra pequena mantém a troca à
  // mão: o efeito aparece em qualquer seção, sem voltar ao topo.
  useEffect(() => {
    const el = labRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setLabInView(e.isIntersecting), { threshold: 0.1 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <>
      <ConceptPage className={styles.page} headerClassName={styles.hiddenHeader}>
        <Opening lab={lab} labRef={labRef} />
        <Kinds index={1} form={lab.form} />
        <Parts index={2} form={lab.form} />
        <Fit index={3} form={lab.form} />
        <Cost index={4} form={lab.form} />
        <World index={5} form={lab.form} />
        <Closing index={6} form={lab.form} />
      </ConceptPage>

      {!labInView && (
        <div className={styles.bar} role="group" aria-label="Mostrar esta página em">
          <span className={styles.barLabel} aria-hidden="true">
            Página em
          </span>
          {FORMS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={styles.barButton}
              aria-pressed={lab.form === f.id}
              onClick={() => lab.setForm(f.id)}
            >
              {f.name}
            </button>
          ))}
        </div>
      )}

      <p className="sr-only" aria-live="polite">
        {lab.announcement}
      </p>
    </>
  )
}

/* O estado do laboratório: a forma de todas as coleções. Fica escrita no
   elemento raiz (data-cl-form), de onde o theme.css muda o menu. */
function useFormLab() {
  const [form, setFormState] = useState('cartoes')
  const [announcement, setAnnouncement] = useState('')

  useLayoutEffect(() => {
    document.documentElement.dataset.clForm = form
  }, [form])

  // Ao sair da tela, as outras não herdam a forma do menu.
  useEffect(() => () => delete document.documentElement.dataset.clForm, [])

  const setForm = useCallback(
    (id) => {
      if (id === form) return
      const apply = () => {
        setFormState(id)
        setAnnouncement(`Página e menu em ${FORMS.find((f) => f.id === id).name.toLowerCase()}.`)
      }
      // A troca se desfaz e se refaz numa transição curta do navegador.
      // Sem suporte, ou para quem pediu menos movimento, é instantânea.
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!document.startViewTransition || calm) apply()
      else document.startViewTransition(() => flushSync(apply))
    },
    [form],
  )

  return { form, setForm, announcement }
}
