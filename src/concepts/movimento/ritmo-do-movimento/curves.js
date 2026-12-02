/*
 * As curvas da página: cada uma é uma função que recebe o tempo (de 0 a 1) e
 * devolve o caminho já percorrido (de 0 a 1, ou um pouco além, na mola).
 *
 * As mesmas curvas existem em dois formatos: como função, para desenhar os
 * gráficos e mover as peças quadro a quadro, e como texto de CSS, para as
 * transições que o próprio navegador faz (passar o mouse, abrir o seletor).
 */

/* Curva de Bézier com dois pontos de controle, como as do CSS. Para um tempo
   x, acha o parâmetro t da curva pelo método de Newton e devolve a altura. */
function bezier(x1, y1, x2, y2) {
  const cx = 3 * x1
  const bx = 3 * (x2 - x1) - cx
  const ax = 1 - cx - bx
  const cy = 3 * y1
  const by = 3 * (y2 - y1) - cy
  const ay = 1 - cy - by

  const sampleX = (t) => ((ax * t + bx) * t + cx) * t
  const sampleY = (t) => ((ay * t + by) * t + cy) * t
  const slopeX = (t) => (3 * ax * t + 2 * bx) * t + cx

  return (x) => {
    if (x <= 0) return 0
    if (x >= 1) return 1
    let t = x
    for (let i = 0; i < 8; i += 1) {
      const error = sampleX(t) - x
      const slope = slopeX(t)
      if (Math.abs(error) < 1e-5 || Math.abs(slope) < 1e-6) break
      t -= error / slope
    }
    return sampleY(Math.min(1, Math.max(0, t)))
  }
}

/* A mola: um peso preso num elástico, amortecido. Passa cerca de 25% do ponto,
   volta, oscila pouco e assenta perto do fim do tempo. */
const DAMPING = 4.6
const FREQUENCY = 10.54

function spring(x) {
  if (x <= 0) return 0
  if (x >= 1) return 1
  return 1 - Math.exp(-DAMPING * x) * (Math.cos(FREQUENCY * x) + (DAMPING / FREQUENCY) * Math.sin(FREQUENCY * x))
}

/* A mesma mola em 41 pontos, no formato que o CSS entende (uma linha que
   liga os pontos). Navegador antigo recebe uma curva que passa do ponto uma
   vez só. */
const SPRING_POINTS = Array.from({ length: 41 }, (_, i) => (i === 40 ? 1 : +spring(i / 40).toFixed(3)))
const SPRING_CSS = `linear(${SPRING_POINTS.join(', ')})`
const SPRING_FALLBACK = 'cubic-bezier(0.34, 1.56, 0.64, 1)'

function supportsLinear() {
  return typeof CSS !== 'undefined' && CSS.supports?.('transition-timing-function', 'linear(0, 0.5, 1)')
}

export const CURVE_FN = {
  linear: (x) => Math.min(1, Math.max(0, x)),
  // A "freada enfatizada" do Material Design 3.
  saida: bezier(0.05, 0.7, 0.1, 1),
  // A "arrancada enfatizada" do Material Design 3.
  entrada: bezier(0.3, 0, 0.8, 0.15),
  ambas: bezier(0.65, 0, 0.35, 1),
  mola: spring,
  // As duas curvas-padrão do IBM Carbon (produtiva e expressiva).
  carbonProdutiva: bezier(0.2, 0, 0.38, 0.9),
  carbonExpressiva: bezier(0.4, 0.14, 0.3, 1),
}

const CURVE_CSS = {
  linear: 'linear',
  saida: 'cubic-bezier(0.05, 0.7, 0.1, 1)',
  entrada: 'cubic-bezier(0.3, 0, 0.8, 0.15)',
  ambas: 'cubic-bezier(0.65, 0, 0.35, 1)',
}

/** A curva em texto de CSS, para transições e para animações do navegador. */
export function curveCss(id) {
  if (id === 'mola') return supportsLinear() ? SPRING_CSS : SPRING_FALLBACK
  return CURVE_CSS[id] ?? CURVE_CSS.saida
}

/**
 * Move alguma coisa quadro a quadro. A cada quadro, chama onFrame com o tempo
 * (0 a 1) e o caminho (já passado pela curva). Devolve a função que para.
 */
export function tween({ duration, curve, onFrame, onDone, delay = 0 }) {
  const fn = typeof curve === 'function' ? curve : CURVE_FN[curve]
  let frame = 0
  let start = null

  if (duration <= 0) {
    onFrame(1, 1)
    onDone?.()
    return () => {}
  }

  const step = (now) => {
    if (start === null) start = now + delay
    const t = Math.min(1, Math.max(0, (now - start) / duration))
    onFrame(t, fn(t))
    if (t < 1) frame = requestAnimationFrame(step)
    else onDone?.()
  }
  frame = requestAnimationFrame(step)
  return () => cancelAnimationFrame(frame)
}
