import { useEffect, useLayoutEffect, useMemo, useState } from 'react'
import { contrast, hexToOklch, hueDistance, oklchToHex } from './color.js'
import { NEUTRAL_TINTS, SEEDS, STATES, STEP_SETS } from './data.js'

/*
 * O motor da tela: de uma cor de partida, a paleta inteira da página.
 *
 *   Escala principal  12 tons da cor de partida. O tom 9 é a própria cor;
 *                     os de cima clareiam e perdem intensidade (fundos e
 *                     bordas), os de baixo escurecem (texto).
 *   Escala neutra     12 cinzas com a mesma escada de claridade, puxados de
 *                     leve para o matiz da cor de partida.
 *   Cores de aviso    sucesso, atenção, erro e informação. Têm matiz fixo e
 *                     não mudam com a cor de partida: o significado delas
 *                     vale para qualquer marca.
 *
 * Tudo é calculado no OKLCH, em que a claridade de dois matizes diferentes é
 * comparável: o tom 3 do azul e o tom 3 do amarelo parecem igualmente claros.
 *
 * As cores vão para o elemento raiz, para o menu mudar junto, e a página só
 * usa estas variáveis: não há nenhuma outra cor nela.
 */

// Claridade de cada degrau (1 a 12). Os degraus 9 e 10 saem da cor de partida.
const LADDER = [0.988, 0.971, 0.944, 0.914, 0.879, 0.834, 0.765, 0.64, null, null, 0.52, 0.27]
// Quanto da intensidade da cor de partida cada degrau leva.
const CHROMA = [0.06, 0.12, 0.26, 0.38, 0.5, 0.6, 0.7, 0.85, 1, 1, 0.9, 0.5]
// Os cinzas usam a mesma escada; o 9 e o 10 são cinzas médios fixos.
const NEUTRAL_LADDER = [0.988, 0.968, 0.94, 0.912, 0.882, 0.845, 0.79, 0.71, 0.6, 0.55, 0.45, 0.23]
const NEUTRAL_CHROMA = [0.35, 0.45, 0.6, 0.7, 0.8, 0.9, 1, 1, 1, 1, 1, 1]

const WHITE = '#FFFFFF'

/** Escurece um tom até ele passar do contraste mínimo de leitura sobre o fundo. */
function darkenUntil(tone, background, min) {
  let { l, c, h } = tone
  let hex = oklchToHex(tone)
  while (contrast(hex, background) < min && l > 0.15) {
    l -= 0.015
    hex = oklchToHex({ l, c, h })
  }
  return hex
}

export function buildScale(seedHex) {
  const seed = hexToOklch(seedHex)
  // Uma cor de partida muito clara ou muito escura não serve de botão: o
  // degrau 9 fica dentro de uma faixa de claridade útil.
  const solidL = Math.min(0.78, Math.max(0.42, seed.l))
  const c = Math.max(seed.c, 0.02)
  const steps = LADDER.map((l, i) => {
    if (i === 8) return oklchToHex({ l: solidL, c, h: seed.h })
    if (i === 9) return oklchToHex({ l: solidL - 0.05, c, h: seed.h })
    return oklchToHex({ l, c: c * CHROMA[i], h: seed.h })
  })
  // O texto colorido (11) precisa ser legível sobre os fundos claros.
  steps[10] = darkenUntil({ l: LADDER[10], c: c * CHROMA[10], h: seed.h }, steps[1], 4.8)
  return steps
}

export function buildNeutrals(seedHex, tint) {
  const { h } = hexToOklch(seedHex)
  return NEUTRAL_LADDER.map((l, i) => oklchToHex({ l, c: tint * NEUTRAL_CHROMA[i], h }))
}

/** As quatro cores de aviso: fundo, borda, cor cheia e texto. */
export function buildStates(paper) {
  return STATES.map((s) => {
    const bg = oklchToHex({ l: 0.955, c: 0.04, h: s.h })
    return {
      ...s,
      bg,
      border: oklchToHex({ l: 0.84, c: 0.09, h: s.h }),
      solid: oklchToHex({ l: s.solidL, c: 0.17, h: s.h }),
      text: darkenUntil({ l: 0.5, c: 0.13, h: s.h }, bg, 5),
      onPaper: darkenUntil({ l: 0.5, c: 0.13, h: s.h }, paper, 4.8),
    }
  })
}

