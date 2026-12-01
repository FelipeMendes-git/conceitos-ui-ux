/*
 * O contraste do texto sobre a aurora desta página, calculado na hora.
 *
 * O ponto mais claro de cada mancha é a cor dela por cima da base, na força
 * que a intensidade dá. Com o véu, uma camada da base volta por cima. A conta
 * do contraste é a das regras de acessibilidade (WCAG 2).
 *
 * Os números precisam bater com o theme.css: PEAK é a opacidade máxima de uma
 * mancha (sky.module.css), VEIL a do véu no meio da coluna de texto.
 */

export const BASES = {
  noite: { ground: '#070a1c', ink: '#f3f1fb' },
  dia: { ground: '#f4f3f9', ink: '#191730' },
}
export const PEAK = 0.9
export const VEIL = 0.72

const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))

const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)

const luminance = (rgb) => {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

const toHex = (rgb) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`

/** Para cada cor da aurora: o pico, o pico com véu e o contraste do texto em cada um. */
export function measure(colors, amount, base) {
  const { ground, ink } = BASES[base]
  const g = toRgb(ground)
  const t = toRgb(ink)
  return colors.map((hex) => {
    const peak = mix(g, toRgb(hex), PEAK * amount)
    const veiled = mix(peak, g, VEIL)
    return {
      color: hex,
      peak: toHex(peak),
      veiled: toHex(veiled),
      bare: ratio(peak, t),
      withVeil: ratio(veiled, t),
    }
  })
}

/** O pior contraste do texto direto sobre a luz, de todas as auroras na força cheia. */
export function worstBare(palettes) {
  return Math.min(...palettes.flatMap((p) => measure(p.colors, 1, 'noite').map((m) => m.bare)))
}

export const formatRatio = (n) =>
  `${n.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}:1`
