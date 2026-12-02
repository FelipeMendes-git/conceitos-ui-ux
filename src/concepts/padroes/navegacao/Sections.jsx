import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { COSTS, FIT, IN_SYSTEMS, MEASURED, NOT_THIS, ORIGIN, PATTERNS, RELATED, SAYS } from './data.js'
import styles from './sections.module.css'

/* Uma seção: número de placa, título e uma frase curta. */
function Block({ id, index, title, lede, children, innerRef }) {
  return (
    <section id={id} ref={innerRef} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <header className={styles.head}>
        <span className={styles.number} aria-hidden="true">
          {index}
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

/* "Troque a navegação do guia": o laboratório. Cada opção rearruma o menu
   do guia inteiro, não um desenho dentro da página. O pictograma mostra
   onde a navegação fica na janela. */
export function Patterns({ index, lab, labRef }) {
  return (
    <Block
      id="os-padroes"
      index={index}
      innerRef={labRef}
      title="Troque a navegação do guia"
      lede="Quatro padrões cobrem quase todos os sites. Escolha um: o menu do guia muda de lugar agora, nesta janela."
    >
      <div className={styles.patterns} role="group" aria-label="Padrão de navegação do guia">
        {PATTERNS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={styles.pattern}
            aria-pressed={lab.pattern === p.id}
            onClick={() => lab.set(p.id)}
          >
            <span className={styles.picto} data-picto={p.id} aria-hidden="true">
              <i />
            </span>
            <span className={styles.patternName}>{p.label}</span>
            <span className={styles.patternLimit}>{p.limit}</span>
            <span className={styles.patternText}>{p.text}</span>
          </button>
        ))}
      </div>
      <p className={styles.mobileNote}>
        No celular, a coluna lateral não cabe: o guia já usa a gaveta nessa largura. A barra no
        topo e as abas embaixo continuam valendo.
      </p>
    </Block>
  )
}

/* "Num site de verdade": o topo de quatro sites e a navegação de sistemas. */
export function Site({ index }) {
  return (
    <Block
      id="num-site"
      index={index}
      title="Num site de verdade"
      lede="Contamos os itens da barra do topo de quatro sites em 1º de dezembro de 2026, num computador. Nenhum escondia o menu atrás de um botão."
    >
      <ol className={styles.measured}>
        {MEASURED.map((m) => (
          <li key={m.site} className={styles.measure}>
            <span className={styles.count} aria-label={`${m.count} itens`}>
              {m.count}
            </span>
            <span className={styles.site}>{m.site}</span>
            <span className={styles.items}>{m.items}</span>
            <span className={styles.how}>{m.how}</span>
          </li>
        ))}
      </ol>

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

/* "O que comunica e onde aplicar": um padrão para cada tipo de site. */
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
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Tipo de site</th>
              <th scope="col">Navegação que serve</th>
              <th scope="col">Por quê</th>
            </tr>
          </thead>
          <tbody>
            {FIT.map((f) => (
              <tr key={f.type}>
                <th scope="row">{f.type}</th>
                <td className={styles.fitPattern}>{f.pattern}</td>
                <td>{f.why}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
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

/* O fim: o que não é e para ir além. Logo abaixo vêm "Anterior" e
   "Próxima", da moldura comum: a navegação em sequência, de verdade. */
export function Closing({ index }) {
  return (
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
      <p className={styles.toPager}>Logo abaixo: anterior e próxima, para quem lê o guia em ordem.</p>
    </Block>
  )
}
