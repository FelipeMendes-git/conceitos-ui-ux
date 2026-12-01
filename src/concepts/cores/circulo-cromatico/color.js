import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react'

/*
 * O círculo e o estado do laboratório.
 *
 * O círculo tem 12 fatias, a 30 graus uma da outra. Há dois círculos:
 *
 *   pintor  o das tintas: vermelho, amarelo e azul fazem as outras cores
 *   tela    o da luz: vermelho, verde e azul fazem as outras cores
 *
 * Em cada um, a fatia 0 é o vermelho e a fatia oposta fica 6 passos adiante.
 * Cada fatia guarda o matiz que ela tem na tela (o ângulo de cor do
 * monitor), para o navegador conseguir pintá-la.
 *
 * A página inteira dá uma volta no círculo: a abertura fica na fatia da cor
 * escolhida, e cada seção seguinte anda uma fatia. As cores da página são
 * escritas no elemento raiz (--cc-*), e o theme.css veste a página e o menu.
 */

export const MODELS = {
  tela: {
    id: 'tela',
    name: 'Círculo da tela',
    short: 'Tela',
    caption: 'O da luz: vermelho, verde e azul fazem todas as outras.',
    primaries: 'vermelho, verde e azul',
    hues: [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330],
    names: [
      'vermelho',
      'laranja',
      'amarelo',
      'verde-limão',
      'verde',
      'verde-menta',
      'ciano',
      'azul-celeste',
      'azul',
      'violeta',
      'magenta',
      'rosa-choque',
    ],
  },
  pintor: {
    id: 'pintor',
    name: 'Círculo do pintor',
    short: 'Pintor',
    caption: 'O das tintas: vermelho, amarelo e azul fazem todas as outras.',
    primaries: 'vermelho, amarelo e azul',
    hues: [356, 16, 30, 42, 54, 80, 125, 175, 215, 248, 276, 322],
    names: [
      'vermelho',
      'vermelho-alaranjado',
      'laranja',
      'amarelo-alaranjado',
      'amarelo',
      'amarelo-esverdeado',
      'verde',
      'azul-esverdeado',
      'azul',
      'azul-violeta',
      'violeta',
      'vermelho-violeta',
    ],
  },
}

export const STEPS = 12

/** Dá a volta: o passo 13 é o 1, o passo -1 é o 11. */
export function wrap(step) {
  return ((step % STEPS) + STEPS) % STEPS
}

/** Primária (0), secundária (1) ou terciária (2): a ordem da fatia. */
export function order(step) {
  if (step % 4 === 0) return 0
  if (step % 2 === 0) return 1
  return 2
}

export const ORDER_NAMES = ['primária', 'secundária', 'terciária']

/** Quente ou fria, pelo matiz que a fatia tem na tela. */
export function isWarm(model, step) {
  const h = MODELS[model].hues[step]
  return h < 75 || h >= 315
}

/* ---------- Conversões ----------
   O círculo é desenhado com o matiz da tela (HSL), como os seletores de cor.
   A página, não: ela usa OKLCH, em que a luminosidade é a que o olho vê.
   Assim o fundo amarelo e o fundo azul têm o mesmo claro e a letra preta
   passa no contraste nos dois. Aqui o matiz da tela vira o ângulo do OKLCH. */

function hslToRgb(h, s, l) {
  const k = (n) => (n + h / 30) % 12
  const a = s * Math.min(l, 1 - l)
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))
  return [f(0), f(8), f(4)]
}

function toLinear(c) {
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
}

