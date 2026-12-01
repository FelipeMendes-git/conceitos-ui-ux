import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { MODES, PIECES } from './data.js'

export const LINE = { min: 1, max: 6, start: 3 }
export const SHADOW = { min: 0, max: 14, start: 6 }

/*
 * O estado do laboratório: o modo da página (neo ou bruto), as peças
 * desligadas e, no modo neo, a espessura do contorno e a distância da sombra.
 *
 * Tudo fica escrito no elemento raiz (data-br-modo, data-br-off e duas
 * variáveis), e o theme.css veste a página e o menu a partir dali.
 */
export function useBrutalismo() {
  const [mode, setMode] = useState('neo')
  const [off, setOff] = useState([])
  const [line, setLineState] = useState(LINE.start)
  const [shadow, setShadowState] = useState(SHADOW.start)
  // O que um leitor de tela ouve quando algo muda na página.
  const [announcement, setAnnouncement] = useState('')

  // Antes de pintar: a pele errada não aparece nem por um instante.
  useLayoutEffect(() => {
    document.documentElement.dataset.brModo = mode
  }, [mode])

  useLayoutEffect(() => {
    const root = document.documentElement
    if (off.length) root.dataset.brOff = off.join(' ')
    else delete root.dataset.brOff
  }, [off])

  useLayoutEffect(() => {
    const root = document.documentElement.style
    root.setProperty('--br-line-n', line)
    root.setProperty('--br-sx-n', shadow)
  }, [line, shadow])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement
      delete root.dataset.brModo
      delete root.dataset.brOff
      root.style.removeProperty('--br-line-n')
      root.style.removeProperty('--br-sx-n')
    },
    [],
  )

  // Trocar de modo religa todas as peças: cada modo tem as suas.
  const chooseMode = useCallback((id) => {
    const item = MODES.find((m) => m.id === id)
    setMode(id)
    setOff([])
    setAnnouncement(`Página em ${item.name}. ${item.caption}`)
  }, [])

  const togglePiece = useCallback(
    (id) => {
      const piece = PIECES[mode].find((p) => p.id === id)
      const wasOff = off.includes(id)
      setOff(wasOff ? off.filter((x) => x !== id) : [...off, id])
      setAnnouncement(wasOff ? `${piece.name}: ligada de novo.` : `${piece.name}: desligada. ${piece.off}`)
    },
    [mode, off],
  )

  const setAll = useCallback(
    (on) => {
      setOff(on ? [] : PIECES[mode].map((p) => p.id))
      setAnnouncement(on ? 'Todas as peças ligadas.' : 'Todas as peças desligadas. Sobrou uma página comum.')
    },
    [mode],
  )

  const setLine = useCallback((v) => setLineState(Number(v)), [])
  const setShadow = useCallback((v) => setShadowState(Number(v)), [])

  const resetMeasures = useCallback(() => {
    setLineState(LINE.start)
    setShadowState(SHADOW.start)
    setAnnouncement('Contorno e sombra de volta ao começo.')
  }, [])

  return {
    mode,
    off,
    line,
    shadow,
    announcement,
    chooseMode,
    togglePiece,
    setAll,
    setLine,
    setShadow,
    resetMeasures,
  }
}
