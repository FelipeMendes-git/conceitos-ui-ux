import { useState } from 'react'
import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import { COSTS, FIT, NOT_THIS, ORIGIN, RELATED, SAYS, WAYS, WORLD } from './data.js'
import Block from './parts/Block.jsx'
import Picture from './parts/Picture.jsx'
import styles from './sections.module.css'

const FIRST_WORD = 'Saudade'

/* Cada palavra fica fixa no seu jeito, com as cores dele. Embaixo, a palavra
   do leitor, no jeito da página. */
export function Ways({ lab }) {
  const [word, setWord] = useState(FIRST_WORD)

  return (
    <Block
      id="quatro-jeitos"
      title="Quatro jeitos"
      lede="Tipografia como imagem é quando a forma da letra faz o trabalho que seria de uma foto. Há quatro jeitos que aparecem muito em sites."
    >
      <ul className={styles.ways}>
        {WAYS.map((w) => (
          <li key={w.id} className={styles.way} data-skin={w.id}>
            <div className={styles.stage}>
              <Picture text={w.word} way={w.id} max={210} />
            </div>
            <h3 className={styles.name}>{w.name}</h3>
            <p>{w.does}</p>
            <p>
              <strong>Pede</strong> {w.asks}
            </p>
          </li>
        ))}
      </ul>

      <div className={styles.yours}>
        <label htmlFor="ti-palavra" className={styles.name}>
          Teste com a sua palavra
        </label>
        <input
          id="ti-palavra"
          type="text"
          className={styles.input}
          value={word}
          maxLength={14}
          autoComplete="off"
          spellCheck="false"
          onChange={(e) => setWord(e.target.value)}
        />
        <p>
          Ela aparece no jeito da página agora: {lab.current.name.toLowerCase()}. Quanto mais curta, mais forte.
        </p>
      </div>
      <div className={styles.result}>
        <Picture text={word.trim() || FIRST_WORD} max={330} />
      </div>
    </Block>
  )
}

function Terms({ items, className = '' }) {
  return (
    <dl className={`${styles.terms} ${className}`}>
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
    <Block id="onde-funciona" title="Onde funciona">
      <VerdictTable verdicts={FIT} className={styles.verdicts} />
    </Block>
  )
}

/* Os números também são imagem, no jeito da página. */
function Figures({ items }) {
  return (
    <ul className={styles.figures}>
      {items.map((item) => (
        <li key={item.figure}>
          <h3 className={styles.name}>{item.term ?? item.name}</h3>
          <p>
            <span className="sr-only">{item.figure} </span>
            <Picture text={item.figure} max={84} />
            {item.text}
          </p>
        </li>
      ))}
    </ul>
  )
}

export function Cost() {
  return (
    <Block id="quanto-custa" title="Quanto custa">
      <Figures items={COSTS} />
    </Block>
  )
}

export function World() {
  return (
    <Block id="no-mundo-real" title="No mundo real" lede={ORIGIN}>
      <Figures items={WORLD} />
    </Block>
  )
}

export function Closing() {
  return (
    <Block id="o-que-nao-e" title="O que não é">
      <Terms items={NOT_THIS} className={styles.three} />
      <h3 className={`${styles.name} ${styles.further}`}>Para ir além</h3>
      <RelatedLinks items={RELATED} />
    </Block>
  )
}
