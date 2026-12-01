import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { LIFT, PALETTES, PIECES, PUFF } from './data.js'

/*
 * O estado do laboratório: a paleta, quanto as peças estufam, quanto
 * flutuam e as peças desligadas.
 *
 * Tudo fica escrito no elemento raiz (data-cl-palette, data-cl-off e duas
 * variáveis), e o theme.css veste a página e o menu a partir dali.
 */
export function useClay() {
  const [palette, setPaletteState] = useState(PALETTES[0].id)
  const [off, setOff] = useState([])
  const [puff, setPuffState] = useState(PUFF.start)
  const [lift, setLiftState] = useState(LIFT.start)
  // O que um leitor de tela ouve quando algo muda na página.
  const [announcement, setAnnouncement] = useState('')

  // Antes de pintar: a página errada não aparece nem por um instante.
  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.clPalette = palette
    if (off.length) root.dataset.clOff = off.join(' ')
    else delete root.dataset.clOff
  }, [palette, off])

  useLayoutEffect(() => {
    const root = document.documentElement.style
    root.setProperty('--cl-puff-n', puff / 10)
    root.setProperty('--cl-lift-n', lift / 10)
  }, [puff, lift])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement
      delete root.dataset.clPalette
      delete root.dataset.clOff
      root.style.removeProperty('--cl-puff-n')
      root.style.removeProperty('--cl-lift-n')
    },
    [],
  )

  const setPalette = useCallback((id) => {
    setPaletteState(id)
    setAnnouncement(`Paleta ${PALETTES.find((p) => p.id === id).name}.`)
  }, [])

  const setAll = useCallback((on) => {
    setOff(on ? [] : PIECES.map((p) => p.id))
    setAnnouncement(on ? 'As seis peças ligadas: a página voltou a ser massinha.' : 'As seis peças desligadas: a massinha sumiu.')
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

  const setPuff = useCallback((v) => setPuffState(Number(v)), [])
  const setLift = useCallback((v) => setLiftState(Number(v)), [])

  const reset = useCallback(() => {
    setPaletteState(PALETTES[0].id)
    setOff([])
    setPuffState(PUFF.start)
    setLiftState(LIFT.start)
    setAnnouncement('A página voltou à massinha do começo.')
  }, [])

  const pristine = palette === PALETTES[0].id && !off.length && puff === PUFF.start && lift === LIFT.start

  return {
    palette,
    off,
    puff,
    lift,
    pristine,
    announcement,
    setPalette,
    setAll,
    togglePiece,
    setPuff,
    setLift,
    reset,
  }
}
