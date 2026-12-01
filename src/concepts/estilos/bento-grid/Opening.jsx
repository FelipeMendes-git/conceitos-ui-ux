import { PIECES, SECTIONS } from './data.js'
import Tile, { Bento, tile } from './parts/Tile.jsx'
import styles from './opening.module.css'

/*
 * A abertura, já em bento: o título na caixa-âncora, o sumário numa caixa
 * alta, a chave que liga e desliga o estilo na página inteira e três caixas
 * de número que acompanham o laboratório, como as de um painel.
 */
export default function Opening({ lab }) {
  const on = PIECES.length - lab.off.length
  const view = on === PIECES.length ? 'bento' : on === 0 ? 'comum' : null

  return (
    <div className={styles.opening}>
      <Bento>
        <Tile size="hero" anchor className={styles.hero}>
          <p className={tile.label}>Spec 110 · Estilos visuais</p>
          <p className={styles.title} aria-hidden="true">
            Bento grid
          </p>
          <p className={`${styles.lede} ${tile.push}`}>
            A página dividida em caixas de tamanhos diferentes, presas à mesma grade, com o mesmo vão e os mesmos
            cantos. Cada caixa guarda uma ideia, e a maior diz por onde começar.
          </p>
        </Tile>

        <Tile as="nav" size="tall" aria-label="Nesta página" className={styles.toc}>
          <p className={tile.label}>Nesta página</p>
          <ol>
            {SECTIONS.map((s, i) => (
              <li key={s.id}>
                <span className={styles.tocNumber} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </Tile>

        <Tile size="half" tone="soft">
          <fieldset className={styles.views}>
            <legend className={tile.label}>Veja esta página</legend>
            <div className={styles.viewOptions}>
              {[
                { id: 'bento', name: 'Em bento', caption: 'As seis peças ligadas' },
                { id: 'comum', name: 'Sem bento', caption: 'As seis desligadas' },
              ].map((v) => (
                <label key={v.id} className={styles.view}>
                  <input
                    type="radio"
                    name="bt-view"
                    value={v.id}
                    checked={view === v.id}
                    onChange={() => lab.setAll(v.id === 'bento')}
                    className={styles.radio}
                  />
                  <span className={styles.viewName}>{v.name}</span>
                  <span className={styles.viewCaption}>{v.caption}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </Tile>

        <Tile size="half">
          <p className={tile.label}>Esta página é a marmita</p>
          <p className={tile.text}>
            Cada bloco daqui é uma grade de caixas, e o menu é mais uma delas. Em{' '}
            <a href="#as-pecas" className={styles.inline}>
              As seis peças
            </a>{' '}
            você desliga cada peça, mexe no vão e nos cantos, e estreita a página até a largura de um celular.
          </p>
        </Tile>

        <Tile size="sq" tone="accent" className={styles.stat}>
          <p className={tile.label}>Vão entre as caixas</p>
          <p className={styles.figure}>
            {lab.off.includes('vao') ? 0 : lab.gap}
            <small> px</small>
          </p>
        </Tile>
        <Tile size="sq" className={styles.stat}>
          <p className={tile.label}>Cantos</p>
          <p className={styles.figure}>
            {lab.off.includes('cantos') ? 0 : lab.radius}
            <small> px</small>
          </p>
        </Tile>
        <Tile size="sq" className={styles.stat}>
          <p className={tile.label}>Peças ligadas</p>
          <p className={styles.figure}>
            {on}
            <small> de {PIECES.length}</small>
          </p>
        </Tile>
      </Bento>
    </div>
  )
}
