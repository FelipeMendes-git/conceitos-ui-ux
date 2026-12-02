import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react'

/*
 * As receitas e o estado do laboratório.
 *
 * Uma harmonia é uma receita de distâncias em volta do círculo de cores: a
 * partir de uma cor de partida, ela diz onde estão as outras. Aqui as
 * distâncias são medidas em graus de matiz no OKLCH, o espaço de cor em que a
 * mesma luminosidade é o mesmo claro aos olhos em qualquer matiz. Assim, as
 * cores de uma receita mudam de matiz sem que uma fique mais apagada que a
 * outra, e o texto passa no contraste em todas.
 *
 * O laboratório pinta a página inteira: a receita, a cor de partida e a dose
 * (uma cor manda, ou todas com a mesma força). As cores são escritas no
 * elemento raiz (--hm-*); o theme.css e as faixas vestem a página e o menu a
 * partir delas.
 */

export const HARMONIES = [
  {
    id: 'mono',
    name: 'Monocromática',
    offsets: [0, 0, 0],
    // Na monocromática, as cores mudam só de claro e escuro.
    strongL: [0.42, 0.3, 0.52],
    tintL: [0.955, 0.9, 0.85],
  },
  { id: 'analoga', name: 'Análoga', offsets: [0, 35, -35] },
  { id: 'complementar', name: 'Complementar', offsets: [0, 180] },
  { id: 'dividida', name: 'Complementar dividida', offsets: [0, 150, 210] },
  { id: 'triade', name: 'Tríade', offsets: [0, 120, 240] },
  { id: 'tetrade', name: 'Tetrádica', offsets: [0, 90, 180, 270] },
]

/* Nomes aproximados de cada trecho do matiz no OKLCH (em graus). */
const HUE_NAMES = [
  [15, 'rosa'],
  [40, 'vermelho'],
  [62, 'laranja'],
  [85, 'âmbar'],
  [112, 'amarelo'],
  [135, 'lima'],
  [165, 'verde'],
  [195, 'verde-água'],
  [225, 'ciano'],
  [272, 'azul'],
  [300, 'violeta'],
  [335, 'roxo'],
  [361, 'magenta'],
]

export const wrapHue = (h) => ((Math.round(h) % 360) + 360) % 360

export function hueName(h) {
  const x = wrapHue(h)
  return HUE_NAMES.find(([limit]) => x < limit)[1]
}

/* Os papéis de cada cor na página, na ordem da receita. */
export const ROLES = ['Partida e fundo', 'Botões e links', 'Detalhes', 'Quarta faixa']

const ROOT_VARS = [
  ...[0, 1, 2, 3].flatMap((i) => [`--hm-c${i}`, `--hm-t${i}`, `--hm-on${i}`]),
  '--hm-on-action',
  '--hm-action-ink',
  '--hm-ground',
  '--hm-deep',
  '--hm-action',
]

export const DEFAULTS = { harmony: 'complementar', base: 262, dose: 'manda' }

/*
 * As cores de uma receita.
 *   strong  número, botão, placa: escuro o bastante para letra branca (7:1)
 *   tint    fundo de faixa: claro o bastante para letra quase preta (12:1)
 * Na dose "iguais", as faixas ganham a força cheia, todas no mesmo nível.
 */
export function harmonyColors(harmony, base, dose) {
  const equal = dose === 'iguais'
  return harmony.offsets.map((off, i) => {
    const hue = wrapHue(base + off)
    // Amarelos e âmbares escuros viram marrom: nesse trecho, a cor forte fica
    // clara e a letra sobre ela, quase preta (acima de 9:1).
    const bright = !harmony.strongL && hue >= 55 && hue <= 135
    const sL = harmony.strongL ? harmony.strongL[i] : bright ? 0.8 : 0.45
    const tL = harmony.tintL ? harmony.tintL[i] : 0.915
    // Na dose "uma manda", só a cor de partida tem fundo com mais cor; as
    // outras ficam quase brancas e aparecem nos botões e nos detalhes.
    const tC = harmony.tintL ? 0.035 : i === 0 ? 0.05 : 0.035
    return {
      hue,
      name: hueName(hue),
      strong: `oklch(${sL} 0.16 ${hue})`,
      on: bright ? 'var(--hm-ink)' : '#fff',
      tint: equal ? `oklch(${harmony.tintL ? tL - 0.1 : 0.8} 0.15 ${hue})` : `oklch(${tL} ${tC} ${hue})`,
    }
  })
}

export function useHarmony() {
  const [harmonyId, setHarmonyId] = useState(DEFAULTS.harmony)
  const [base, setBase] = useState(DEFAULTS.base)
  const [dose, setDose] = useState(DEFAULTS.dose)
  const [announcement, setAnnouncement] = useState('')

  const harmony = HARMONIES.find((h) => h.id === harmonyId)
  const colors = useMemo(() => harmonyColors(harmony, base, dose), [harmony, base, dose])

  useLayoutEffect(() => {
    const root = document.documentElement.style
    // Receitas de duas ou três cores repetem as primeiras nas faixas que
    // sobram: a página sempre tem quatro tons de faixa.
    for (let i = 0; i < 4; i++) {
      const c = colors[i % colors.length]
      root.setProperty(`--hm-c${i}`, c.strong)
      root.setProperty(`--hm-t${i}`, c.tint)
      root.setProperty(`--hm-on${i}`, c.on)
    }
    root.setProperty('--hm-ground', colors[0].tint)
    root.setProperty('--hm-deep', `oklch(0.25 0.07 ${colors[0].hue})`)
    root.setProperty('--hm-action', (colors[1] || colors[0]).strong)
    root.setProperty('--hm-on-action', (colors[1] || colors[0]).on)
    // A cor de ação como letra sobre fundo claro: sempre escura (acima de 7:1).
    root.setProperty('--hm-action-ink', `oklch(0.4 0.14 ${(colors[1] || colors[0]).hue})`)
  }, [colors])

  // Ao sair da tela, as outras não herdam as cores.
  useEffect(
    () => () => {
      const root = document.documentElement.style
      ROOT_VARS.forEach((name) => root.removeProperty(name))
    },
    [],
  )

  const chooseHarmony = useCallback(
    (id) => {
      const h = HARMONIES.find((x) => x.id === id)
      setHarmonyId(id)
      const names = harmonyColors(h, base, dose).map((c) => c.name)
      setAnnouncement(`${h.name}: ${[...new Set(names)].join(', ')}.`)
    },
    [base, dose],
  )

  const chooseBase = useCallback((value) => setBase(wrapHue(value)), [])

  const chooseDose = useCallback((value) => {
    setDose(value)
    setAnnouncement(value === 'iguais' ? 'Todas as cores com a mesma força.' : 'Uma cor manda, as outras servem.')
  }, [])

  return { harmony, colors, base, dose, announcement, chooseHarmony, chooseBase, chooseDose }
}