/** Com menos tons, cada papel cai no tom disponível mais próximo. */
export function collapse(steps, count) {
  const kept = STEP_SETS[count]
  return steps.map((_, i) => {
    const n = i + 1
    const nearest = kept.reduce((best, k) => (Math.abs(k - n) < Math.abs(best - n) ? k : best))
    return steps[nearest - 1]
  })
}

const VAR_NAMES = [
  ...Array.from({ length: 12 }, (_, i) => `--pal-p${i + 1}`),
  ...Array.from({ length: 12 }, (_, i) => `--pal-n${i + 1}`),
  '--pal-on-solid',
  ...STATES.flatMap((s) => ['bg', 'border', 'solid', 'text', 'on'].map((k) => `--pal-${s.id}-${k}`)),
]

export function usePalette() {
  const [seed, setSeed] = useState(SEEDS[0].hex)
  const [count, setCount] = useState(12)
  const [tintId, setTintId] = useState('puxado')
  const [announcement, setAnnouncement] = useState('')

  const tint = NEUTRAL_TINTS.find((t) => t.id === tintId).chroma

  const palette = useMemo(() => {
    const fullScale = buildScale(seed)
    const fullNeutrals = buildNeutrals(seed, tint)
    const scale = collapse(fullScale, count)
    const neutrals = collapse(fullNeutrals, count)
    const states = buildStates(neutrals[0])
    // A letra sobre a cor cheia é a que contrasta mais: branca ou o cinza 12.
    const onSolid = contrast(WHITE, scale[8]) >= contrast(neutrals[11], scale[8]) ? WHITE : neutrals[11]
    const seedLch = hexToOklch(seed)
    // Quanto a cor de partida se parece com cada cor de aviso.
    const clashes = states
      .map((s) => ({ state: s, degrees: Math.round(hueDistance(seedLch.h, s.h)) }))
      .filter((x) => x.degrees < 20 && seedLch.c > 0.08)
    return {
      fullScale,
      scale,
      neutrals,
      states,
      onSolid,
      clashes,
      checks: {
        text: contrast(neutrals[11], neutrals[0]),
        soft: contrast(neutrals[10], neutrals[0]),
        button: contrast(onSolid, scale[8]),
        link: contrast(scale[10], neutrals[0]),
      },
    }
  }, [seed, tint, count])

  useLayoutEffect(() => {
    const root = document.documentElement.style
    palette.scale.forEach((hex, i) => root.setProperty(`--pal-p${i + 1}`, hex))
    palette.neutrals.forEach((hex, i) => root.setProperty(`--pal-n${i + 1}`, hex))
    root.setProperty('--pal-on-solid', palette.onSolid)
    palette.states.forEach((s) => {
      root.setProperty(`--pal-${s.id}-bg`, s.bg)
      root.setProperty(`--pal-${s.id}-border`, s.border)
      root.setProperty(`--pal-${s.id}-solid`, s.solid)
      root.setProperty(`--pal-${s.id}-text`, s.text)
      root.setProperty(`--pal-${s.id}-on`, s.onPaper)
    })
  }, [palette])

  // Ao sair da tela, as outras não herdam a paleta.
  useEffect(
    () => () => {
      const root = document.documentElement.style
      VAR_NAMES.forEach((name) => root.removeProperty(name))
    },
    [],
  )

  const chooseSeed = (hex, name) => {
    setSeed(hex.toUpperCase())
    setAnnouncement(`Cor de partida ${name ?? hex}. A página inteira foi repintada.`)
  }
  const chooseCount = (n) => {
    setCount(n)
    setAnnouncement(`A página agora usa ${n} tons por cor.`)
  }
  const chooseTint = (id) => {
    setTintId(id)
    setAnnouncement(`Cinzas: ${NEUTRAL_TINTS.find((t) => t.id === id).name.toLowerCase()}.`)
  }

  return { seed, count, tintId, palette, announcement, chooseSeed, chooseCount, chooseTint }
}
