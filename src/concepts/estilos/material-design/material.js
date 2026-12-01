import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { ERAS, SEEDS, THEMES, seedName } from './data.js'
import { scheme } from './color.js'

/*
 * O estado do laboratório: a cor de origem (um matiz, de 0 a 359), o tema
 * (claro ou escuro) e a versão do Material (2014, 2021 ou 2025).
 *
 * As cores de todos os papéis são calculadas aqui e escritas no elemento
 * raiz como variáveis (--md-primary, --md-surface...). A versão e o tema vão
 * como atributos (data-md-era, data-md-theme). O theme.css veste a página e
 * o menu a partir disso, então uma escolha muda tudo de uma vez.
 */

const START = { hue: SEEDS[0].hue, theme: 'claro', era: '2025' }

export function useMaterial() {
  const [hue, setHueState] = useState(START.hue)
  const [theme, setThemeState] = useState(START.theme)
  const [era, setEraState] = useState(START.era)
  const [announcement, setAnnouncement] = useState('')

  const colors = useMemo(() => scheme(hue, era, theme === 'escuro'), [hue, era, theme])

  // Antes de pintar: a página nunca aparece com as cores erradas.
  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.mdEra = era
    root.dataset.mdTheme = theme
    for (const [role, value] of Object.entries(colors)) root.style.setProperty(`--md-${role}`, value)
  }, [colors, era, theme])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement
      delete root.dataset.mdEra
      delete root.dataset.mdTheme
      for (const name of [...root.style]) if (name.startsWith('--md-')) root.style.removeProperty(name)
    },
    [],
  )

  const setHue = useCallback((value) => {
    setHueState(((Math.round(Number(value)) % 360) + 360) % 360)
  }, [])

  const announceHue = useCallback((value) => {
    setAnnouncement(`Cor de origem: ${seedName(value)}. A página inteira mudou de tom.`)
  }, [])

  const pickSeed = useCallback(
    (value) => {
      setHue(value)
      announceHue(value)
    },
    [setHue, announceHue],
  )

  const setTheme = useCallback((id) => {
    setThemeState(id)
    setAnnouncement(`Tema ${THEMES.find((t) => t.id === id).name.toLowerCase()}.`)
  }, [])

  const setEra = useCallback((id) => {
    setEraState(id)
    const e = ERAS.find((x) => x.id === id)
    setAnnouncement(`A página agora está no Material de ${e.name}: ${e.caption}.`)
  }, [])

  const reset = useCallback(() => {
    setHueState(START.hue)
    setThemeState(START.theme)
    setEraState(START.era)
    setAnnouncement('A página voltou ao começo.')
  }, [])

  const pristine = hue === START.hue && theme === START.theme && era === START.era

  return {
    hue,
    theme,
    era,
    colors,
    pristine,
    announcement,
    setHue,
    announceHue,
    pickSeed,
    setTheme,
    setEra,
    reset,
  }
}
