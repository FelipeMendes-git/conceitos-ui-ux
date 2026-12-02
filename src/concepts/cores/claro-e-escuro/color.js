/*
 * Contas de cor desta tela, sem biblioteca.
 *
 * contrast: o contraste do WCAG 2, de 1 (nenhum) a 21 (preto no branco).
 * invert:   o que a inversão faz com uma cor: cada canal vira o oposto.
 */

const channels = (hex) => {
  const n = parseInt(hex.slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

const linear = (c) => {
  const v = c / 255
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
}

const luminance = (hex) => {
  const [r, g, b] = channels(hex).map(linear)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

export const invert = (hex) =>
  '#' +
  channels(hex)
    .map((c) => (255 - c).toString(16).padStart(2, '0'))
    .join('')

export const fmt = (n) => n.toLocaleString('pt-BR', { maximumFractionDigits: 1, minimumFractionDigits: 1 })
