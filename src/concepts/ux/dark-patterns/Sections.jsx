import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { SITE_TYPES } from '../../../shared/siteTypes.js'
import { COSTS, NOT_THIS, PLACES, RELATED, SAYS, WORLD } from './data.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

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

/* Não há veredito "funciona bem" aqui: a tabela mostra o truque comum e a
   troca honesta em cada tipo de site. */
export function Places() {
  return (
    <Block
      id="onde-aparece"
      title="Onde aparece"
      lede="Não existe tipo de site em que valha a pena. Existe o truque comum de cada um e a troca."
    >
      <ul>
        {SITE_TYPES.map((type) => (
          <li key={type.id} className={styles.place}>
            <h3 className={styles.name}>{type.label}</h3>
            <p>
              <span className="sr-only">Truque: </span>
              <s>{PLACES[type.id].bad}</s>
            </p>
            <p>
              <span className="sr-only">Troca honesta: </span>
              <strong>{PLACES[type.id].good}</strong>
            </p>
          </li>
        ))}
      </ul>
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

export function Cost() {
  return (
    <Block id="quanto-custa" title="Quanto custa">
      <Figures items={COSTS} />
    </Block>
  )
}

export function World() {
  return (
    <Block id="no-mundo-real" title="No mundo real">
      <Figures items={WORLD} />
    </Block>
  )
}

export function Closing() {
  return (
    <Block id="o-que-nao-e" title="O que não é">
      <Terms items={NOT_THIS} />
      <h3 className={`${styles.name} ${styles.further}`}>Para ir além</h3>
      <RelatedLinks items={RELATED} />
    </Block>
  )
}
