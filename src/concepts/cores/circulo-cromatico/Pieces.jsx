import { MODELS, sliceColor } from './color.js'
import { PIECES } from './data.js'
import Block from './parts/Block.jsx'
import Wheel from './parts/Wheel.jsx'
import styles from './pieces.module.css'

// Do quase preto ao quase branco, na mesma fatia: as sombras, a cor pura e
// os tons claros.
const LIGHT_STEPS = [
  { l: 14, name: 'sombra' },
  { l: 26, name: '' },
  { l: 38, name: '' },
  { l: 50, name: 'pura' },
  { l: 64, name: '' },
  { l: 78, name: '' },
  { l: 91, name: 'tom claro' },
]

/* A amostra de cada peça: o próprio círculo, com a peça acesa. */
function Sample({ piece, lab }) {
  if (piece.highlight === 'luz') {
    return (
      <div className={styles.lightStrip} aria-hidden="true">
        {LIGHT_STEPS.map((s) => (
          <span key={s.l} style={{ background: sliceColor(lab.model, lab.base, 100, s.l) }} data-pure={s.l === 50}>
            {s.name && <em style={{ color: s.l < 50 ? '#fff' : 'var(--cc-ink)' }}>{s.name}</em>}
          </span>
        ))}
      </div>
    )
  }
  return (
    <div className={styles.wheel}>
      <Wheel model={lab.model} base={lab.base} highlight={piece.highlight} />
    </div>
  )
}

/*
 * "As seis peças": a anatomia do círculo. Cada cartão mostra uma peça no
 * próprio círculo, a partir da cor e do círculo (pintor ou tela) escolhidos
 * na abertura ou no laboratório.
 */
export default function Pieces({ lab, index }) {
  const model = MODELS[lab.model]
  return (
    <Block
      id="as-pecas"
      index={index}
      lab={lab}
      title="As seis peças"
      lede="Todo círculo cromático, de escola ou de programa de computador, é feito destas seis peças. Os círculos abaixo partem da sua cor."
    >
      <p className={styles.state}>
        Em vista: <strong>{model.name.toLowerCase()}</strong>, a partir do <strong>{lab.names[lab.base]}</strong>.
        Primárias: {model.primaries}.
      </p>
      <ul className={styles.cards}>
        {PIECES.map((piece, i) => (
          <li key={piece.id} className={styles.card}>
            <Sample piece={piece} lab={lab} />
            <div className={styles.body}>
              <h3 className={styles.name}>
                <span className={styles.count} aria-hidden="true">
                  {i + 1}
                </span>
                {piece.name}
              </h3>
              <p>{piece.does}</p>
              <p className={styles.see}>{piece.see}</p>
            </div>
          </li>
        ))}
      </ul>
    </Block>
  )
}
