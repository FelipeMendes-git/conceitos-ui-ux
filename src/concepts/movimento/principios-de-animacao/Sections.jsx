import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { SITE_TYPES, VERDICTS } from '../../../shared/siteTypes.js'
import { COSTS, FIT, ORIGIN, RELATED } from './data.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

/*
 * Os blocos curtos do fim: o que comunica, onde aplicar, quanto custa, de
 * onde veio e para ir além. Cada lista entra em sequência, item a item.
 */

export function Says({ index }) {
  return (
    <Block
      id="o-que-comunica"
      index={index}
      title="O que comunica"
      lede="Uma interface que se move com propósito parece atenta: responde, explica e não deixa ninguém perdido."
    >
      <dl className={styles.says}>
        <div style={{ '--i': 0 }}>
          <dt>Passa</dt>
          <dd>Cuidado, qualidade e confiança, de um banco a um jogo.</dd>
        </div>
        <div style={{ '--i': 1 }}>
          <dt>O jeito é a voz</dt>
          <dd>Seco e rápido soa sério; macio soa amigável. Os quatro trabalhos são os mesmos.</dd>
        </div>
        <div style={{ '--i': 2 }}>
          <dt>O excesso</dt>
          <dd>Passa pressa de impressionar, e a pessoa sente que espera pela página.</dd>
        </div>
      </dl>
    </Block>
  )
}

export function Fit({ index }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      title="Onde aplicar"
      lede="Em todo lugar onde a pessoa age. A dose cai onde ela só lê."
    >
      <ul className={styles.fit}>
        {SITE_TYPES.map((type, i) => {
          const v = FIT[type.id]
          return (
            <li key={type.id} style={{ '--i': i }} data-verdict={v.verdict}>
              <h3 className={styles.fitType}>{type.label}</h3>
              <p className={styles.fitVerdict}>{VERDICTS[v.verdict]}</p>
              <p className={styles.fitWhy}>{v.why}</p>
            </li>
          )
        })}
      </ul>
    </Block>
  )
}

export function Cost({ index, weight }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede="Pouco, se for regra desde o começo. O caro é o movimento sem dono."
    >
      <dl className={styles.costs}>
        {COSTS.map((c, i) => (
          <div key={c.term} style={{ '--i': i }}>
            <dt>{c.term}</dt>
            <dd>
              <strong className={styles.figure}>{c.figureKey === 'weight' ? weight : c.figure}</strong> {c.text}
            </dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}

export function Origin({ index }) {
  return (
    <Block id="de-onde-veio" index={index} title="De onde veio e quem usa">
      <ol className={styles.origin}>
        {ORIGIN.map((o, i) => (
          <li key={i} style={{ '--i': i }}>
            <span className={styles.when}>{o.when}</span>
            <p>{o.text}</p>
          </li>
        ))}
      </ol>
    </Block>
  )
}

export function Related({ index }) {
  return (
    <Block
      id="para-ir-alem"
      index={index}
      title="Para ir além"
      lede="Esta tela fala do porquê de cada movimento. O como fica nas vizinhas."
    >
      <RelatedLinks items={RELATED} className={styles.related} />
    </Block>
  )
}
