/*
 * Contas de cor da tela "Cores e marca", sem biblioteca.
 *
 * O laboratório precisa comparar matizes de marcas diferentes e achar o
 * maior vão entre eles. Para isso usa o OKLCH, um espaço de cor em que o
 * matiz e a claridade de duas cores diferentes são comparáveis a olho (no
 * HSL, um amarelo e um azul com a mesma "luz" têm claridades bem diferentes).
 */

const toLinear = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const toGamma = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)

const hexToRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => v / 255)
}

/** #RRGGBB → { l, c, h } no OKLCH. */
export function hexToOklch(hex) {
  const [r, g, b] = hexToRgb(hex).map(toLinear)
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s
  return { l: L, c: Math.hypot(A, B), h: ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360 }
}

/** { l, c, h } → #RRGGBB. Se a cor não cabe na tela, reduz a intensidade até caber. */
export function oklchToHex({ l, c, h }) {
  for (let chroma = c; chroma >= 0; chroma -= 0.005) {
    const a = chroma * Math.cos((h * Math.PI) / 180)
    const b = chroma * Math.sin((h * Math.PI) / 180)
    const l1 = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3
    const m1 = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3
    const s1 = (l - 0.0894841775 * a - 1.291485548 * b) ** 3
    const rgb = [
      4.0767416621 * l1 - 3.3077115913 * m1 + 0.2309699292 * s1,
      -1.2684380046 * l1 + 2.6097574011 * m1 - 0.3413193965 * s1,
      -0.0041960863 * l1 - 0.7034186147 * m1 + 1.707614701 * s1,
    ]
    if (rgb.every((v) => v >= -0.0005 && v <= 1.0005)) {
      return (
        '#' +
        rgb
          .map((v) => Math.round(Math.min(1, Math.max(0, toGamma(Math.max(0, v)))) * 255))
          .map((v) => v.toString(16).padStart(2, '0'))
          .join('')
          .toUpperCase()
      )
    }
  }
  return '#808080'
}

/** Luminância relativa e contraste, pela fórmula das diretrizes de acessibilidade (WCAG). */
const luminance = (hex) => {
  const [r, g, b] = hexToRgb(hex).map(toLinear)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** Distância entre dois matizes, em graus (0 a 180). */
export const hueDistance = (a, b) => {
  const d = Math.abs(a - b) % 360
  return d > 180 ? 360 - d : d
}

/**
 * O maior vão entre os matizes de um grupo de cores: devolve o matiz do meio
 * do vão e as duas cores que o cercam.
 */
export function widestGap(colors) {
  const sorted = colors
    .map((c) => ({ ...c, h: hexToOklch(c.hex).h }))
    .sort((a, b) => a.h - b.h)
  let best = { size: -1 }
  sorted.forEach((from, i) => {
    const to = sorted[(i + 1) % sorted.length]
    const size = (to.h - from.h + 360) % 360 || 360
    if (size > best.size) best = { size, from, to, h: (from.h + size / 2) % 360 }
  })
  return best
}
