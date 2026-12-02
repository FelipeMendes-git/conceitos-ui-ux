import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { COSTS, FIT, fontById, NOT_THIS, ORIGIN, RELATED, RELATION_ORDER, RELATIONS, ROLES, SITES, TONES } from './data.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

/* "Seis relações": cada cartão está escrito no próprio par, e um botão veste
   a página inteira com ele. */
export function Relations({ index, lab }) {
  return (
    <Block
      id="relacoes"
      index={index}
      pair={lab}
      title="Seis relações"
      lede="O que decide se duas letras combinam não é cada uma, é a relação entre elas. Quatro funcionam; duas, não. Cada cartão está escrito no par que descreve."
    >
      <div className={styles.grid3}>
        {RELATION_ORDER.map((id) => {
          const r = RELATIONS[id]
          const [t, b] = r.pair.map((f) => fontById[f])
          const current = lab.relation.id === id
          return (
            <article key={id} className={styles.card} data-tone={r.tone} data-current={current}>
              <p className={styles.tone}>
                <span className={styles.mark} aria-hidden="true">
                  {TONES[r.tone].mark}
                </span>
                {TONES[r.tone].label}
              </p>
              <h3 className={styles.relName} style={{ fontFamily: t.stack }}>
                {r.name}
              </h3>
              <p className={styles.relText} style={{ fontFamily: b.stack }}>
                {r.text}
              </p>
              <p className={styles.relPair}>
                {t.name} + {b.name}
              </p>
              <button
                type="button"
                className={styles.wear}
                aria-pressed={current && lab.title.id === t.id && lab.body.id === b.id}
                onClick={() => lab.setPair({ title: t.id, body: b.id })}
              >
                {current && lab.title.id === t.id && lab.body.id === b.id ? 'A página está assim' : 'Vestir a página'}
              </button>
            </article>
          )
        })}
      </div>
    </Block>
  )
}

/* "Quem faz o quê": cada parte da interface escrita na letra que cuida dela
   nesta página, agora. */
export function Roles({ index, lab }) {
  return (
    <Block
      id="quem-faz-o-que"
      index={index}
      pair={lab}
      title="Quem faz o quê"
      lede="Combinar é dividir o trabalho. A regra vale para o site todo, não só para a primeira tela."
    >
      <ul className={styles.roles}>
        {ROLES.map((r) => {
          const font = r.who === 'title' ? lab.title : lab.body
          return (
            <li key={r.part} className={styles.role} data-who={r.who}>
              <p className={styles.rolePart}>{r.part}</p>
              <p className={styles.roleFont}>
                <span>{r.who === 'title' ? 'Letra do título' : 'Letra do texto'}</span>
                {font.name}
              </p>
              <p className={styles.roleWhy}>{r.why}</p>
            </li>
          )
        })}
      </ul>
      <p className={styles.note}>
        Uma terceira letra só entra com trabalho próprio: números de tabela, código, gráficos. Mais que três e o site
        perde a voz.
      </p>
    </Block>
  )
}

/* "Seis sites medidos": a letra do título e a do texto, como medimos. */
export function Sites({ index, lab }) {
  return (
    <Block
      id="sites-medidos"
      index={index}
      pair={lab}
      title="Seis sites medidos"
      lede="Medimos a página inicial de cada um em dezembro de 2026. Nenhum usa duas letras parecidas, nem duas que gritam."
    >
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Site</th>
              <th scope="col">Títulos</th>
              <th scope="col">Texto</th>
              <th scope="col">Relação</th>
            </tr>
          </thead>
          <tbody>
            {SITES.map((s) => (
              <tr key={s.name}>
                <th scope="row">{s.name}</th>
                <td>{s.title}</td>
                <td>{s.body}</td>
                <td>
                  <span className={styles.relTag}>{RELATIONS[s.relation].name}</span>
                  <span className={styles.siteNote}>{s.note}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Block>
  )
}

/* "Onde aplicar": a relação que mais serve a cada tipo de site. */
export function Fit({ index, lab }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      pair={lab}
      title="Onde aplicar"
      lede="Quanto mais o site é lido, comparado ou preenchido, mais discreto o par. Quanto mais é visto, mais o título pode ousar."
    >
      <dl className={styles.fit}>
        {FIT.map((f) => (
          <div key={f.label} className={styles.fitRow}>
            <dt className={styles.fitLabel}>{f.label}</dt>
            <dd className={styles.fitRel}>{RELATIONS[f.relation].name}</dd>
            <dd className={styles.fitWhy}>{f.why}</dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}

/* "Quanto custa". */
export function Cost({ index, lab }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      pair={lab}
      title="Quanto custa"
      lede="Cada letra a mais é um arquivo a baixar, uma licença a conferir e uma regra a lembrar."
    >
      <div className={styles.grid4}>
        {COSTS.map((c) => (
          <article key={c.term} className={styles.cost}>
            <h3 className={styles.costTerm}>{c.term}</h3>
            <p className={styles.costFigure}>{c.figure}</p>
            <p className={styles.costText}>{c.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* O fim: o que não é, de onde vem e para ir além. */
export function Closing({ index, lab }) {
  return (
    <Block id="o-que-nao-e" index={index} pair={lab} title="O que não é">
      <div className={styles.grid3}>
        {NOT_THIS.map((n) => (
          <article key={n.term} className={styles.not}>
            <h3 className={styles.notTerm}>{n.term}</h3>
            <p>{n.text}</p>
          </article>
        ))}
      </div>

      <div className={styles.end}>
        <div>
          <h3 className={styles.subhead}>De onde vem</h3>
          <p className={styles.origin}>{ORIGIN}</p>
        </div>
        <div>
          <h3 className={styles.subhead}>Para ir além</h3>
          <RelatedLinks items={RELATED} className={styles.related} />
        </div>
      </div>
    </Block>
  )
}
