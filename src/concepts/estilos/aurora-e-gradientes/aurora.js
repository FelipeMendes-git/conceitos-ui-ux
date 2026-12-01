import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { INTENSITY, INTENSITY_START, LAYERS, MOTIONS, PALETTES } from './data.js'

/*
 * O estado da aurora desta página: as cores, a intensidade, o movimento e as
 * cinco camadas (que a seção 1 liga e desliga).
 *
 * Tudo fica escrito no elemento raiz (atributos data-au-* e variáveis), e o
 * theme.css veste a página e o menu a partir dali. Assim uma aurora só vale
 * para a janela inteira.
 */

const prefersLessMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const ALL_ON = Object.fromEntries(LAYERS.map((l) => [l.id, true]))

export function useAurora() {
  const [palette, setPaletteState] = useState('boreal')
  const [intensity, setIntensityState] = useState(INTENSITY_START)
  const [motion, setMotionState] = useState(() => (prefersLessMotion() ? 'parado' : 'lento'))
  const [layers, setLayers] = useState(ALL_ON)
  // Cada troca na abertura acende as bordas da janela: o número muda, o
  // brilho recomeça.
  const [flash, setFlash] = useState(0)
  const [announcement, setAnnouncement] = useState('')

  const colors = PALETTES.find((p) => p.id === palette).colors
  const amount = INTENSITY[intensity].amount

  // Antes de pintar, para a página errada não aparecer nem por um instante.
  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.auMotion = motion
    for (const l of LAYERS) root.dataset[`au${l.id[0].toUpperCase()}${l.id.slice(1)}`] = layers[l.id] ? 'on' : 'off'
    const s = root.style
    colors.forEach((c, i) => s.setProperty(`--au-c${i + 1}`, c))
    s.setProperty('--au-amount', amount)
  }, [colors, amount, motion, layers])

  // A luz segue um pouco o ponteiro. Só quando há movimento, e no máximo uma
  // vez por quadro.
  const frame = useRef(0)
  useEffect(() => {
    if (motion === 'parado') return undefined
    const root = document.documentElement
    const onMove = (e) => {
      cancelAnimationFrame(frame.current)
      frame.current = requestAnimationFrame(() => {
        root.style.setProperty('--au-px', (e.clientX / innerWidth - 0.5).toFixed(3))
        root.style.setProperty('--au-py', (e.clientY / innerHeight - 0.5).toFixed(3))
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame.current)
      root.style.setProperty('--au-px', 0)
      root.style.setProperty('--au-py', 0)
    }
  }, [motion])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement
      delete root.dataset.auMotion
      for (const l of LAYERS) delete root.dataset[`au${l.id[0].toUpperCase()}${l.id.slice(1)}`]
      for (const name of ['--au-c1', '--au-c2', '--au-c3', '--au-amount', '--au-px', '--au-py'])
        root.style.removeProperty(name)
    },
    [],
  )

  const setPalette = useCallback((id) => {
    setPaletteState(id)
    setFlash((n) => n + 1)
    setAnnouncement(`Aurora ${PALETTES.find((p) => p.id === id).name}.`)
  }, [])

  const setIntensity = useCallback((value) => {
    const i = Number(value)
    setIntensityState(i)
    setFlash((n) => n + 1)
    setAnnouncement(`Intensidade: ${INTENSITY[i].word}.`)
  }, [])

  const setMotion = useCallback((id) => {
    setMotionState(id)
    setAnnouncement(`Movimento: ${MOTIONS.find((m) => m.id === id).name.toLowerCase()}.`)
  }, [])

  const toggleLayer = useCallback((id) => {
    setLayers((prev) => {
      const next = { ...prev, [id]: !prev[id] }
      const name = LAYERS.find((l) => l.id === id).name
      setAnnouncement(`${name} ${next[id] ? 'ligada' : 'desligada'}.`)
      return next
    })
  }, [])

  const reset = useCallback(() => {
    setPaletteState('boreal')
    setIntensityState(INTENSITY_START)
    setMotionState(prefersLessMotion() ? 'parado' : 'lento')
    setLayers(ALL_ON)
    setFlash((n) => n + 1)
    setAnnouncement('A aurora voltou ao começo.')
  }, [])

  const pristine =
    palette === 'boreal' &&
    intensity === INTENSITY_START &&
    motion === (prefersLessMotion() ? 'parado' : 'lento') &&
    LAYERS.every((l) => layers[l.id])

  return {
    palette,
    colors,
    intensity,
    amount,
    motion,
    layers,
    flash,
    pristine,
    announcement,
    setPalette,
    setIntensity,
    setMotion,
    toggleLayer,
    reset,
  }
}
