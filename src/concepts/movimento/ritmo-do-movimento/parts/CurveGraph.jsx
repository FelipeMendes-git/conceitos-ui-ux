import { forwardRef } from 'react'
import { CURVE_FN } from '../curves.js'
import styles from './graph.module.css'

/*
 * O gráfico de uma curva: o tempo anda para a direita, o caminho sobe.
 * Uma reta é velocidade constante; uma curva que sobe rápido e deita no fim
 * é uma freada. A linha tracejada de cima marca a chegada: a mola passa dela.
 *
 * O ponto (ref) é movido por quem usa o gráfico, com placeDot.
 */

// O desenho ocupa de 8 a 92 na horizontal; a chegada fica em 26 e a partida
// em 86, o que deixa espaço para a mola passar do ponto.
const X0 = 8
const X1 = 92
const BOTTOM = 86
const TOP = 26

const px = (t) => X0 + t * (X1 - X0)
const py = (p) => BOTTOM - p * (BOTTOM - TOP)

function pathFor(fn) {
  let d = ''
  for (let i = 0; i <= 80; i += 1) {
    const t = i / 80
    d += `${i ? 'L' : 'M'}${px(t).toFixed(2)} ${py(fn(t)).toFixed(2)}`
  }
  return d
}

/** Põe o ponto do gráfico no tempo t, à altura p. */
export function placeDot(node, t, p) {
  if (!node) return
  node.setAttribute('cx', px(t).toFixed(2))
  node.setAttribute('cy', py(p).toFixed(2))
}

const CurveGraph = forwardRef(function CurveGraph({ curves, className = '', grid = true }, dotRef) {
  const list = Array.isArray(curves) ? curves : [curves]

  return (
    <svg viewBox="0 0 100 100" className={`${styles.graph} ${className}`} aria-hidden="true" focusable="false">
      {grid && (
        <g className={styles.grid}>
          {[0.25, 0.5, 0.75].map((t) => (
            <line key={t} x1={px(t)} x2={px(t)} y1={TOP - 12} y2={BOTTOM} />
          ))}
        </g>
      )}
      <line className={styles.goal} x1={X0} x2={X1} y1={TOP} y2={TOP} />
      <line className={styles.axis} x1={X0} x2={X1} y1={BOTTOM} y2={BOTTOM} />
      {list.map((id, i) => (
        <path key={id} d={pathFor(CURVE_FN[id])} className={styles.curve} data-second={i > 0 || undefined} />
      ))}
      <circle ref={dotRef} className={styles.dot} r="4.2" cx={px(0)} cy={py(0)} />
    </svg>
  )
})

export default CurveGraph
