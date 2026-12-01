import { PIECES } from './data.js'
import Block from './parts/Block.jsx'
import Shape from './parts/Shape.jsx'
import styles from './pieces.module.css'

const PATTERN_SAMPLES = [
  { id: 'rabisco', name: 'Rabisco' },
  { id: 'bacteria', name: 'Bactéria' },
  { id: 'pontos', name: 'Pontos' },
  { id: 'grade', name: 'Grade' },
]

/* A amostra de cada peça, feita da própria peça. */
function Sample({ id }) {
  switch (id) {
    case 'formas':
      return (
        <div className={`${styles.sample} ${styles.shapes}`}>
          <Shape shape="circulo" color="c1" />
          <Shape shape="triangulo" color="c2" />
          <Shape shape="rabisco" color="c3" />
          <Shape shape="meialua" color="c4" />
        </div>
      )
    case 'padrao':
      return (
        <ul className={`${styles.sample} ${styles.patterns}`}>
          {PATTERN_SAMPLES.map((p) => (
            <li key={p.id}>
              <span className={styles.swatch} style={{ background: `var(--mp-pat-${p.id}), var(--mp-white)` }} />
              {p.name}
            </li>
          ))}
        </ul>
      )
    case 'cor':
      return (
        <div className={`${styles.sample} ${styles.colors}`}>
          {['c1', 'c4', 'c2', 'c3', 'c5'].map((c) => (
            <span key={c} style={{ background: `var(--mp-${c})` }} />
          ))}
        </div>
      )
    case 'contorno':
      return (
        <div className={`${styles.sample} ${styles.outline}`}>
          <span className={styles.outlineBox} />
          <span className={styles.outlineDot} />
        </div>
      )
    case 'prumo':
      return (
        <div className={`${styles.sample} ${styles.stack}`}>
          <span />
          <span />
          <span />
        </div>
      )
    case 'letra':
      return (
        <div className={`${styles.sample} ${styles.letter}`}>
          <span>Aa</span>
        </div>
      )
    default:
      return null
  }
}

/*
 * "As seis peças": a anatomia e o laboratório juntos. Cada cartão mostra uma
 * peça feita dela mesma e tem um interruptor que a liga e desliga na página
 * inteira, menu incluído.
 */
export default function Pieces({ lab, index }) {
  const on = PIECES.length - lab.off.length
  return (
    <Block
      id="as-pecas"
      index={index}
      round={lab.round}
      title="As seis peças"
      lede="O estilo é um vocabulário fechado: estas seis peças, sempre as mesmas. Desligue uma de cada vez e veja a página inteira perder o efeito."
    >
      <div className={styles.bar}>
        <p className={styles.count} aria-hidden="true">
          {on} de {PIECES.length} ligadas
        </p>
        <div className={styles.barButtons}>
          <button
            type="button"
            className={styles.barButton}
            onClick={() => lab.setAll(true)}
            disabled={on === PIECES.length}
          >
            Ligar todas
          </button>
          <button type="button" className={styles.barButton} onClick={() => lab.setAll(false)} disabled={on === 0}>
            Desligar todas
          </button>
        </div>
      </div>

      <ul className={styles.cards}>
        {PIECES.map((piece, i) => {
          const isOn = !lab.off.includes(piece.id)
          return (
            <li
              key={piece.id}
              className={styles.card}
              data-on={isOn}
              style={{ '--turn': `${[-1, 1.2, -0.6, 0.8, -1.2, 0.6][i]}deg` }}
            >
              <Sample id={piece.id} />
              <div className={styles.body}>
                <h3 className={styles.name}>{piece.name}</h3>
                <p className={styles.does}>{isOn ? piece.does : piece.off}</p>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isOn}
                  className={styles.switch}
                  onClick={() => lab.togglePiece(piece.id)}
                >
                  <span className={styles.track} aria-hidden="true">
                    <span className={styles.knob} />
                  </span>
                  <span>
                    <span className="sr-only">{piece.name}: </span>
                    {isOn ? 'Ligada na página' : 'Desligada na página'}
                  </span>
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </Block>
  )
}
