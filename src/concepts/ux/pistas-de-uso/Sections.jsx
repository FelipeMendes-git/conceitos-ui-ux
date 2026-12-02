import { useState } from 'react'
import { Link } from '../../../app/router.jsx'
import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import { CLUES, COSTS, FIT, NOT_THIS, RELATED, SAYS, WORLD } from './data.js'
import styles from './sections.module.css'

function Block({ id, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <h2 id={`${id}-titulo`} className={styles.title}>
        {title}
      </h2>
      {lede && <p className={styles.lede}>{lede}</p>}
      {children}
    </section>
  )
}

/* A peça de cada pista. Nenhuma é de mentira: todas mexem nesta página. */
function Piece({ id, lab }) {
  const [name, setName] = useState('')

  switch (id) {
    case 'volume':
      return (
        <button type="button" className={styles.button} onClick={lab.nextColor}>
          Trocar a cor da página
        </button>
      )
    case 'link':
      return (
        <p>
          Depois daqui, vale ver os{' '}
          <Link to="/padroes/estados-de-um-botao" className={styles.link}>
            estados de um botão
          </Link>
          , que continuam este assunto.
        </p>
      )
    case 'caixa':
      return (
        <div className={styles.fieldWrap}>
          <label htmlFor="pu-nome">Seu primeiro nome</label>
          <input
            id="pu-nome"
            type="text"
            className={styles.field}
            value={name}
            maxLength={16}
            autoComplete="off"
            onChange={(e) => setName(e.target.value)}
          />
          <p aria-live="polite">{name.trim() && `Oi, ${name.trim()}. A caixa avisou, você escreveu.`}</p>
        </div>
      )
    case 'puxador':
      return (
        <label className={styles.slideWrap}>
          Tamanho dos textos desta página
          <input
            type="range"
            min="95"
            max="150"
            value={lab.size}
            className={styles.slide}
            onChange={(e) => lab.setSize(Number(e.target.value))}
          />
        </label>
      )
    case 'espiar':
      return (
        <div className={styles.peek} aria-hidden="true">
          {CLUES.slice(0, 4).map((c) => (
            <span key={c.id}>{c.name}</span>
          ))}
        </div>
      )
    case 'reacao':
      return <Counter />
    default:
      return null
  }
}

function Counter() {
  const [count, setCount] = useState(0)
  return (
    <div className={styles.counter}>
      <button type="button" className={styles.button} onClick={() => setCount(count + 1)}>
        Aperte e sinta
      </button>
      <p aria-live="polite">
        {count === 0 ? 'Nenhum aperto ainda' : `${count} ${count === 1 ? 'aperto' : 'apertos'}`}
      </p>
    </div>
  )
}

export function Clues({ lab }) {
  return (
    <Block
      id="seis-pistas"
      title="Seis pistas"
      lede="Use cada peça e depois desligue a pista dela. A mudança vale para a página inteira."
    >
      <ul>
        {CLUES.map((clue) => {
          const on = !lab.off.includes(clue.id)
          return (
            <li key={clue.id} className={styles.row}>
              <div>
                <h3 className={styles.name}>{clue.name}</h3>
                <p className={styles.says}>“{clue.says}”</p>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={`Pista: ${clue.name}`}
                  className={styles.switch}
                  onClick={() => lab.toggle(clue.id)}
                >
                  <span className={styles.track} aria-hidden="true">
                    <span />
                  </span>
                  {on ? 'Ligada' : 'Desligada'}
                </button>
              </div>
              <div className={styles.piece}>
                <Piece id={clue.id} lab={lab} />
              </div>
              <p className={styles.text}>{on ? clue.on : clue.off}</p>
            </li>
          )
        })}
      </ul>
    </Block>
  )
}

function Terms({ items }) {
  return (
    <dl className={styles.terms}>
      {items.map((item) => (
        <div key={item.term}>
          <dt className={styles.name}>{item.term}</dt>
          <dd>{item.text}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Says() {
  return (
    <Block id="o-que-comunica" title="O que comunica">
      <Terms items={SAYS} />
    </Block>
  )
}

export function Fit() {
  return (
    <Block id="onde-funciona" title="Onde funciona" lede="Todo site precisa de pistas. O que muda é a força delas.">
      <VerdictTable verdicts={FIT} />
    </Block>
  )
}

export function Cost() {
  return (
    <Block id="quanto-custa" title="Quanto custa">
      <ul className={styles.costs}>
        {COSTS.map((c) => (
          <li key={c.term}>
            <h3 className={styles.name}>{c.term}</h3>
            <p>
              <strong className={styles.figure}>{c.figure}</strong> {c.text}
            </p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* A lista que desliza: com a pista ligada, a ponta do próximo cartão aparece. */
export function World() {
  return (
    <Block id="no-mundo-real" title="No mundo real" lede="Deslize para o lado.">
      <ul className={styles.strip} tabIndex={0} aria-label="Casos reais, lista que desliza para o lado">
        {WORLD.map((w) => (
          <li key={w.name}>
            <h3 className={styles.name}>{w.name}</h3>
            <p>
              <strong className={styles.figure}>{w.year}</strong> {w.text}
            </p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

export function Closing() {
  return (
    <Block id="o-que-nao-e" title="O que não é">
      <Terms items={NOT_THIS} />
      <h3 className={`${styles.name} ${styles.further}`}>Para ir além</h3>
      <RelatedLinks items={RELATED} className={styles.related} />
    </Block>
  )
}
