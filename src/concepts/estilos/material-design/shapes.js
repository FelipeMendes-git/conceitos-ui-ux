/*
 * As formas da página, desenhadas como recortes de 72 pontos.
 *
 * Todas têm o mesmo número de pontos de propósito: assim o navegador
 * consegue transformar uma forma na outra suavemente, como o Material
 * Expressivo faz quando uma peça é escolhida ou quando a versão muda.
 */

const POINTS = 72

/** Distância do centro até a borda, no ângulo a, para cada tipo de forma. */
const RADIUS = {
  // Quadrado de cantos quase retos (2014) e quadrado arredondado.
  square: (a) => (Math.abs(Math.cos(a)) ** 14 + Math.abs(Math.sin(a)) ** 14) ** (-1 / 14),
  squircle: (a) => (Math.abs(Math.cos(a)) ** 4 + Math.abs(Math.sin(a)) ** 4) ** (-1 / 4),
  circle: () => 1,
  // Biscoitos e flores: ondas na borda. O número é a quantidade de ondas.
  cookie4: (a) => 0.88 + 0.12 * Math.cos(4 * a),
  cookie6: (a) => 0.9 + 0.1 * Math.cos(6 * a),
  cookie7: (a) => 0.9 + 0.1 * Math.cos(7 * a),
  cookie9: (a) => 0.92 + 0.08 * Math.cos(9 * a),
  clover: (a) => 0.72 + 0.28 * Math.abs(Math.cos(2 * a)) ** 0.6,
  sunny: (a) => 0.93 + 0.07 * Math.cos(8 * a),
}

function polygon(kind) {
  const r = RADIUS[kind]
  const pts = []
  // Os pontos todos começam no mesmo ângulo: a transformação não gira.
  for (let i = 0; i < POINTS; i++) {
    const a = (i / POINTS) * Math.PI * 2 - Math.PI / 2
    const d = r(a) * 50
    pts.push(`${(50 + d * Math.cos(a)).toFixed(2)}% ${(50 + d * Math.sin(a)).toFixed(2)}%`)
  }
  return `polygon(${pts.join(',')})`
}

export const SHAPES = Object.fromEntries(Object.keys(RADIUS).map((k) => [k, polygon(k)]))

/* A forma do número de cada seção em 2025: uma diferente por seção, tiradas
   da biblioteca de formas do Material Expressivo. */
export const SECTION_SHAPES = ['cookie9', 'clover', 'cookie4', 'sunny', 'cookie6', 'cookie7']

/** A forma de uma peça conforme a versão da página. */
export function shapeFor(era, expressive) {
  if (era === '2014') return SHAPES.square
  if (era === '2021') return SHAPES.circle
  return SHAPES[expressive]
}
