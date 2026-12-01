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
 * O laboratório da abertura pinta a página inteira: a cor escolhida, o
 * esquema (de que fatias sai a cor de cada seção), a saturação e a
 * luminosidade, do claro ao escuro. As medidas são escritas no elemento raiz
 * (--cc-*), e o theme.css veste a página e o menu a partir delas.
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

/* ---------- Os esquemas ----------
   De que fatia sai a cor de cada faixa da página (0 é a abertura). */

export const SECTION_COUNT = 7

export const SCHEMES = [
  {
    id: 'volta',
    name: 'A volta inteira',
    caption: 'Cada seção anda um pedaço do círculo. A última chega perto de onde a primeira começou.',
    offset: (i) => Math.round((i * STEPS) / SECTION_COUNT),
  },
  {
    id: 'uma',
    name: 'Uma cor só',
    caption: 'A página inteira numa fatia. Muda só o claro e o escuro.',
    offset: () => 0,
  },
  {
    id: 'vizinhas',
    name: 'Vizinhas',
    caption: 'A sua cor e as duas fatias ao lado. Nada briga.',
    offset: (i) => [0, 1, -1][i % 3],
  },
  {
    id: 'opostas',
    name: 'Opostas',
    caption: 'A sua cor e a do outro lado do círculo, uma seção cada. Tudo salta.',
    offset: (i) => (i % 2 ? 6 : 0),
  },
]

/* ---------- Os controles e seus valores ---------- */

export const DEFAULTS = {
  model: 'tela',
  base: 0,
  scheme: 'volta',
  // Saturação da página: 0 é cinza, 100 é a dose que a página usa de saída.
  sat: 100,
  // Luminosidade: de 0 a 49, a página escura (a cor com preto); de 50 a 100,
  // a página clara (a cor com branco).
  light: 72,
}

/*
 * As medidas da página para cada posição da luminosidade.
 *
 * O meio do caminho fica de fora: num fundo de claro médio, nem letra preta
 * nem letra branca passa no contraste. Por isso o controle pula do escuro
 * (fundo de 0,16 a 0,36) para o claro (fundo de 0,8 a 0,97).
 */
export function pageTones(light) {
  if (light < 50) {
    const bg = 0.16 + (light / 49) * 0.2
    return {
      dark: true,
      bg,
      bgC: 0.06,
      plate: bg + 0.16,
      strong: 0.84,
    }
  }
  const bg = 0.8 + ((light - 50) / 50) * 0.17
  return {
    dark: false,
    bg,
    // Perto do branco, a cor cabe menos: a força acompanha o claro.
    bgC: 0.02 + (1 - (bg - 0.8) / 0.17) * 0.07,
    plate: bg - 0.15,
    strong: 0.42,
  }
}

/** As palavras que descrevem um valor de saturação ou de luminosidade. */
export function satWord(sat) {
  if (sat === 0) return 'sem cor: só cinza'
  if (sat < 35) return 'apagada'
  if (sat < 75) return 'suave'
  if (sat <= 100) return 'viva'
  return 'mais viva que o normal'
}

export function lightWord(light) {
  if (light < 20) return 'sombra, quase preto'
  if (light < 50) return 'escura'
  if (light < 80) return 'tom claro'
  return 'quase branca'
}

const ROOT_VARS = [
  '--cc-h0',
  '--cc-o0',
  '--cc-sat',
  '--cc-bg-l',
  '--cc-bg-c',
  '--cc-plate-l',
  '--cc-strong-l',
  '--cc-fg',
  '--cc-fg-muted',
  '--cc-on-strong',
  '--cc-line',
]

export function useCirculo() {
  const [model, setModel] = useState(DEFAULTS.model)
  const [base, setBase] = useState(DEFAULTS.base)
  const [scheme, setScheme] = useState(DEFAULTS.scheme)
  const [sat, setSat] = useState(DEFAULTS.sat)
  const [light, setLight] = useState(DEFAULTS.light)
  const [announcement, setAnnouncement] = useState('')

  const names = MODELS[model].names
  const current = SCHEMES.find((s) => s.id === scheme)

  // Os ângulos OKLCH de cada fatia do círculo em vista, calculados uma vez.
  const okHues = useMemo(() => MODELS[model].hues.map(okHue), [model])

  /** A fatia da faixa `index` da página (0 é a abertura). */
  const stepOf = useCallback((index) => wrap(base + current.offset(index)), [base, current])

  /** O ângulo OKLCH de uma fatia. */
  const hueAt = useCallback((step) => okHues[wrap(step)], [okHues])

  /** As fatias que a página usa, sem repetir. */
  const used = useMemo(
    () => [...new Set(Array.from({ length: SECTION_COUNT }, (_, i) => stepOf(i)))],
    [stepOf],
  )

  // Antes de pintar: a cor errada não aparece nem por um instante.
  useLayoutEffect(() => {
    const root = document.documentElement.style
    const t = pageTones(light)
    root.setProperty('--cc-h0', hueAt(stepOf(0)))
    root.setProperty('--cc-o0', hueAt(stepOf(0) + 6))
    root.setProperty('--cc-sat', sat / 100)
    root.setProperty('--cc-bg-l', t.bg.toFixed(3))
    root.setProperty('--cc-bg-c', t.bgC.toFixed(3))
    root.setProperty('--cc-plate-l', t.plate.toFixed(3))
    root.setProperty('--cc-strong-l', t.strong)
    root.setProperty('--cc-fg', t.dark ? '#ffffff' : '#1c1a1f')
    root.setProperty('--cc-fg-muted', t.dark ? 'rgb(255 255 255 / 0.82)' : '#3f3b45')
    root.setProperty('--cc-on-strong', t.dark ? '#1c1a1f' : '#ffffff')
    root.setProperty('--cc-line', t.dark ? 'rgb(255 255 255 / 0.35)' : 'rgb(28 26 31 / 0.22)')
  }, [hueAt, stepOf, sat, light])

  // Ao sair da tela, as outras não herdam as cores.
  useEffect(
    () => () => {
      const root = document.documentElement.style
      ROOT_VARS.forEach((name) => root.removeProperty(name))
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
      setAnnouncement(`Sua cor: ${names[s]}. A oposta: ${names[wrap(s + 6)]}.`)
    },
    [names],
  )

  const chooseScheme = useCallback((id) => {
    const item = SCHEMES.find((s) => s.id === id)
    setScheme(id)
    setAnnouncement(`Esquema: ${item.name}. ${item.caption}`)
  }, [])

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
    setScheme(DEFAULTS.scheme)
    setSat(DEFAULTS.sat)
    setLight(DEFAULTS.light)
    setAnnouncement('A página voltou ao começo.')
  }, [])

  return {
    model,
    base,
    scheme,
    sat,
    light,
    names,
    used,
    announcement,
    stepOf,
    hueAt,
    chooseModel,
    chooseBase,
    chooseScheme,
    chooseSat,
    chooseLight,
    reset,
  }
}
