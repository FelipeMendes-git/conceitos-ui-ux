import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import { COSTS, FIT, NOT_THIS, RELATED, RULES, SAYS, WORLD } from './data.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

export function Rules({ lab }) {
  return (
    <Block id="quatro-regras" head="rules" lab={lab}>
      <ol className={styles.rules}>
        {RULES.map((r) => (
          <li key={r.term}>
            <h3 className={styles.name}>{r.term}</h3>
            <p className={styles.from}>
              <span className="sr-only">Em vez de: </span>
              <s>{r.from}</s>
            </p>
            <p className={styles.to}>
              <span className="sr-only">Escreva: </span>
              {r.to}
            </p>
            <p>{r.text}</p>
          </li>
        ))}
      </ol>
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

export function Says({ lab }) {
  return (
    <Block id="o-que-comunica" head="says" lab={lab}>
      <Terms items={SAYS} />
    </Block>
  )
}

export function Fit({ lab }) {
  return (
    <Block id="onde-funciona" head="fit" lab={lab}>
      <VerdictTable verdicts={FIT} />
    </Block>
  )
}

function Figures({ items }) {
  return (
    <ul className={styles.figures}>
      {items.map((item) => (
        <li key={item.figure}>
          <h3 className={styles.name}>{item.term ?? item.name}</h3>
          <p>
            <strong className={styles.figure}>{item.figure}</strong> {item.text}
          </p>
        </li>
      ))}
    </ul>
  )
}

export function Cost({ lab }) {
  return (
    <Block id="quanto-custa" head="cost" lab={lab}>
      <Figures items={COSTS} />
    </Block>
  )
}

export function World({ lab }) {
  return (
    <Block id="no-mundo-real" head="world" lab={lab}>
      <Figures items={WORLD} />
    </Block>
  )
}

export function Closing({ lab }) {
  return (
    <Block id="o-que-nao-e" head="end" lab={lab}>
      <div className={styles.after}>
        <Terms items={NOT_THIS} />
      </div>
      <h3 className={`${styles.name} ${styles.further}`}>Para ir além</h3>
      <RelatedLinks items={RELATED} />
    </Block>
  )
}
