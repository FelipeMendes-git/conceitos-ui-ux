import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { concepts } from '../../../app/catalog.js'
import { isReady } from '../../../app/pages.js'
import { DECISIONS, DEFAULTS } from './data.js'

/*
 * O estado do laboratório: as quatro decisões de uma chamada para ação.
 *
 *   text    vago | claro | meu
 *   weight  destaque | igual | texto
 *   count   um | todos
 *   place   comeco-e-fim | fixo | so-no-fim
 *
 * As escolhas ficam no elemento raiz (data-cta-text, data-cta-weight,
 * data-cta-count, data-cta-place); o theme.css veste a página e o menu a
 * partir delas. O texto do botão é trocado pelo React.
 */
export function useCtaLab() {
  const [choice, setChoice] = useState(DEFAULTS)
  const [announcement, setAnnouncement] = useState('')

  useLayoutEffect(() => {
    const root = document.documentElement.dataset
    root.ctaText = choice.text
    root.ctaWeight = choice.weight
    root.ctaCount = choice.count
    root.ctaPlace = choice.place
  }, [choice])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement.dataset
      delete root.ctaText
      delete root.ctaWeight
      delete root.ctaCount
      delete root.ctaPlace
    },
    [],
  )

  const set = useCallback((decision, option) => {
    setChoice((c) => ({ ...c, [decision]: option }))
    const d = DECISIONS.find((x) => x.id === decision)
    const o = d.options.find((x) => x.id === option)
    setAnnouncement(`${d.title}: ${o.label}. As chamadas da página mudaram.`)
  }, [])

  const reset = useCallback(() => {
    setChoice(DEFAULTS)
    setAnnouncement('As chamadas da página voltaram ao normal.')
  }, [])

  const pristine = Object.keys(DEFAULTS).every((k) => choice[k] === DEFAULTS[k])

  return { ...choice, pristine, announcement, set, reset }
}

/* A próxima tela pronta do guia, na ordem do catálogo, como na moldura
   comum. É o destino real da chamada desta página. */
export function useNextScreen(currentKey) {
  const ready = concepts.filter((c) => isReady(c.key) && !c.category.devOnly)
  const index = ready.findIndex((c) => c.key === currentKey)
  const next = index >= 0 ? ready[index + 1] : null
  return next ? { path: next.path, title: next.title } : { path: '/', title: 'Início do guia' }
}
