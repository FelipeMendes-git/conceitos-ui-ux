import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { PALETTES, PIECES } from './data.js'

/*
 * O estado do laboratório: a paleta em vista, as peças desligadas e a
 * "rodada" das formas soltas.
 *
 * Paleta e peças ficam escritas no elemento raiz (data-mp-paleta e
 * data-mp-off), e o theme.css veste a página e o menu a partir delas. A
 * rodada é só um número: cada vez que o leitor embaralha, as formas de todos
 * os blocos sorteiam lugares novos (scatter, abaixo).
 */
export function useMemphis() {
  const [palette, setPalette] = useState(PALETTES[0].id)
  const [off, setOff] = useState([])
  const [round, setRound] = useState(1)
  // O que um leitor de tela ouve quando algo muda na página.
  const [announcement, setAnnouncement] = useState('')

  // Antes de pintar: a pele errada não aparece nem por um instante.
  useLayoutEffect(() => {
    document.documentElement.dataset.mpPaleta = palette
  }, [palette])

  useLayoutEffect(() => {
    const root = document.documentElement
    if (off.length) root.dataset.mpOff = off.join(' ')
    else delete root.dataset.mpOff
  }, [off])

  // Ao sair da tela, as outras não herdam a paleta nem as peças desligadas.
  useEffect(
    () => () => {
      delete document.documentElement.dataset.mpPaleta
      delete document.documentElement.dataset.mpOff
    },
    [],
  )

  const choosePalette = useCallback((id) => {
    const item = PALETTES.find((p) => p.id === id)
    setPalette(id)
    setAnnouncement(`Paleta ${item.name}. ${item.caption}`)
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

  const setAll = useCallback((on) => {
    setOff(on ? [] : PIECES.map((p) => p.id))
    setAnnouncement(on ? 'Todas as peças ligadas.' : 'Todas as peças desligadas. Sobrou uma página comum.')
  }, [])

  const shuffle = useCallback(() => {
    setRound((r) => r + 1)
    setAnnouncement('As formas trocaram de lugar.')
  }, [])

  return {
    palette,
    off,
    round,
    announcement,
    choosePalette,
    togglePiece,
    setAll,
    shuffle,
  }
}

/* ---------- O sorteio das formas ---------- */

// Gerador de números com semente: a mesma rodada dá sempre o mesmo arranjo,
// e o arranjo do servidor e o do navegador batem.
function random(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const SHAPES = [
  'circulo',
  'anel',
  'triangulo',
  'rabisco',
  'zigue',
  'meialua',
  'cruz',
  'pontos',
  'grade',
  'listras',
]
const COLORS = ['c1', 'c2', 'c3', 'c4', 'c5']

/**
 * Sorteia `count` formas dentro das zonas permitidas de um bloco. Cada zona é
 * um retângulo em porcentagem do bloco ({ x: [de, até], y: [de, até] }), e as
 * zonas ficam sempre longe do texto. Duas formas vizinhas nunca repetem o
 * tipo nem a cor.
 */
export function scatter(round, key, count, zones, sizes = [2.2, 4.4]) {
  const next = random(round * 7919 + key * 104729)
  const out = []
  for (let i = 0; i < count; i += 1) {
    const zone = zones[i % zones.length]
    let shape
    let color
    do shape = SHAPES[Math.floor(next() * SHAPES.length)]
    while (out.length && out[out.length - 1].shape === shape)
    do color = COLORS[Math.floor(next() * COLORS.length)]
    while (out.length && out[out.length - 1].color === color)
    out.push({
      shape,
      color,
      x: zone.x[0] + next() * (zone.x[1] - zone.x[0]),
      y: zone.y[0] + next() * (zone.y[1] - zone.y[0]),
      size: sizes[0] + next() * (sizes[1] - sizes[0]),
      turn: Math.round(next() * 90 - 45),
    })
  }
  return out
}
