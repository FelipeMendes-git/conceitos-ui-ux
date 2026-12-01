import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { PALETTES, PATHS, SHAPES } from './data.js'

/*
 * O estado do laboratório: as cores, a forma, o caminho da mistura, o ângulo
 * e se a página está com ou sem gradiente.
 *
 * Tudo fica escrito no elemento raiz (as cores e o ângulo como variáveis,
 * o resto como data-g-*). O theme.css monta o gradiente a partir daí e pinta
 * a página e o menu de uma vez.
 */
const START = { paletteId: PALETTES[0].id, shape: 'linear', path: 'oklch', angle: 135, on: true }

export function useGradient() {
  const [state, setState] = useState(START)
  const [announcement, setAnnouncement] = useState('')
  const palette = PALETTES.find((p) => p.id === state.paletteId)

  useLayoutEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--g-a', palette.a)
    root.style.setProperty('--g-b', palette.b)
    root.style.setProperty('--g-angle', `${state.angle}deg`)
    root.dataset.gShape = state.shape
    root.dataset.gPath = state.path
    root.dataset.gMode = state.on ? 'com' : 'sem'
  }, [palette, state])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement
      root.style.removeProperty('--g-a')
      root.style.removeProperty('--g-b')
      root.style.removeProperty('--g-angle')
      delete root.dataset.gShape
      delete root.dataset.gPath
      delete root.dataset.gMode
    },
    [],
  )

  const update = useCallback((patch, note) => {
    setState((s) => ({ ...s, ...patch }))
    if (note) setAnnouncement(note)
  }, [])

  const setPalette = (id) => {
    const p = PALETTES.find((x) => x.id === id)
    update({ paletteId: id }, `Cores: ${p.na} e ${p.nb}.`)
  }
  const setShape = (id) => update({ shape: id }, `Forma: ${SHAPES.find((x) => x.id === id).name.toLowerCase()}.`)
  const setPath = (id) => update({ path: id }, `Mistura ${PATHS.find((x) => x.id === id).name.toLowerCase()}.`)
  const setAngle = (deg) => update({ angle: deg })
  const setOn = (on) => update({ on }, on ? 'A página voltou a ter gradiente.' : 'Página sem gradiente: cada parte numa cor só.')
  const reset = () => update(START, 'A página voltou ao começo.')

  const pristine = Object.keys(START).every((k) => state[k] === START[k])

  return { ...state, palette, announcement, pristine, setPalette, setShape, setPath, setAngle, setOn, reset }
}
