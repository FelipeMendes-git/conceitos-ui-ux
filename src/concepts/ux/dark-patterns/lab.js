import { useCallback, useEffect, useLayoutEffect, useState } from 'react'

/*
 * O estado do laboratório, escrito no elemento raiz para o theme.css vestir a
 * página e o menu:
 *   data-dp-mode      truque | honesto
 *   data-dp-stripes   as listras do fundo (o que a página "oferece")
 *   data-dp-caps      os títulos em maiúsculas (a caixa que vem marcada)
 *
 * Nenhum truque daqui cobra, guarda ou envia nada: todos só mexem na
 * aparência, e um clique desliga todos.
 */
export function useTricks() {
  const [tricky, setTricky] = useState(true)
  const [stripes, setStripes] = useState(false)
  const [caps, setCaps] = useState(true)
  const [announcement, setAnnouncement] = useState('')

  useLayoutEffect(() => {
    const { dataset } = document.documentElement
    dataset.dpMode = tricky ? 'truque' : 'honesto'
    dataset.dpStripes = stripes
    dataset.dpCaps = caps
  }, [tricky, stripes, caps])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const { dataset } = document.documentElement
      delete dataset.dpMode
      delete dataset.dpStripes
      delete dataset.dpCaps
    },
    [],
  )

  /* Trocar de lado desfaz o que os truques conseguiram. */
  const toggle = useCallback(() => {
    const next = !tricky
    setTricky(next)
    setStripes(false)
    setCaps(next)
    setAnnouncement(next ? 'Truques ligados na página inteira.' : 'Truques desligados. A página agora é honesta.')
  }, [tricky])

  return { tricky, stripes, caps, announcement, toggle, setStripes, setCaps }
}
