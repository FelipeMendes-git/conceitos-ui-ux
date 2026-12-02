import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { fontById, judge } from './data.js'

/*
 * O estado do laboratório: o par de letras da página.
 *
 * A escolha fica escrita no elemento raiz (data-cf-title e data-cf-body). O
 * theme.css troca a letra dos títulos e a do texto a partir daí, na página e
 * no menu, de uma vez só.
 */
const START = { title: 'playfair', body: 'source-sans' }

export function usePair() {
  const [pair, setPairState] = useState(START)
  const [announcement, setAnnouncement] = useState('')

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.cfTitle = pair.title
    root.dataset.cfBody = pair.body
  }, [pair])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      delete document.documentElement.dataset.cfTitle
      delete document.documentElement.dataset.cfBody
    },
    [],
  )

  const setPair = useCallback((next) => {
    setPairState((current) => {
      const merged = { ...current, ...next }
      const relation = judge(merged.title, merged.body)
      setAnnouncement(
        `Títulos em ${fontById[merged.title].name}, texto em ${fontById[merged.body].name}: ${relation.name}.`,
      )
      return merged
    })
  }, [])

  return {
    title: fontById[pair.title],
    body: fontById[pair.body],
    relation: judge(pair.title, pair.body),
    setPair,
    announcement,
  }
}
