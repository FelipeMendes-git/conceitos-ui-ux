import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { MODES, OFF_AT_START, PIECES, START_MODE } from './data.js'

/* Lê uma preferência do aparelho e acompanha a mudança. */
function useMedia(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const list = window.matchMedia(query)
    const onChange = () => setMatches(list.matches)
    list.addEventListener('change', onChange)
    return () => list.removeEventListener('change', onChange)
  }, [query])
  return matches
}

/*
 * O estado do laboratório: qual cursor está na página e quais peças estão
 * desligadas.
 *
 * Os dois vão para o elemento raiz (data-cu-mode e data-cu-off), e o
 * theme.css veste a página e o menu a partir deles: esconde a seta do
 * sistema, apaga o brilho dos painéis e assim por diante. O movimento do
 * cursor em si não passa pelo React (ver Pointer.jsx).
 */
export function useCursor() {
  const [mode, setModeState] = useState(START_MODE)
  const [off, setOff] = useState(OFF_AT_START)
  const [announcement, setAnnouncement] = useState('')

  const reducedMotion = useMedia('(prefers-reduced-motion: reduce)')
  // Mouse ou caneta: há um cursor de verdade para trocar. No toque, não.
  const finePointer = useMedia('(hover: hover) and (pointer: fine)')

  // O Pointer.jsx lê estes valores a cada quadro, sem esperar o React.
  const live = useRef({})
  live.current = { mode, off, reducedMotion, finePointer }

  // O lugar onde o Pointer.jsx escreve a posição e o alvo, ao vivo.
  const readoutRef = useRef(null)

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.cuMode = mode
    root.dataset.cuOff = off.join(' ')
    return () => {
      delete root.dataset.cuMode
      delete root.dataset.cuOff
    }
  }, [mode, off])

  const setMode = useCallback((id) => {
    setModeState(id)
    const m = MODES.find((x) => x.id === id)
    setAnnouncement(`Cursor da página: ${m.name}.`)
  }, [])

  const togglePiece = useCallback((id) => {
    setOff((list) => {
      const isOff = list.includes(id)
      const piece = PIECES.find((p) => p.id === id)
      setAnnouncement(`${piece.name} ${isOff ? 'ligada' : 'desligada'} na página.`)
      return isOff ? list.filter((x) => x !== id) : [...list, id]
    })
  }, [])

  const reset = useCallback(() => {
    setModeState(START_MODE)
    setOff(OFF_AT_START)
    setAnnouncement('A página voltou ao cursor do começo.')
  }, [])

  const pristine = mode === START_MODE && off.join() === OFF_AT_START.join()

  return {
    mode,
    off,
    isOn: (id) => !off.includes(id),
    setMode,
    togglePiece,
    reset,
    pristine,
    announcement,
    reducedMotion,
    finePointer,
    live,
    readoutRef,
  }
}
