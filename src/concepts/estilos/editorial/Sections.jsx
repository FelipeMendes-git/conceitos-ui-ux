import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { SITE_TYPES, VERDICTS } from '../../../shared/siteTypes.js'
import {
  COSTS,
  FIT,
  MEASURED,
  MILESTONES,
  NOT_THIS,
  ORIGIN,
  PIECES_NOTES,
  PIECES_TEXT,
  RELATED,
  SAYS,
  SITE_PARTS,
} from './data.js'
import Section, { Row } from './parts/Section.jsx'
import styles from './sections.module.css'

/* "As peças da página": cada peça aparece nela mesma, com a nota na margem. */
export function Pieces() {
  return (
    <Section
      id="as-pecas"
      page="2"
      kicker="Anatomia"
      title="As peças da página"
      lede="Cada peça aparece aqui nela mesma. A nota na margem diz o nome e para que serve."
      headNote={{ label: 'Chapéu, título e linha fina', text: PIECES_NOTES.head }}
      folioNote={{ label: 'Fios e fólio', text: PIECES_NOTES.folio }}
    >
      <Row note={{ label: 'Capitular', text: PIECES_NOTES.dropcap }} className={styles.prose}>
        <p className={styles.dropcap}>{PIECES_TEXT.dropcap}</p>
      </Row>

      <Row note={{ label: 'Intertítulo', text: PIECES_NOTES.subhead }} className={styles.prose}>
        <h3 className={styles.subhead}>{PIECES_TEXT.subheadTitle}</h3>
        <p>{PIECES_TEXT.subhead}</p>
      </Row>

      <Row note={{ label: 'Citação em destaque', text: PIECES_NOTES.quote }} className={styles.prose}>
        <blockquote className={styles.pull}>
          <p>{PIECES_TEXT.quote}</p>
        </blockquote>
        <p>{PIECES_TEXT.after}</p>
      </Row>
    </Section>
  )
}

/* "Num site de verdade", como o sumário de uma revista: o veredito fica no
   lugar do número da página. */
export function SiteParts() {
  return (
    <Section
      id="num-site"
      page="3"
      kicker="Sumário"
      title="Num site de verdade"
      lede="Onde o estilo entra num produto, e onde ele sai."
    >
      <Row note={{ label: 'Sumário', text: 'Pontilhado até o fim da linha, como numa revista.' }}>
        <ol className={styles.toc}>
          {SITE_PARTS.map((p, i) => (
            <li key={p.name} className={styles.tocItem}>
              <span className={styles.tocNumber} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className={styles.tocBody}>
                <p className={styles.tocLine}>
                  <span className={styles.tocName}>{p.name}</span>
                  <span className={styles.leader} aria-hidden="true" />
                  <span className={styles.tocVerdict}>{p.verdict}</span>
                </p>
                <p className={styles.tocText}>{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Row>
    </Section>
  )
}

/* "Medido por nós": a tabela, com legenda. */
export function Measured() {
  return (
    <Section
      id="medido"
      page="4"
      kicker="Medição"
      title="Medido por nós"
      lede="Quatro veículos, numa janela de 1440 × 900, em dezembro de 2026."
    >
      <Row note={{ label: 'Tabela', text: 'Fio grosso em cima, fino embaixo, nenhuma grade.' }}>
        <figure className={styles.figure}>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Site</th>
                  <th scope="col">Famílias de letra</th>
                  <th scope="col">Título</th>
                  <th scope="col">Texto</th>
                  <th scope="col">Caracteres por linha</th>
                  <th scope="col">Capitular</th>
                </tr>
              </thead>
              <tbody>
                {MEASURED.map((m) => (
                  <tr key={m.site}>
                    <th scope="row">
                      {m.site}
                      <span className={styles.piece}>{m.piece}</span>
                    </th>
                    <td className={styles.num}>{m.fonts}</td>
                    <td className={styles.num}>{m.head}</td>
                    <td>{m.body}</td>
                    <td className={styles.num}>{m.cpl}</td>
                    <td>{m.drop}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption className={styles.caption}>
            <strong>Tabela 1.</strong> Todos usam três letras ou mais e títulos de duas a quatro vezes o texto. Dois
            passam da coluna de manual: veículo também erra a medida.
          </figcaption>
        </figure>
      </Row>
    </Section>
  )
}

/* "O que comunica e onde serve". */
export function Says() {
  return (
    <Section id="o-que-comunica" page="5" kicker="Mensagem" title="O que comunica e onde serve">
      <Row>
        <p className={styles.statement}>{SAYS.passa}</p>
        <dl className={styles.pair}>
          <div>
            <dt>Combina com</dt>
            <dd>{SAYS.combina}</dd>
          </div>
          <div>
            <dt>Não combina com</dt>
            <dd>{SAYS.naoCombina}</dd>
          </div>
        </dl>
      </Row>

      <Row>
        <ul className={styles.fit}>
          {FIT.map((f) => (
            <li key={f.id} className={styles.fitItem}>
              <h3 className={styles.fitName}>{SITE_TYPES.find((s) => s.id === f.id).label}</h3>
              <p className={styles.verdict} data-verdict={f.verdict}>
                {VERDICTS[f.verdict]}
              </p>
              <p className={styles.fitWhy}>{f.why}</p>
            </li>
          ))}
        </ul>
      </Row>
    </Section>
  )
}

/* "Quanto custa", cada custo com o número que o resume. */
export function Costs({ weight }) {
  return (
    <Section id="quanto-custa" page="6" kicker="Custos" title="Quanto custa" lede="Barato de código, caro de conteúdo.">
      <Row>
        <ul className={styles.costs}>
          {COSTS.map((c) => (
            <li key={c.term} className={styles.cost}>
              <h3 className={styles.costTerm}>{c.term}</h3>
              <p className={styles.figureBig}>{c.figureKey === 'weight' ? weight : c.figure}</p>
              <p className={styles.costText}>{c.text}</p>
            </li>
          ))}
        </ul>
      </Row>
    </Section>
  )
}

/* O fim: de onde veio, o que não é e para ir além. */
export function Origin() {
  return (
    <Section id="de-onde-veio" page="7" kicker="Origem" title="De onde veio e o que não é" lede={ORIGIN}>
      <Row>
        <dl className={styles.milestones}>
          {MILESTONES.map((m) => (
            <div key={m.text} className={styles.milestone}>
              <dt className={styles.year}>{m.year}</dt>
              <dd className={styles.milestoneText}>{m.text}</dd>
            </div>
          ))}
        </dl>
      </Row>

      <Row>
        <ul className={styles.nots}>
          {NOT_THIS.map((n) => (
            <li key={n.term}>
              <h3 className={styles.notTerm}>{n.term}</h3>
              <p className={styles.notText}>{n.text}</p>
            </li>
          ))}
        </ul>
      </Row>

      <Row>
        <h3 className={styles.subheadSmall}>Para ir além</h3>
        <RelatedLinks items={RELATED} className={styles.related} />
      </Row>
    </Section>
  )
}
