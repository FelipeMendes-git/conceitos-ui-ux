import { createContext, useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { PLAIN, WAYS } from './data.js'

/*
 * O estado do laboratório: de que jeito as letras da página viram imagem.
 *
 * A escolha vai para o elemento raiz (data-ti-way), de onde o theme.css tira
 * as cores da página e do menu, e para cada palavra grande (Picture), pelo
 * contexto abaixo.
 */
const START = 'janela'
const ALL = [...WAYS, PLAIN]

export const WayContext = createContext(START)

export function useWay() {
  const [way, setWayId] = useState(START)
  const [announcement, setAnnouncement] = useState('')

  useLayoutEffect(() => {
    document.documentElement.dataset.tiWay = way
  }, [way])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      delete document.documentElement.dataset.tiWay
    },
    [],
  )

  const setWay = useCallback((id) => {
    const next = ALL.find((w) => w.id === id)
    setWayId(id)
    setAnnouncement(`${next.name}. ${next.does}`)
  }, [])

  return { way, current: ALL.find((w) => w.id === way), setWay, announcement }
}
