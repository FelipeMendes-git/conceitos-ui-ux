import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { CORNERS, PALETTES, PIECES, SPACE } from './data.js'

/*
 * O estado do laboratório: a paleta, os cantos, o espaço e as peças
 * desligadas.
 *
 * Tudo fica escrito no elemento raiz (data-fl-palette, data-fl-off e duas
 * variáveis), e o theme.css veste a página e o menu a partir dali.
 */
export function useFlat() {
  const [palette, setPaletteState] = useState(PALETTES[0].id)
  const [off, setOff] = useState([])
  const [corners, setCornersState] = useState(CORNERS.start)
  const [space, setSpaceState] = useState(SPACE.start)
  // O que um leitor de tela ouve quando algo muda na página.
  const [announcement, setAnnouncement] = useState('')

  // Antes de pintar: a página errada não aparece nem por um instante.
  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.flPalette = palette
    if (off.length) root.dataset.flOff = off.join(' ')
    else delete root.dataset.flOff
  }, [palette, off])

  useLayoutEffect(() => {
    const root = document.documentElement.style
    root.setProperty('--fl-corners-n', corners)
    root.setProperty('--fl-space-n', space)
  }, [corners, space])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement
      delete root.dataset.flPalette
      delete root.dataset.flOff
      root.style.removeProperty('--fl-corners-n')
      root.style.removeProperty('--fl-space-n')
    },
    [],
  )

  const setPalette = useCallback((id) => {
    setPaletteState(id)
    setAnnouncement(`Paleta ${PALETTES.find((p) => p.id === id).name}.`)
  }, [])

  const setAll = useCallback((on) => {
    setOff(on ? [] : PIECES.map((p) => p.id))
    setAnnouncement(
      on ? 'As cinco peças ligadas: a página voltou a ser flat.' : 'As cinco peças desligadas: sobrou uma página cinza.',
    )
  }, [])

  const togglePiece = useCallback(
    (id) => {
      const piece = PIECES.find((p) => p.id === id)
      const wasOff = off.includes(id)
      setOff(wasOff ? off.filter((x) => x !== id) : [...off, id])
      setAnnouncement(wasOff ? `${piece.name}: ligada de novo.` : `${piece.name}: desligada. ${piece.off}`)
    },
    [off],
  )

  const setCorners = useCallback((v) => setCornersState(Number(v)), [])
  const setSpace = useCallback((v) => setSpaceState(Number(v)), [])

  const reset = useCallback(() => {
    setPaletteState(PALETTES[0].id)
    setOff([])
    setCornersState(CORNERS.start)
    setSpaceState(SPACE.start)
    setAnnouncement('A página voltou ao flat do começo.')
  }, [])

  const pristine =
    palette === PALETTES[0].id && !off.length && corners === CORNERS.start && space === SPACE.start

  return {
    palette,
    off,
    corners,
    space,
    pristine,
    announcement,
    setPalette,
    setAll,
    togglePiece,
    setCorners,
    setSpace,
    reset,
  }
}
