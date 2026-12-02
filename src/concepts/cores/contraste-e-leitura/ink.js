import { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { contrast, fmt, grayForRatio, hueForRatio } from './color.js'
import { PRESETS, ROLES, VISIONS } from './data.js'

/*
 * O laboratório da tela: o contraste do texto da página inteira.
 *
 * O visitante escolhe o contraste do texto corrido. Os outros papéis descem
 * junto, cada um numa fração dele (o fator de cada papel, em data.js):
 *
 *   papel = 1 + (texto − 1) × fator
 *
 * É o que acontece num site de verdade quando alguém clareia "só um pouco" o
 * cinza do texto: o texto discreto, as bordas e os links, que já eram mais
 * claros, caem antes.
 *
 * As cores vão para o elemento raiz como variáveis (--cl-*), e a página
 * inteira, menu incluído, pinta com elas. Ao sair da tela, são apagadas.
 */

export const PAPER = '#F4F3EE'
const BLUE = { h: 262, c: 0.17 }

export const MIN_RATIO = 1.1
export const MAX_RATIO = Math.floor(contrast('#000000', PAPER) * 10) / 10
export const DEFAULT_RATIO = PRESETS[0].ratio

// O controle desliza em escala logarítmica: a diferença entre 2 e 4,5 importa
// muito mais para o olho que a diferença entre 15 e 17.
export const SLIDER_MAX = 1000
export const ratioToSlider = (r) =>
  Math.round((Math.log(r / MIN_RATIO) / Math.log(MAX_RATIO / MIN_RATIO)) * SLIDER_MAX)
export const sliderToRatio = (v) => MIN_RATIO * (MAX_RATIO / MIN_RATIO) ** (v / SLIDER_MAX)

function colorsFor(textRatio) {
  const r = (id) => 1 + (textRatio - 1) * ROLES.find((x) => x.id === id).factor
  const colors = {
    text: grayForRatio(PAPER, textRatio),
    muted: grayForRatio(PAPER, r('muted')),
    link: hueForRatio(BLUE.h, BLUE.c, PAPER, r('link')),
    line: grayForRatio(PAPER, r('line')),
    focus: hueForRatio(BLUE.h, BLUE.c, PAPER, r('focus')),
    // O botão é medido ao contrário: a letra é branca e o fundo é que muda.
    button: hueForRatio(BLUE.h, BLUE.c, '#FFFFFF', r('button')),
  }
  // A medida é feita nas cores prontas, não na conta: é o que o olho vê.
  const checks = ROLES.map((role) => {
    const value =
      role.id === 'button' ? contrast(colors.button, '#FFFFFF') : contrast(colors[role.id], PAPER)
    return { ...role, value, pass: value >= role.min }
  })
  return { colors, checks }
}

export function useInk() {
  const [ratio, setRatio] = useState(DEFAULT_RATIO)
  const [vision, setVision] = useState(VISIONS[0].id)
  const [announcement, setAnnouncement] = useState('')

  const { colors, checks } = useMemo(() => colorsFor(ratio), [ratio])
  const passing = checks.filter((c) => c.pass).length

  useLayoutEffect(() => {
    const root = document.documentElement.style
    Object.entries(colors).forEach(([name, hex]) => root.setProperty(`--cl-${name}`, hex))
  }, [colors])

  // A simulação de daltonismo é um filtro no elemento raiz: pega a página
  // inteira, menu incluído, e não mexe na posição dos elementos fixos.
  useLayoutEffect(() => {
    const filter = VISIONS.find((v) => v.id === vision).filter
    document.documentElement.style.filter = filter ? `url(#${filter})` : ''
  }, [vision])

  useEffect(
    () => () => {
      const root = document.documentElement.style
      Object.keys(colorsFor(DEFAULT_RATIO).colors).forEach((name) => root.removeProperty(`--cl-${name}`))
      root.filter = ''
    },
    [],
  )

  return {
    ratio,
    colors,
    checks,
    passing,
    vision,
    announcement,
    chooseRatio(next, { announce = false } = {}) {
      setRatio(next)
      if (announce) {
        const result = colorsFor(next).checks.filter((c) => c.pass).length
        setAnnouncement(`Texto da página em ${fmt(next)} para 1. ${result} de ${ROLES.length} papéis passam.`)
      }
    },
    announceNow() {
      setAnnouncement(`Texto da página em ${fmt(ratio)} para 1. ${passing} de ${ROLES.length} papéis passam.`)
    },
    chooseVision(id) {
      setVision(id)
      setAnnouncement(`Página vista como: ${VISIONS.find((v) => v.id === id).name}.`)
    },
  }
}
