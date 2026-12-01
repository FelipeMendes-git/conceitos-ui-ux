import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { GAP, PIECES, RADIUS, WIDTHS } from './data.js'

/*
 * O estado do laboratório: as peças desligadas, o vão entre as caixas, o
 * arredondamento dos cantos e a largura da página.
 *
 * Tudo fica escrito no elemento raiz (data-bt-off e três variáveis), e o
 * theme.css veste a página e o menu a partir dali.
 */
export function useBento() {
  const [off, setOff] = useState([])
  const [gap, setGapState] = useState(GAP.start)
  const [radius, setRadiusState] = useState(RADIUS.start)
  const [width, setWidthState] = useState(WIDTHS[0].id)
  // O que um leitor de tela ouve quando algo muda na página.
  const [announcement, setAnnouncement] = useState('')

  // Antes de pintar: a página errada não aparece nem por um instante.
  useLayoutEffect(() => {
    const root = document.documentElement
    if (off.length) root.dataset.btOff = off.join(' ')
    else delete root.dataset.btOff
  }, [off])

  useLayoutEffect(() => {
    const root = document.documentElement.style
    root.setProperty('--bt-gap-n', gap)
    root.setProperty('--bt-radius-n', radius)
  }, [gap, radius])

  useLayoutEffect(() => {
    const col = WIDTHS.find((w) => w.id === width).col
    const root = document.documentElement.style
    if (col) root.setProperty('--bt-col', col)
    else root.removeProperty('--bt-col')
  }, [width])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement
      delete root.dataset.btOff
      root.style.removeProperty('--bt-gap-n')
      root.style.removeProperty('--bt-radius-n')
      root.style.removeProperty('--bt-col')
    },
    [],
  )

  const togglePiece = useCallback(
    (id) => {
      const piece = PIECES.find((p) => p.id === id)
      const wasOff = off.includes(id)
      setOff(wasOff ? off.filter((x) => x !== id) : [...off, id])
      setAnnouncement(wasOff ? `${piece.name}: ligada de novo.` : `${piece.name}: desligada. ${piece.off}`)
    },
    [off],
  )

  const setAll = useCallback((on) => {
    setOff(on ? [] : PIECES.map((p) => p.id))
    setAnnouncement(
      on ? 'Todas as peças ligadas. A página voltou a ser um bento.' : 'Todas as peças desligadas. Sobrou uma página comum.',
    )
  }, [])

  const setGap = useCallback((v) => setGapState(Number(v)), [])
  const setRadius = useCallback((v) => setRadiusState(Number(v)), [])

  const resetMeasures = useCallback(() => {
    setGapState(GAP.start)
    setRadiusState(RADIUS.start)
    setAnnouncement('Vão e cantos de volta à medida desta página.')
  }, [])

  const setWidth = useCallback((id) => {
    const item = WIDTHS.find((w) => w.id === id)
    setWidthState(id)
    setAnnouncement(`Página na largura de ${item.name.toLowerCase()}: ${item.caption.toLowerCase()}.`)
  }, [])

  return {
    off,
    gap,
    radius,
    width,
    announcement,
    togglePiece,
    setAll,
    setGap,
    setRadius,
    resetMeasures,
    setWidth,
  }
}
