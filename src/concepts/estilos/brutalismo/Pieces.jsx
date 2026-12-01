import { LINE, SHADOW } from './brutalismo.js'
import { MODES, PIECES } from './data.js'
import Block from './parts/Block.jsx'
import ui from './parts/ui.module.css'
import styles from './pieces.module.css'

/* A amostra de cada peça, feita da própria peça. Lê as variáveis da página:
   quando a peça desliga, a amostra muda junto. */
function Sample({ id }) {
  switch (id) {
    case 'contorno':
      return <span className={`${styles.sample} ${styles.outline}`} />
    case 'sombra':
      return <span className={`${styles.sample} ${styles.shadow}`} />
    case 'cor':
      return (
        <span className={`${styles.sample} ${styles.colors}`}>
          {['c1', 'c2', 'c3'].map((c) => (
            <span key={c} style={{ background: `var(--br-${c})` }} />
          ))}
        </span>
      )
    case 'letra':
    case 'escala':
      return (
        <span className={`${styles.sample} ${styles.letter}`} aria-hidden="true">
          Aa<small>aa</small>
        </span>
      )
    case 'cantos':
    case 'cru':
      return (
        <span className={`${styles.sample} ${styles.corners}`}>
          <span />
          <span />
        </span>
      )
    case 'afunda':
      return (
        <span className={`${styles.sample} ${styles.press}`}>
          <button type="button" className={ui.button} tabIndex={-1} aria-hidden="true">
            Aperte
          </button>
        </span>
      )
    case 'navegador':
      return (
        <span className={`${styles.sample} ${styles.link}`} aria-hidden="true">
          <u>um link</u>
        </span>
      )
    case 'maquina':
      return (
        <span className={`${styles.sample} ${styles.mono}`} aria-hidden="true">
          R$ 120,00
        </span>
      )
    case 'grade':
      return (
        <span className={`${styles.sample} ${styles.grid}`}>
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} />
          ))}
        </span>
      )
    case 'contraste':
      return (
        <span className={`${styles.sample} ${styles.contrast}`} aria-hidden="true">
          Aa
        </span>
      )
    default:
      return null
  }
}

/*
 * "As seis peças": a anatomia e o laboratório juntos. O modo da página
 * decide quais seis peças aparecem. Cada cartão mostra a peça feita dela
 * mesma e tem um interruptor que a liga e desliga na página inteira, menu
 * incluído. No neo, dois controles mexem na espessura do contorno e na
 * distância da sombra.
 */
export default function Pieces({ lab, index }) {
  const list = PIECES[lab.mode]
  const on = list.length - lab.off.length
  const other = MODES.find((m) => m.id !== lab.mode)
  const current = MODES.find((m) => m.id === lab.mode)

  return (
    <Block
      id="as-pecas"
      index={index}
      title="As seis peças"
      lede={`Cada estilo é feito de seis peças. Esta página está em ${current.name.toLowerCase()}: desligue uma de cada vez e veja a página inteira perder o efeito.`}
    >
      <div className={styles.bar}>
        <p className={styles.count} aria-hidden="true">
          {current.name}: {on} de {list.length} ligadas
        </p>
        <div className={styles.barButtons}>
          <button
            type="button"
            className={ui.button}
            style={{ '--fill': 'var(--br-surface)' }}
            onClick={() => lab.setAll(true)}
            disabled={on === list.length}
          >
            Ligar todas
          </button>
          <button
            type="button"
            className={ui.button}
            style={{ '--fill': 'var(--br-surface)' }}
            onClick={() => lab.setAll(false)}
            disabled={on === 0}
          >
            Desligar todas
          </button>
          <button
            type="button"
            className={ui.button}
            style={{ '--fill': 'var(--br-c4)' }}
            onClick={() => lab.chooseMode(other.id)}
          >
            Ver as peças do {other.name.toLowerCase()}
          </button>
        </div>
      </div>

      <ul className={styles.cards}>
        {list.map((piece, i) => {
          const isOn = !lab.off.includes(piece.id)
          return (
            <li
              key={piece.id}
              className={`${ui.box} ${styles.card}`}
              data-on={isOn}
              style={{ '--fill': `var(--br-c${(i % 4) + 1})` }}
            >
              <div className={styles.sampleWrap}>
                <Sample id={piece.id} />
              </div>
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

      {lab.mode === 'neo' && (
        <div className={`${ui.box} ${styles.measures}`}>
          <p className={styles.measuresTitle}>A dose do neo</p>
          <p className={styles.measuresNote}>
            Contorno e sombra têm medida. Fino e perto, a página fica educada; grosso e longe, ela grita.
          </p>
          <div className={styles.sliders}>
            <label className={styles.slider}>
              <span className={styles.sliderLabel}>
                Espessura do contorno <output>{lab.line} px</output>
              </span>
              <input
                type="range"
                min={LINE.min}
                max={LINE.max}
                step="1"
                value={lab.line}
                onChange={(e) => lab.setLine(e.target.value)}
              />
            </label>
            <label className={styles.slider}>
              <span className={styles.sliderLabel}>
                Distância da sombra <output>{lab.shadow} px</output>
              </span>
              <input
                type="range"
                min={SHADOW.min}
                max={SHADOW.max}
                step="1"
                value={lab.shadow}
                onChange={(e) => lab.setShadow(e.target.value)}
              />
            </label>
          </div>
          <button
            type="button"
            className={ui.button}
            style={{ '--fill': 'var(--br-surface)' }}
            onClick={lab.resetMeasures}
            disabled={lab.line === LINE.start && lab.shadow === SHADOW.start}
          >
            Voltar à medida desta página
          </button>
        </div>
      )}
    </Block>
  )
}
