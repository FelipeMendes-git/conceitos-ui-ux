import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { SITE_TYPES, VERDICTS } from '../../../shared/siteTypes.js'
import { COSTS, FIT, MEASURED, MILESTONES, NOT_THIS, ORIGIN, RELATED, SAYS, SITE_PIECES, TRAITS } from './data.js'
import Section from './parts/Section.jsx'
import styles from './sections.module.css'

/* "O que fica": os cinco traços, cada um com onde ele está nesta página. */
export function Traits({ index }) {
  return (
    <Section
      id="o-que-fica"
      index={index}
      band="1"
      badge="Popular"
      title="O que fica"
      lede="O Nielsen Norman Group analisou 112 sites minimalistas. Cinco traços aparecem em pelo menos três de cada quatro."
    >
      <ol className={styles.list}>
        {TRAITS.map((t) => (
          <li key={t.name} className={`${styles.item} ${styles.trait}`}>
            <p className={styles.big}>{t.pct}</p>
            <div>
              <h3 className={styles.name}>{t.name}</h3>
              <p className={styles.text}>{t.text}</p>
              <p className={styles.here} data-cut>
                <span>Nesta página</span> {t.here}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

/* "Num site de verdade": peça por peça, o que entra e o que não se tira. */
export function SitePieces({ index }) {
  return (
    <Section
      id="num-site"
      index={index}
      band="2"
      badge="Novo"
      title="Num site de verdade"
      lede="Minimalismo é tirar o que não ajuda a tarefa. Nunca a tarefa."
    >
      <ul className={styles.list}>
        {SITE_PIECES.map((p) => (
          <li key={p.name} className={`${styles.item} ${styles.row}`}>
            <div>
              <h3 className={styles.name}>{p.name}</h3>
              <p className={styles.tag}>{p.verdict}</p>
            </div>
            <p className={styles.text}>{p.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/* "Medido por nós": a primeira tela de seis sites, numa tabela. */
export function Measured({ index }) {
  return (
    <Section
      id="medido"
      index={index}
      band="3"
      badge="Imperdível"
      title="Medido por nós"
      lede="A primeira tela de seis sites, numa janela de 1440 × 900, em dezembro de 2026."
    >
      <div className={`${styles.item} ${styles.tableWrap}`}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Site</th>
              <th scope="col">Famílias de letra</th>
              <th scope="col">Cores além do cinza</th>
              <th scope="col">Palavras à vista</th>
              <th scope="col">Parte vazia</th>
            </tr>
          </thead>
          <tbody>
            {MEASURED.map((m) => (
              <tr key={m.site}>
                <th scope="row">{m.site}</th>
                <td>{m.fonts}</td>
                <td>{m.colors}</td>
                <td>{m.words}</td>
                <td>{m.photo ? 'uma foto' : m.empty}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className={styles.after}>
        Nenhum passa de duas famílias de letra nem de três cores. O que muda é o vazio: ou a página respira, ou uma foto
        só ocupa a janela inteira.
      </p>
    </Section>
  )
}

/* "O que comunica", com os seis tipos de site. */
export function Says({ index }) {
  return (
    <Section id="o-que-comunica" index={index} band="1" badge="Destaque" title="O que comunica e onde serve">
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

      <ul className={`${styles.list} ${styles.after}`}>
        {FIT.map((f) => (
          <li key={f.id} className={`${styles.item} ${styles.row}`}>
            <div>
              <h3 className={styles.name}>{SITE_TYPES.find((s) => s.id === f.id).label}</h3>
              <p className={styles.tag} data-verdict={f.verdict}>
                {VERDICTS[f.verdict]}
              </p>
            </div>
            <p className={styles.text}>{f.why}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/* "Quanto custa", cada custo com o número que o resume. */
export function Costs({ index, weight }) {
  return (
    <Section
      id="quanto-custa"
      index={index}
      band="2"
      badge="Top"
      title="Quanto custa"
      lede="Barato de montar, caro de acertar."
    >
      <ul className={styles.costs}>
        {COSTS.map((c) => (
          <li key={c.term} className={`${styles.item} ${styles.cost}`}>
            <h3 className={styles.label}>{c.term}</h3>
            <p className={styles.figure}>{c.figureKey === 'weight' ? weight : c.figure}</p>
            <p className={styles.text}>{c.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

/* O fim: de onde veio, o que não é e para ir além. */
export function Origin({ index }) {
  return (
    <Section id="de-onde-veio" index={index} band="3" badge="Atualizado" title="De onde veio e o que não é" lede={ORIGIN}>
      <dl className={styles.milestones}>
        {MILESTONES.map((m) => (
          <div key={m.year} className={styles.item}>
            <dt className={styles.year}>{m.year}</dt>
            <dd className={styles.text}>{m.text}</dd>
          </div>
        ))}
      </dl>

      <ul className={`${styles.nots} ${styles.after}`}>
        {NOT_THIS.map((n) => (
          <li key={n.term} className={styles.item}>
            <h3 className={styles.name}>{n.term}</h3>
            <p className={styles.text}>{n.text}</p>
          </li>
        ))}
      </ul>

      <h3 className={`${styles.subhead} ${styles.after}`}>Para ir além</h3>
      <RelatedLinks items={RELATED} className={styles.related} />
    </Section>
  )
}
