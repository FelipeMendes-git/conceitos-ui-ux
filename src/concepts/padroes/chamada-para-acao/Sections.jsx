import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import Cta, { AltLink } from './Cta.jsx'
import {
  COSTS,
  DECISIONS,
  FIT,
  IN_SYSTEMS,
  MEASURED,
  NOT_THIS,
  ORIGIN,
  RELATED,
  SAYS,
} from './data.js'
import styles from './sections.module.css'

/* Uma seção: número, título e uma frase curta. */
function Block({ id, index, title, lede, children, innerRef }) {
  return (
    <section id={id} ref={innerRef} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <header className={styles.head}>
        <span className={styles.number} aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        <h2 id={`${id}-titulo`} className={styles.title}>
          {title}
        </h2>
        {lede && <p className={styles.lede}>{lede}</p>}
      </header>
      {children}
    </section>
  )
}

/* "As quatro decisões": a anatomia e o laboratório num bloco só. Cada
   escolha muda todas as chamadas da página ao mesmo tempo. */
export function Decisions({ index, lab, labRef }) {
  return (
    <Block
      id="as-decisoes"
      index={index}
      innerRef={labRef}
      title="As quatro decisões"
      lede="Toda chamada para ação é feita de quatro escolhas. Mexa em cada uma: as chamadas da página inteira mudam juntas, da abertura ao fim."
    >
      <div className={styles.decisions}>
        {DECISIONS.map((d, i) => (
          <article key={d.id} className={styles.decision}>
            <h3 className={styles.decisionTitle}>
              <span aria-hidden="true">{String.fromCharCode(65 + i)}</span>
              {d.title}
            </h3>
            <div className={styles.options} role="group" aria-label={d.title}>
              {d.options.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  className={styles.option}
                  aria-pressed={lab[d.id] === o.id}
                  onClick={() => lab.set(d.id, o.id)}
                >
                  {o.label}
                </button>
              ))}
            </div>
            <p className={styles.text}>{d.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "Num site de verdade": quatro primeiras telas medidas e a chamada dentro
   de um sistema. */
export function Site({ index }) {
  return (
    <Block
      id="num-site"
      index={index}
      title="Num site de verdade"
      lede="Medimos a primeira tela de quatro sites em 1º de dezembro de 2026. Três seguem a regra: um pedido forte, uma alternativa fraca ao lado."
    >
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Site</th>
              <th scope="col">Chamada principal</th>
              <th scope="col">Alternativa</th>
            </tr>
          </thead>
          <tbody>
            {MEASURED.map((m) => (
              <tr key={m.site}>
                <th scope="row">{m.site}</th>
                <td>
                  <span className={styles.quote}>
                    <i style={{ background: m.swatch }} aria-hidden="true" />“{m.main}”
                  </span>
                  <span className={styles.how}>{m.mainHow}</span>
                </td>
                <td>
                  <span className={styles.quoteAlt}>{m.alt === 'nenhuma' ? 'Nenhuma' : `“${m.alt}”`}</span>
                  <span className={styles.how}>{m.altHow}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className={styles.sub}>Dentro de um sistema</h3>
      <dl className={styles.rules}>
        {IN_SYSTEMS.map((r) => (
          <div key={r.term}>
            <dt>{r.term}</dt>
            <dd>{r.text}</dd>
          </div>
        ))}
      </dl>
      <p className={styles.origin}>{ORIGIN}</p>
    </Block>
  )
}

/* "O que comunica e onde aplicar". */
export function Fit({ index }) {
  return (
    <Block id="onde-aplicar" index={index} title="O que comunica e onde aplicar">
      <dl className={styles.says}>
        {SAYS.map((s) => (
          <div key={s.term}>
            <dt>{s.term}</dt>
            <dd>{s.text}</dd>
          </div>
        ))}
      </dl>
      <VerdictTable verdicts={FIT} className={styles.verdicts} />
    </Block>
  )
}

/* "Quanto custa": quatro números. */
export function Cost({ index, weight }) {
  return (
    <Block id="quanto-custa" index={index} title="Quanto custa">
      <dl className={styles.costs}>
        {COSTS.map((c) => (
          <div key={c.term} className={styles.cost}>
            <dt>{c.term}</dt>
            <dd>
              <strong>{c.figureKey === 'weight' ? weight : c.figure}</strong>
              {c.text}
            </dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}

/* O fim: o que não é, para ir além e a chamada final, repetida. */
export function Closing({ index, lab, next }) {
  return (
    <>
      <Block id="o-que-nao-e" index={index} title="O que não é">
        <dl className={styles.notThis}>
          {NOT_THIS.map((n) => (
            <div key={n.term}>
              <dt>{n.term}</dt>
              <dd>{n.text}</dd>
            </div>
          ))}
        </dl>
        <h3 className={styles.sub}>Para ir além</h3>
        <RelatedLinks items={RELATED} className={styles.related} />
      </Block>

      <section className={styles.final} aria-labelledby="chamada-final">
        <p id="chamada-final" className={styles.finalTitle}>
          Leu até aqui? Este é o momento do pedido.
        </p>
        <p className={styles.finalText}>
          A chamada do fim repete a da abertura, palavra por palavra. Quem chegou até aqui está
          pronto para decidir. Próxima tela: <strong>{next.title}</strong>.
        </p>
        <div className={styles.finalActions}>
          <Cta lab={lab} next={next} size="l" />
          <AltLink />
        </div>
      </section>
    </>
  )
}
