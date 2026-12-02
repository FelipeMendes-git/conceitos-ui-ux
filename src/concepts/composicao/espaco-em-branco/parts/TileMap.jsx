import { COLS, ROWS } from '../maps.js'
import styles from './parts.module.css'

/*
 * O mapa de uma janela: cada quadradinho cheio é uma marca de tinta, e o
 * vazio é o próprio fundo. Marcas vizinhas viram um traço só, para o desenho
 * ficar leve.
 */
function toPath(cells) {
  const bits = [...cells].map((c) => parseInt(c, 16).toString(2).padStart(4, '0')).join('')
  let path = ''
  for (let y = 0; y < ROWS; y += 1) {
    let x = 0
    while (x < COLS) {
      if (bits[y * COLS + x] === '1') {
        const start = x
        while (x < COLS && bits[y * COLS + x] === '1') x += 1
        path += `M${start} ${y}h${x - start}v1h${start - x}z`
      } else x += 1
    }
  }
  return path
}

export default function TileMap({ cells }) {
  return (
    <svg
      className={styles.map}
      viewBox={`0 0 ${COLS} ${ROWS}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      data-eb-solid=""
    >
      <path d={toPath(cells)} fill="currentColor" />
    </svg>
  )
}
