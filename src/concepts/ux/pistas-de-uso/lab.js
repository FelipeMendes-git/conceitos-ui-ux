import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { CLUES, COLORS } from './data.js'

/*
 * O estado do laboratório, escrito no elemento raiz para o theme.css vestir a
 * página e o menu:
 *   data-pu-off     as pistas desligadas
 *   data-pu-color   a cor do que reage
 *   --pu-force      a força das pistas, de 0 a 1
 *   --pu-size       o tamanho do texto
 */
const FORCE = 40
const SIZE = 108

export function useClues() {
  const [off, setOff] = useState([])
  const [color, setColor] = useState(COLORS[0])
  const [force, setForce] = useState(FORCE)
  const [size, setSize] = useState(SIZE)
  const [announcement, setAnnouncement] = useState('')

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.puOff = off.length === CLUES.length ? `${off.join(' ')} tudo` : off.join(' ')
    root.dataset.puColor = color
    root.style.setProperty('--pu-force', force / 100)
    root.style.setProperty('--pu-size', `${size / 100}rem`)
  }, [off, color, force, size])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement
      delete root.dataset.puOff
      delete root.dataset.puColor
      root.style.removeProperty('--pu-force')
      root.style.removeProperty('--pu-size')
    },
    [],
  )

  const toggle = useCallback(
    (id) => {
      const clue = CLUES.find((c) => c.id === id)
      const wasOff = off.includes(id)
      setOff(wasOff ? off.filter((x) => x !== id) : [...off, id])
      setAnnouncement(wasOff ? `${clue.name}: ligada.` : `${clue.name}: desligada. ${clue.off}`)
    },
    [off],
  )

  const toggleAll = useCallback(() => {
    const on = off.length > 0
    setOff(on ? [] : CLUES.map((c) => c.id))
    setAnnouncement(on ? 'Todas as pistas ligadas.' : 'Todas as pistas desligadas. Tudo continua funcionando.')
  }, [off])

  const nextColor = useCallback(() => {
    const next = COLORS[(COLORS.indexOf(color) + 1) % COLORS.length]
    setColor(next)
    setAnnouncement(`O que reage agora é ${next}.`)
  }, [color])

  return { off, color, force, size, announcement, toggle, toggleAll, nextColor, setForce, setSize }
}
