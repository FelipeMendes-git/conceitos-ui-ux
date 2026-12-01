import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { LIFT, PALETTES, PIECES, PUFF, VIEWS } from './data.js'

/*
 * O estado do laboratório: a paleta, quanto as peças estufam, quanto
 * flutuam, o jeito de ver a página (massinha, relevo ou plano) e as peças
 * desligadas.
 *
 * Tudo fica escrito no elemento raiz (data-cl-palette, data-cl-view,
 * data-cl-off e duas variáveis), e o theme.css veste a página e o menu a
 * partir dali.
 */
export function useClay() {
  const [palette, setPaletteState] = useState(PALETTES[0].id)
  const [view, setViewState] = useState(VIEWS[0].id)
  const [off, setOff] = useState([])
  const [puff, setPuffState] = useState(PUFF.start)
  const [lift, setLiftState] = useState(LIFT.start)
  // O que um leitor de tela ouve quando algo muda na página.
  const [announcement, setAnnouncement] = useState('')

  // Antes de pintar: a página errada não aparece nem por um instante.
  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.clPalette = palette
    root.dataset.clView = view
    if (off.length) root.dataset.clOff = off.join(' ')
    else delete root.dataset.clOff
  }, [palette, view, off])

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
      delete root.dataset.clView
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

  const setView = useCallback((id) => {
    const item = VIEWS.find((v) => v.id === id)
    setViewState(id)
    if (id === 'massinha') setOff([])
    setAnnouncement(`Página em ${item.caption}.`)
  }, [])

  const togglePiece = useCallback(
    (id) => {
      const piece = PIECES.find((p) => p.id === id)
      const wasOff = off.includes(id)
      // Mexer numa peça é mexer na massinha: a página volta a ela.
      setViewState('massinha')
      setOff(wasOff ? off.filter((x) => x !== id) : [...off, id])
      setAnnouncement(wasOff ? `${piece.name}: ligada de novo.` : `${piece.name}: desligada. ${piece.off}`)
    },
    [off],
  )

  const setPuff = useCallback((v) => setPuffState(Number(v)), [])
  const setLift = useCallback((v) => setLiftState(Number(v)), [])

  const reset = useCallback(() => {
    setPaletteState(PALETTES[0].id)
    setViewState(VIEWS[0].id)
    setOff([])
    setPuffState(PUFF.start)
    setLiftState(LIFT.start)
    setAnnouncement('A página voltou à massinha do começo.')
  }, [])

  const pristine =
    palette === PALETTES[0].id && view === VIEWS[0].id && !off.length && puff === PUFF.start && lift === LIFT.start

  return {
    palette,
    view,
    off,
    puff,
    lift,
    pristine,
    announcement,
    setPalette,
    setView,
    togglePiece,
    setPuff,
    setLift,
    reset,
  }
}
