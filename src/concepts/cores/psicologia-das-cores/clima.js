import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { DICTIONARY, HUES, TONES } from './data.js'

/*
 * O laboratório "O clima": uma cor e um tom pintam a página inteira, do menu
 * ao rodapé. Os quatro sinais (erro, atenção, certo, nota) não estão aqui:
 * eles têm cor fixa no theme.css e não mudam com o clima.
 *
 * Cada tom é um par de claridade e intensidade no OKLCH, um espaço de cor
 * em que o "claro" de duas cores diferentes é comparável. O matiz vem da cor
 * escolhida. Assim, trocar de cor mantém o clima, e trocar de tom mantém a
 * cor: dá para ver qual dos dois pesa mais.
 */

// [claridade, intensidade] do fundo, do painel e do destaque, por tom.
const TONE_RECIPES = {
  calmo: { ground: [0.9, 0.045], surface: [0.95, 0.02], accent: [0.42, 0.11], dark: false },
  alegre: { ground: [0.85, 0.15], surface: [0.94, 0.07], accent: [0.4, 0.16], dark: false },
  serio: { ground: [0.3, 0.035], surface: [0.36, 0.035], accent: [0.8, 0.07], dark: true },
  intenso: { ground: [0.45, 0.17], surface: [0.37, 0.14], accent: [0.9, 0.1], dark: true },
}

// A mesa de saída: cinza-neutro, como as cabines em que a indústria gráfica
// confere cor. É o cinza claro e apagado.
const DEFAULTS = { hue: 'cinza', tone: 'calmo' }

const ROOT_VARS = ['--ps-ground', '--ps-surface', '--ps-accent', '--ps-ink', '--ps-ink-soft']

const paint = ([l, c], hue, gray) => `oklch(${l} ${gray ? 0 : c} ${hue})`

/** O fundo que uma cor teria em um tom: as amostras dos botões de tom. */
export const toneSample = (hue, toneId) => {
  const recipe = TONE_RECIPES[toneId]
  const ground = hue.gray && !recipe.dark ? [0.84, 0] : recipe.ground
  return paint(ground, hue.hue, hue.gray)
}

export function useClima() {
  const [hueId, setHueId] = useState(DEFAULTS.hue)
  const [toneId, setToneId] = useState(DEFAULTS.tone)
  const [announcement, setAnnouncement] = useState('')

  const hue = HUES.find((h) => h.id === hueId)
  const tone = TONES.find((t) => t.id === toneId)
  const feel = DICTIONARY.find((d) => d.id === hue.id).feel

  useLayoutEffect(() => {
    const root = document.documentElement.style
    const recipe = TONE_RECIPES[tone.id]
    // O cinza claro é a mesa: um pouco mais escuro que os outros claros.
    root.setProperty('--ps-ground', toneSample(hue, tone.id))
    root.setProperty('--ps-surface', paint(recipe.surface, hue.hue, hue.gray))
    root.setProperty('--ps-accent', paint(recipe.accent, hue.hue, hue.gray))
    root.setProperty('--ps-ink', recipe.dark ? '#fafafa' : '#111111')
    root.setProperty('--ps-ink-soft', recipe.dark ? 'oklch(0.88 0 0)' : '#333333')
  }, [hue, tone])

  // Ao sair da tela, as outras não herdam o clima.
  useEffect(
    () => () => {
      const root = document.documentElement.style
      ROOT_VARS.forEach((name) => root.removeProperty(name))
    },
    [],
  )

  const announce = (h, t) => setAnnouncement(`${h.name}, ${t.name.toLowerCase()}: ${t.mood.toLowerCase()}.`)

  const chooseHue = useCallback(
    (id) => {
      setHueId(id)
      announce(HUES.find((h) => h.id === id), tone)
    },
    [tone],
  )

  const chooseTone = useCallback(
    (id) => {
      setToneId(id)
      announce(hue, TONES.find((t) => t.id === id))
    },
    [hue],
  )

  return { hue, tone, feel, dark: TONE_RECIPES[tone.id].dark, announcement, chooseHue, chooseTone }
}
