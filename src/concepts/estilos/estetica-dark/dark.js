import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { ACCENTS, GROUNDS, INKS, LAYERS, START, STEPS, contrast, mix } from './data.js'

/*
 * O estado do laboratório: o fundo, o texto, a cor de destaque e como as
 * camadas se separam.
 *
 * As cores saem de data.js e são escritas como variáveis no elemento raiz; o
 * theme.css veste a página e o menu a partir delas. Assim uma escolha muda a
 * página inteira, e o contraste mostrado na tela é calculado com as mesmas
 * cores que estão pintadas.
 */
export function useDark() {
  const [choice, setChoice] = useState(START)
  // O que um leitor de tela ouve quando algo muda na página.
  const [announcement, setAnnouncement] = useState('')

  const palette = useMemo(() => {
    const ground = GROUNDS.find((g) => g.id === choice.ground).color
    const ink = INKS.find((i) => i.id === choice.ink).color
    const accent = ACCENTS.find((a) => a.id === choice.accent)
    const byLight = choice.layers === 'claridade'
    // Por claridade, cada degrau ganha um pouco de branco por cima. Por
    // sombra, todos têm a cor do fundo e só a sombra (invisível) os separa.
    const steps = STEPS.map((s) => (byLight ? mix(ground, '#ffffff', s.white) : ground))
    const muted = mix(ink, ground, 0.3)
    return {
      ground,
      ink,
      muted,
      accent: accent.color,
      accentInk: accent.ink,
      steps,
      line: byLight ? mix(ground, '#ffffff', 0.14) : ground,
      // Os contrastes que a página mostra, medidos no degrau dos blocos, que é
      // onde a maior parte do texto está.
      inkRatio: contrast(ink, steps[1]),
      mutedRatio: contrast(muted, steps[1]),
      accentRatio: contrast(accent.color, steps[1]),
      stepRatio: contrast(steps[1], ground),
    }
  }, [choice])

  // Antes de pintar: a página errada não aparece nem por um instante.
  useLayoutEffect(() => {
    const root = document.documentElement
    const vars = {
      '--dk-ground': palette.ground,
      '--dk-ink': palette.ink,
      '--dk-muted': palette.muted,
      '--dk-accent': palette.accent,
      '--dk-accent-ink': palette.accentInk,
      '--dk-s1': palette.steps[1],
      '--dk-s2': palette.steps[2],
      '--dk-s3': palette.steps[3],
      '--dk-line': palette.line,
    }
    for (const [name, value] of Object.entries(vars)) root.style.setProperty(name, value)
    root.dataset.dkLayers = choice.layers
    root.dataset.dkGround = choice.ground
  }, [palette, choice.layers, choice.ground])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement
      delete root.dataset.dkLayers
      delete root.dataset.dkGround
      for (const name of ['ground', 'ink', 'muted', 'accent', 'accent-ink', 's1', 's2', 's3', 'line'])
        root.style.removeProperty(`--dk-${name}`)
    },
    [],
  )

  const set = useCallback((key, list, label) => (id) => {
    setChoice((c) => ({ ...c, [key]: id }))
    setAnnouncement(`${label}: ${list.find((x) => x.id === id).name}.`)
  }, [])

  const setters = useMemo(
    () => ({
      setGround: set('ground', GROUNDS, 'Fundo'),
      setInk: set('ink', INKS, 'Texto'),
      setAccent: set('accent', ACCENTS, 'Destaque'),
      setLayers: set('layers', LAYERS, 'Camadas'),
    }),
    [set],
  )

  const reset = useCallback(() => {
    setChoice(START)
    setAnnouncement('A página voltou ao começo.')
  }, [])

  const pristine = Object.keys(START).every((k) => START[k] === choice[k])

  return { ...choice, ...setters, palette, pristine, reset, announcement }
}
