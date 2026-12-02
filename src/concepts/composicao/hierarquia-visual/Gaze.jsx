import { useCallback, useEffect, useRef, useState } from 'react'
import { rank } from './hierarchy.js'
import styles from './gaze.module.css'

/*
 * A ordem do olhar: marcas numeradas na margem de cada bloco, ligadas por um
 * traço. As posições vêm dos próprios elementos da página, e a ordem é
 * recalculada com as ferramentas que estão ligadas.
 *
 *   ordem definida    1, 2, 3 e o traço
 *   tudo igual        "?" em todos
 *   tudo grita        "1" em todos: cada um se acha o primeiro
 */
export default function Gaze({ off, shout }) {
  const layer = useRef(null)
  const [groups, setGroups] = useState([])

  const measure = useCallback(() => {
    const page = layer.current?.parentElement
    if (!page) return
    const origin = page.getBoundingClientRect()
    const radius = origin.width < 700 ? 10 : 15

    // A marca fica à esquerda da primeira linha do texto, fora das letras.
    const place = (element) => {
      const range = document.createRange()
      range.selectNodeContents(element)
      const line = range.getClientRects()[0] ?? element.getBoundingClientRect()
      return {
        x: Math.max(radius + 1, line.left - origin.left - radius - (radius > 10 ? 9 : 2)),
        y: line.top - origin.top + line.height / 2,
      }
    }

    const next = [...page.querySelectorAll('[data-hv-grupo]')].map((group) => {
      const items = [...group.querySelectorAll('[data-hv-olhar]')].filter(
        (item) => item.closest('[data-hv-grupo]') === group,
      )
      // O nome da tela fica no cabeçalho comum, fora do grupo da abertura.
      if (group.dataset.hvGrupo === 'abertura') {
        const title = page.querySelector('header h1')
        title.dataset.hvOlhar = '1 1 1 1'
        items.unshift(title)
      }
      if (items.length < 2) return null
      const order = shout ? null : rank(items, off)
      return {
        key: group.dataset.hvGrupo,
        radius,
        marks: (order ?? items).slice(0, 3).map(place),
        labels: order ? ['1', '2', '3'] : Array(3).fill(shout ? '1' : '?'),
        ordered: Boolean(order),
      }
    })
    setGroups(next.filter(Boolean))
  }, [off, shout])

  useEffect(() => {
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(layer.current.parentElement)
    document.fonts?.ready.then(measure)
    return () => observer.disconnect()
  }, [measure])

  return (
    <div ref={layer} className={styles.layer} aria-hidden="true">
      <svg className={styles.drawing}>
        {groups.map((group) => (
          <g key={`${group.key}-${group.ordered}-${shout}`}>
            {group.ordered && <path className={styles.line} d={trace(group.marks)} pathLength="1" />}
            {group.marks.map((mark, i) => (
              <g key={i} className={styles.mark} data-first={group.labels[i] === '1'} style={{ '--i': i }}>
                <circle cx={mark.x} cy={mark.y} r={group.radius} />
                <text x={mark.x} y={mark.y} dy="0.36em" fontSize={group.radius * 1.15}>
                  {group.labels[i]}
                </text>
              </g>
            ))}
          </g>
        ))}
      </svg>
    </div>
  )
}

/*
 * O traço corre pela margem, com uma leve barriga. Quando a próxima marca está
 * em outra coluna, ele desce primeiro e só depois vira, para não riscar o texto.
 */
function trace(marks) {
  return marks
    .map((m, i) => {
      if (!i) return `M${m.x} ${m.y}`
      const before = marks[i - 1]
      const bend = Math.min(22, Math.abs(m.y - before.y) * 0.12)
      const aside = Math.abs(m.x - before.x) > 40
      const turn = aside ? [Math.min(m.x, before.x), Math.max(m.y, before.y)] : [(m.x + before.x) / 2 - bend, (m.y + before.y) / 2]
      return `Q${turn.join(' ')} ${m.x} ${m.y}`
    })
    .join(' ')
}
