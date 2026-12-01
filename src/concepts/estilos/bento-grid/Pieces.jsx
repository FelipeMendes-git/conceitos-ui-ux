import { GAP, PIECES, RADIUS, WIDTHS } from './data.js'
import Block from './parts/Block.jsx'
import Tile, { tile } from './parts/Tile.jsx'
import ui from './parts/ui.module.css'
import styles from './pieces.module.css'

// A medida de cada peça na grade: a âncora é a caixa alta e escura, a
// superfície ocupa meia largura. As outras, um terço.
const SIZES = { ancora: 'tall', superficie: 'half' }

/* A amostra de cada peça: uma marmita em miniatura, que lê as mesmas
   variáveis da página. Quando a peça desliga, a amostra muda junto. */
function Sample({ id }) {
  const boxes = { ancora: 3, grade: 3, tamanhos: 4, vao: 2, cantos: 1, superficie: 3 }[id]
  return (
    <span className={`${styles.sample} ${styles[`s_${id}`]}`} aria-hidden="true">
      {Array.from({ length: boxes }, (_, i) => (
        <span key={i} />
      ))}
    </span>
  )
}

/*
 * "As seis peças": a anatomia e o laboratório juntos. Cada caixa mostra a
 * peça em miniatura e tem um interruptor que a liga e desliga na página
 * inteira, menu incluído. Depois vêm as medidas (vão e cantos) e a largura
 * da página, que mostra o bento se rearranjando em tablet e celular.
 */
export default function Pieces({ lab, index, total }) {
  const on = PIECES.length - lab.off.length
  const gapOff = lab.off.includes('vao')
  const radiusOff = lab.off.includes('cantos')

  return (
    <Block
      id="as-pecas"
      index={index}
      total={total}
      title="As seis peças"
      lede="O bento é feito de seis peças. Desligue uma de cada vez e veja a página inteira perder o efeito."
    >
      <Tile size="sq" className={styles.controls}>
        <p className={tile.label}>Nesta página</p>
        <p className={styles.count}>
          {on} <small>de {PIECES.length} ligadas</small>
        </p>
        <div className={styles.buttons}>
          <button type="button" className={`${ui.button} ${ui.quiet}`} onClick={() => lab.setAll(true)} disabled={on === PIECES.length}>
            Ligar todas
          </button>
          <button type="button" className={`${ui.button} ${ui.quiet}`} onClick={() => lab.setAll(false)} disabled={on === 0}>
            Desligar todas
          </button>
        </div>
      </Tile>

      {PIECES.map((piece) => {
        const isOn = !lab.off.includes(piece.id)
        return (
          <Tile
            key={piece.id}
            size={SIZES[piece.id] ?? 'sq'}
            anchor={piece.id === 'ancora'}
            className={styles.card}
            data-on={isOn}
          >
            <Sample id={piece.id} />
            <h3 className={tile.name}>{piece.name}</h3>
            <p className={tile.text}>{isOn ? piece.does : piece.off}</p>
            <button
              type="button"
              role="switch"
              aria-checked={isOn}
              className={`${styles.switch} ${tile.push}`}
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
          </Tile>
        )
      })}

      <Tile size="half" tone="soft" className={styles.measures}>
        <p className={tile.label}>As medidas</p>
        <p className={tile.text}>
          Vão e cantos andam juntos. Pouco vão com canto muito redondo parece bolha; muito vão com canto reto parece
          ladrilho.
        </p>
        <label className={styles.slider}>
          <span className={styles.sliderLabel}>
            Vão entre as caixas <output>{gapOff ? 'desligado' : `${lab.gap} px`}</output>
          </span>
          <input
            type="range"
            min={GAP.min}
            max={GAP.max}
            step="2"
            value={lab.gap}
            disabled={gapOff}
            onChange={(e) => lab.setGap(e.target.value)}
          />
        </label>
        <label className={styles.slider}>
          <span className={styles.sliderLabel}>
            Arredondamento dos cantos <output>{radiusOff ? 'desligado' : `${lab.radius} px`}</output>
          </span>
          <input
            type="range"
            min={RADIUS.min}
            max={RADIUS.max}
            step="2"
            value={lab.radius}
            disabled={radiusOff}
            onChange={(e) => lab.setRadius(e.target.value)}
          />
        </label>
        <button
          type="button"
          className={`${ui.button} ${styles.reset}`}
          onClick={lab.resetMeasures}
          disabled={lab.gap === GAP.start && lab.radius === RADIUS.start}
        >
          Voltar à medida desta página
        </button>
      </Tile>

      <Tile size="full" className={styles.widths}>
        <div className={styles.widthsText}>
          <p className={tile.label}>A largura</p>
          <h3 className={tile.name}>O mesmo bento em três telas</h3>
          <p className={tile.text}>
            Estreite a página e veja as caixas se rearranjarem: seis colunas viram duas, e duas viram uma fila. A ordem
            da fila é a ordem em que as caixas foram escritas. Num celular de verdade, a página já está na fila.
          </p>
        </div>
        <fieldset className={styles.widthOptions}>
          <legend className="sr-only">Largura da página</legend>
          {WIDTHS.map((w) => (
            <label key={w.id} className={styles.widthOption}>
              <input
                type="radio"
                name="bt-largura"
                value={w.id}
                checked={lab.width === w.id}
                onChange={() => lab.setWidth(w.id)}
                className={styles.radio}
              />
              <span className={`${styles.device} ${styles[`d_${w.id}`]}`} aria-hidden="true" />
              <span className={styles.widthName}>{w.name}</span>
              <span className={styles.widthCaption}>{w.caption}</span>
            </label>
          ))}
        </fieldset>
      </Tile>
    </Block>
  )
}
