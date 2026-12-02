/*
 * Contas de cor da tela "Contraste e leitura", sem biblioteca.
 *
 * O contraste é o do WCAG 2: compara a luz (luminância) das duas cores, não
 * o matiz. Vai de 1 (nenhuma diferença) a 21 (preto no branco).
 *
 * A tela faz a conta ao contrário: dado um contraste, acha a cor. Para os
 * cinzas é uma conta direta; para uma cor com matiz (o azul dos links e do
 * botão) a claridade é procurada no OKLCH, em que mexer na claridade não
 * muda o matiz que o olho vê.
 */

const toLinear = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const toGamma = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)

const hexToRgb = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => v / 255)
}

const toHex = (rgb) =>
  '#' +
  rgb
    .map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()

export const luminance = (hex) => {
  const [r, g, b] = hexToRgb(hex).map(toLinear)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

/** O cinza mais escuro que o fundo que dá exatamente o contraste pedido. */
export function grayForRatio(bg, ratio) {
  const target = Math.max(0, (luminance(bg) + 0.05) / ratio - 0.05)
  // Arredonda para o lado escuro: o cinza pronto nunca fica abaixo do pedido.
  const v = Math.floor(toGamma(target) * 255) / 255
  return toHex([v, v, v])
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
    if (rgb.every((v) => v >= -0.0005 && v <= 1.0005)) return toHex(rgb.map((v) => toGamma(Math.max(0, v))))
  }
  return '#808080'
}

/**
 * Um tom do matiz h, mais escuro que a cor de comparação, com o contraste
 * pedido contra ela. Busca binária na claridade: quanto mais claro o tom,
 * menor o contraste.
 */
export function hueForRatio(h, c, against, ratio) {
  let lo = 0
  let hi = 1
  for (let i = 0; i < 30; i++) {
    const mid = (lo + hi) / 2
    if (contrast(oklchToHex({ l: mid, c, h }), against) > ratio) lo = mid
    else hi = mid
  }
  return oklchToHex({ l: lo, c, h })
}

/** 4.52 → "4,5"; 15.8 → "15". Arredonda para baixo: um 4,49 nunca aparece como 4,5. */
export const fmt = (n) =>
  n >= 10 ? Math.floor(n).toString() : String(Math.floor(n * 10) / 10).replace('.', ',')
