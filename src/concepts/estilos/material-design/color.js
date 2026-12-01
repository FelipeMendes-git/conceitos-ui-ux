/*
 * Uma cor vira um sistema de cores.
 *
 * O Material escolhe cada cor da página pela "tonalidade" (o quanto ela é
 * clara, de 0 = preto a 100 = branco). Uma cor de origem gera famílias de
 * tons com o mesmo matiz, e cada papel da página usa um tom fixo: o botão no
 * 40, o texto em cima dele no 100. Como a distância entre os tons é fixa, o
 * contraste entre eles também é, seja qual for a cor escolhida.
 *
 * O Google faz isso num espaço de cor próprio (HCT). Aqui usamos o espaço
 * CIELAB, cuja "claridade" é a mesma medida de tom do HCT; o matiz e a
 * saturação variam um pouco, mas o contraste, que é o que importa para a
 * leitura, sai igual. Sem biblioteca: são umas poucas contas.
 */

const D65 = [0.95047, 1, 1.08883]

const finv = (t) => (t ** 3 > 0.008856 ? t ** 3 : (116 * t - 16) / 903.3)
const gamma = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)

/** Claridade, croma e matiz (CIELAB) para as três partes de um RGB, sem cortar. */
function lchToRgb(l, c, h) {
  const rad = (h * Math.PI) / 180
  const a = c * Math.cos(rad)
  const b = c * Math.sin(rad)
  const fy = (l + 16) / 116
  const x = D65[0] * finv(fy + a / 500)
  const y = D65[1] * finv(fy)
  const z = D65[2] * finv(fy - b / 200)
  return [
    3.2404542 * x - 1.5371385 * y - 0.4985314 * z,
    -0.969266 * x + 1.8760108 * y + 0.041556 * z,
    0.0556434 * x - 0.2040259 * y + 1.0572252 * z,
  ]
}

const inGamut = (rgb) => rgb.every((v) => v >= -0.0005 && v <= 1.0005)

/**
 * Um tom de uma família: a claridade é exata; se a cor pedida não existe na
 * tela (saturada demais para aquele tom), a saturação diminui até caber.
 */
export function tone(t, chroma, hue) {
  let lo = 0
  let hi = chroma
  let rgb = lchToRgb(t, chroma, hue)
  if (!inGamut(rgb)) {
    for (let i = 0; i < 18; i++) {
      const mid = (lo + hi) / 2
      if (inGamut(lchToRgb(t, mid, hue))) lo = mid
      else hi = mid
    }
    rgb = lchToRgb(t, lo, hue)
  }
  const hex = rgb
    .map((v) => Math.round(Math.min(1, Math.max(0, gamma(Math.min(1, Math.max(0, v))))) * 255))
    .map((v) => v.toString(16).padStart(2, '0'))
    .join('')
  return `#${hex}`
}

/** Contraste entre duas cores, pela fórmula da WCAG 2. */
export function contrast(hexA, hexB) {
  const lum = (hex) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
  }
  const [a, b] = [lum(hexA), lum(hexB)].sort((x, y) => y - x)
  return (a + 0.05) / (b + 0.05)
}

/* As famílias que saem de uma cor de origem: mesmo matiz (a terciária gira
   60 graus), saturações diferentes. Em 2014 não havia famílias tingidas: o
   cinza era cinza. */
export function families(hue, era) {
  const tinted = era !== '2014'
  return {
    primary: { chroma: era === '2014' ? 62 : 52, hue },
    secondary: { chroma: 18, hue },
    tertiary: { chroma: era === '2014' ? 70 : 30, hue: (hue + 60) % 360 },
    neutral: { chroma: tinted ? 4 : 0, hue },
    variant: { chroma: tinted ? 9 : 0, hue },
  }
}

/* Cada papel da página e o tom que ele usa, no claro e no escuro. É a
   tabela do Material 3, um papel por linha. */
export const ROLES = {
  primary: ['primary', 40, 80],
  'on-primary': ['primary', 100, 20],
  'primary-container': ['primary', 90, 30],
  'on-primary-container': ['primary', 10, 90],
  secondary: ['secondary', 40, 80],
  'secondary-container': ['secondary', 90, 30],
  'on-secondary-container': ['secondary', 10, 90],
  tertiary: ['tertiary', 40, 80],
  'tertiary-container': ['tertiary', 90, 30],
  'on-tertiary-container': ['tertiary', 10, 90],
  surface: ['neutral', 98, 6],
  'surface-lowest': ['neutral', 100, 4],
  'surface-low': ['neutral', 96, 10],
  'surface-container': ['neutral', 94, 12],
  'surface-high': ['neutral', 92, 17],
  'surface-highest': ['neutral', 90, 22],
  'on-surface': ['neutral', 10, 90],
  'on-surface-variant': ['variant', 30, 80],
  outline: ['variant', 50, 60],
  'outline-variant': ['variant', 80, 30],
  'inverse-surface': ['neutral', 20, 90],
  'inverse-on-surface': ['neutral', 95, 20],
}

/** As cores de todos os papéis para uma origem, uma versão e um tema. */
export function scheme(hue, era, dark) {
  const fam = families(hue, era)
  const out = {}
  for (const [role, [family, light, darkTone]] of Object.entries(ROLES)) {
    const f = fam[family]
    out[role] = tone(dark ? darkTone : light, f.chroma, f.hue)
  }
  // Em 2014, a cor da marca era um tom médio e forte (o "500" das tabelas
  // daquela época), e o destaque era outra cor, mais viva.
  if (era === '2014') {
    out.primary = tone(dark ? 70 : 45, fam.primary.chroma, hue)
    out.accent = tone(dark ? 75 : 48, fam.tertiary.chroma, fam.tertiary.hue)
    out.surface = tone(dark ? 13 : 98, 0, 0)
    out['surface-lowest'] = tone(dark ? 26 : 100, 0, 0)
  }
  return out
}

/** Os tons que a seção "Uma cor vira a página inteira" mostra de cada família. */
export const TONES = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 99, 100]