/** O ângulo OKLCH do matiz `h` da tela. */
export function okHue(h) {
  const [r, g, b] = hslToRgb(h, 1, 0.5).map(toLinear)
  const l = Math.cbrt(0.4122214708 * r + 0.5363015749 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  const deg = (Math.atan2(B, A) * 180) / Math.PI
  return Math.round(((deg % 360) + 360) % 360)
}

/** A cor pura de uma fatia, como o círculo a desenha. */
export function sliceColor(model, step, sat = 100, light = 50) {
  return `hsl(${MODELS[model].hues[wrap(step)]} ${sat}% ${light}%)`
}

/* ---------- Os controles e seus valores ---------- */

export const DEFAULTS = {
  model: 'tela',
  base: 0,
  // Saturação da página: 0 é cinza, 100 é a dose que a página usa de saída.
  sat: 100,
  // Luminosidade das placas coloridas: 0 é a sombra mais escura, 100 o tom
  // mais claro. De saída, um tom claro, com letra escura.
  light: 70,
}

/** A luminosidade OKLCH das placas para cada posição do controle. */
export function plateLightness(light) {
  return 0.32 + (light / 100) * 0.64
}

/** As palavras que descrevem um valor de saturação ou de luminosidade. */
export function satWord(sat) {
  if (sat === 0) return 'sem cor nenhuma: só cinza'
  if (sat < 35) return 'apagada, quase cinza'
  if (sat < 75) return 'suave'
  if (sat <= 100) return 'viva'
  return 'mais viva que o normal'
}

export function lightWord(light) {
  if (light < 25) return 'sombra: a cor com muito preto'
  if (light < 45) return 'escura'
  if (light < 60) return 'pura, no meio'
  if (light < 85) return 'tom claro'
  return 'quase branca'
}

export function useCirculo() {
  const [model, setModel] = useState(DEFAULTS.model)
  const [base, setBase] = useState(DEFAULTS.base)
  const [sat, setSat] = useState(DEFAULTS.sat)
  const [light, setLight] = useState(DEFAULTS.light)
  const [announcement, setAnnouncement] = useState('')

  const names = MODELS[model].names

  // Os ângulos OKLCH de cada fatia do círculo em vista, calculados uma vez.
  const okHues = useMemo(() => MODELS[model].hues.map(okHue), [model])

  /** O ângulo OKLCH da seção `index` (0 é a abertura). */
  const hueOf = useCallback((index) => okHues[wrap(base + index)], [okHues, base])

  // Antes de pintar: a cor errada não aparece nem por um instante.
  useLayoutEffect(() => {
    const root = document.documentElement.style
    root.setProperty('--cc-h0', hueOf(0))
    root.setProperty('--cc-o0', hueOf(6))
    root.setProperty('--cc-sat', sat / 100)
    const plateL = plateLightness(light)
    root.setProperty('--cc-plate-l', plateL.toFixed(3))
    // Placa escura pede letra branca; placa clara, letra escura.
    root.setProperty('--cc-on-plate', plateL < 0.58 ? '#ffffff' : 'var(--cc-ink)')
  }, [hueOf, sat, light])

  // Ao sair da tela, as outras não herdam as cores.
  useEffect(
    () => () => {
      const root = document.documentElement.style
      for (const name of ['--cc-h0', '--cc-o0', '--cc-sat', '--cc-plate-l', '--cc-on-plate']) {
        root.removeProperty(name)
      }
    },
    [],
  )

  const chooseModel = useCallback((id) => {
    setModel(id)
    setAnnouncement(`${MODELS[id].name}. ${MODELS[id].caption}`)
  }, [])

  const chooseBase = useCallback(
    (step) => {
      const s = wrap(step)
      setBase(s)
      setAnnouncement(
        `Sua cor: ${names[s]}. A oposta: ${names[wrap(s + 6)]}. A página agora começa no ${names[s]} e dá a volta no círculo.`,
      )
    },
    [names],
  )

  const turn = useCallback((by) => chooseBase(base + by), [base, chooseBase])

  const chooseSat = useCallback((value) => {
    setSat(value)
    setAnnouncement(`Saturação ${value}: ${satWord(value)}.`)
  }, [])

  const chooseLight = useCallback((value) => {
    setLight(value)
    setAnnouncement(`Luminosidade ${value}: ${lightWord(value)}.`)
  }, [])

  const reset = useCallback(() => {
    setModel(DEFAULTS.model)
    setBase(DEFAULTS.base)
    setSat(DEFAULTS.sat)
    setLight(DEFAULTS.light)
    setAnnouncement('A página voltou ao começo: círculo da tela, vermelho, cor viva e tom claro.')
  }, [])

  return {
    model,
    base,
    sat,
    light,
    names,
    announcement,
    hueOf,
    chooseModel,
    chooseBase,
    turn,
    chooseSat,
    chooseLight,
    reset,
  }
}
