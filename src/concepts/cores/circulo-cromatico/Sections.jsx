import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import { COSTS, FIT, HISTORY, NOT_THIS, RELATED, SITE_PIECES } from './data.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

/* ---------- Num site de verdade ---------- */
export function Site({ index, lab }) {
  return (
    <Block
      id="num-site"
      index={index}
      lab={lab}
      title="Num site de verdade"
      lede="O círculo decide de que fatia sai cada cor da interface. Esta página segue as mesmas regras."
    >
      <ul className={styles.rows}>
        {SITE_PIECES.map((p) => (
          <li key={p.id} className={styles.row}>
            <h3 className={styles.rowName}>{p.name}</h3>
            <p className={styles.tag}>{p.wheel}</p>
            <p className={styles.rowText}>{p.how}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* ---------- Onde aplicar ---------- */
export function Fit({ index, lab }) {
  return (
    <Block id="onde-aplicar" index={index} lab={lab} title="Onde aplicar">
      <VerdictTable verdicts={FIT} className={styles.verdicts} />
    </Block>
  )
}

/* ---------- Quanto custa ---------- */
export function Cost({ index, lab, weight }) {
  return (
    <Block id="quanto-custa" index={index} lab={lab} title="Quanto custa">
      <dl className={styles.costs}>
        {COSTS.map((c) => (
          <div key={c.term} className={styles.cost}>
            <dt>{c.term}</dt>
            <dd>
              <strong className={styles.figure}>{c.figureKey === 'weight' ? weight : c.figure}</strong> {c.text}
            </dd>
          </div>
        ))}
      </dl>
      {/* As duas cores ficam na borda do círculo, com a mesma luminosidade no
          seletor de cor. O texto da esquerda está lá, mas quase não se lê. */}
      <div className={styles.contrast}>
        <p style={{ background: 'hsl(60 100% 50%)' }}>
          <span>Branco sobre amarelo puro</span>
          <strong>1,07 : 1</strong>
        </p>
        <p style={{ background: 'hsl(240 100% 50%)' }}>
          <span>Branco sobre azul puro</span>
          <strong>8,6 : 1</strong>
        </p>
      </div>
    </Block>
  )
}

/* ---------- De onde vem ---------- */
export function History({ index, lab }) {
  return (
    <Block id="de-onde-vem" index={index} lab={lab} title="De onde vem">
      <dl className={styles.history}>
        {HISTORY.map((h) => (
          <div key={h.term}>
            <dt>{h.term}</dt>
            <dd>{h.text}</dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}

/* ---------- O que não é, e para ir além ---------- */
export function Closing({ index, lab }) {
  return (
    <Block id="o-que-nao-e" index={index} lab={lab} title="O que não é">
      <ul className={styles.notList}>
        {NOT_THIS.map((n) => (
          <li key={n.term}>
            <span className={styles.notMark} aria-hidden="true" />
            <p>
              <strong>{n.term}</strong> {n.text}
            </p>
          </li>
        ))}
      </ul>

      <h3 className={styles.subhead}>Para ir além</h3>
      <div className={styles.related}>
        <RelatedLinks items={RELATED} />
      </div>
      <p className={styles.again}>
        <a href="#abertura">Voltar ao laboratório</a> e pintar a página de novo.
      </p>
    </Block>
  )
}
