import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import { COSTS, FIGURES, FIT, IN_SYSTEMS, NOT_THIS, ORIGIN, RELATED, SAYS } from './data.js'
import styles from './sections.module.css'

/*
 * As seções da tela. Cada uma tem o cabeçalho de um quadro de impresso:
 * número numa caixa, título e régua dupla. O que tem data-flow vira duas
 * colunas quando o laboratório pede "Duas" (theme.css).
 */
function Block({ id, index, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <header className={styles.head}>
        <span className={styles.number} aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        <h2 id={`${id}-titulo`} className={styles.title} data-fm-heading>
          {title}
        </h2>
      </header>
      {lede && (
        <p className={styles.lede} data-flow>
          {lede}
        </p>
      )}
      {children}
    </section>
  )
}

export function Site({ index }) {
  return (
    <Block
      id="num-site"
      index={index}
      title="Num site de verdade"
      lede="Formulário é onde o site pergunta e a pessoa decide se vale responder. A pesquisa de quem testa formulários aponta para o mesmo lado: menos, em ordem, com o erro na hora certa."
    >
      <dl className={styles.figures}>
        {FIGURES.map((f) => (
          <div key={f.figure} className={styles.figure}>
            <dt>{f.figure}</dt>
            <dd>
              {f.text}
              <span className={styles.source}>{f.source}</span>
            </dd>
          </div>
        ))}
      </dl>

      <h3 className={styles.sub}>Dentro de um sistema</h3>
      <dl className={styles.rules} data-flow>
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

export function Fit({ index }) {
  return (
    <Block id="onde-aplicar" index={index} title="O que comunica e onde aplicar">
      <dl className={styles.says} data-flow>
        {SAYS.map((s) => (
          <div key={s.term}>
            <dt>{s.term}</dt>
            <dd>{s.text}</dd>
          </div>
        ))}
      </dl>
      <div data-verdicts>
        <VerdictTable verdicts={FIT} className={styles.verdicts} />
      </div>
    </Block>
  )
}

export function Cost({ index, weight }) {
  return (
    <Block id="quanto-custa" index={index} title="Quanto custa">
      <dl className={styles.costs}>
        {COSTS.map((c) => (
          <div key={c.term} className={styles.cost}>
            <dt>{c.term}</dt>
            <dd>
              <strong>{c.figureKey === 'weight' ? weight : c.figure}</strong> {c.text}
            </dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}

export function Closing({ index }) {
  return (
    <Block id="o-que-nao-e" index={index} title="O que não é">
      <dl className={styles.rules} data-flow>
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
  )
}
