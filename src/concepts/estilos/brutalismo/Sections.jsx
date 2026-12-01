import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { SITE_TYPES, VERDICTS } from '../../../shared/siteTypes.js'
import { COSTS, FIT, HISTORY, NOT_THIS, RELATED, SAYS, SITE_PIECES, WORLD } from './data.js'
import Block from './parts/Block.jsx'
import ui from './parts/ui.module.css'
import styles from './sections.module.css'

const DOSES = { cheia: 'Dose cheia', meia: 'Meia dose', sem: 'Sem dose' }
// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }
const STYLE_NAMES = { bruto: 'Brutalismo', neo: 'Neobrutalismo' }

/* A dose como três quadradinhos: cheios, metade ou nenhum. */
function Dose({ dose }) {
  const filled = { cheia: 3, meia: 2, sem: 0 }[dose]
  return (
    <span className={styles.dose}>
      <span className={styles.doseBoxes} aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} data-filled={i < filled} />
        ))}
      </span>
      {DOSES[dose]}
    </span>
  )
}

/* "Num site de verdade": cada parte de um site, nos dois estilos. */
export function Site({ index }) {
  return (
    <Block
      id="num-site"
      index={index}
      title="Num site de verdade"
      lede="Nenhum dos dois precisa vestir o site inteiro. Veja onde cada um entra, e em que dose."
    >
      <ul className={styles.rows}>
        {SITE_PIECES.map((p) => (
          <li key={p.name} className={styles.row}>
            <h3 className={styles.rowName}>{p.name}</h3>
            {['bruto', 'neo'].map((s) => (
              <div key={s} className={styles.rowCell}>
                <p className={styles.rowStyle}>{STYLE_NAMES[s]}</p>
                <Dose dose={p[s].dose} />
                <p className={styles.rowText}>{p[s].how}</p>
              </div>
            ))}
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* "O que comunica". */
export function Says({ index }) {
  return (
    <Block id="o-que-comunica" index={index} title="O que comunica">
      <dl className={styles.tiles}>
        {SAYS.map((s, i) => (
          <div key={s.term} className={`${ui.box} ${styles.tile}`} style={{ '--tile': `var(--br-c${(i % 4) + 1})` }}>
            <dt>{s.term}</dt>
            <dd>{s.text}</dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}

/* "Onde aplicar": os seis tipos de site, com um veredito por estilo. */
export function Fit({ index }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      title="Onde aplicar"
      lede="O bruto pede um público que entenda a escolha. O neo cabe em mais lugares, desde que o texto longo fique de fora."
    >
      <ul className={styles.verdicts}>
        {SITE_TYPES.map((type) => (
          <li key={type.id} className={`${ui.box} ${styles.verdict}`}>
            <h3 className={styles.verdictType}>{type.label}</h3>
            {['bruto', 'neo'].map((s) => {
              const v = FIT[type.id][s]
              return (
                <div key={s} className={styles.verdictRow}>
                  <p className={styles.verdictLabel} data-verdict={v.verdict}>
                    <span className={styles.verdictStyle}>{STYLE_NAMES[s]}</span>
                    <span className={styles.verdictMark} aria-hidden="true">
                      {MARKS[v.verdict]}
                    </span>
                    {VERDICTS[v.verdict]}
                  </p>
                  <p className={styles.verdictWhy}>{v.why}</p>
                </div>
              )
            })}
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* "Quanto custa", cada custo com o número que o resume. */
export function Cost({ index, weight }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede="Os dois são leves: nada de foto, degradê ou efeito. O custo está em acertar a mão."
    >
      <dl className={styles.costs}>
        {COSTS.map((c, i) => (
          <div key={c.term} className={styles.cost}>
            <dt>{c.term}</dt>
            <dd>
              <strong className={styles.figure} style={{ '--chip': `var(--br-c${(i % 4) + 1})` }}>
                {c.figureKey === 'weight' ? weight : c.figure}
              </strong>{' '}
              {c.text}
            </dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}

/* "No mundo real". */
export function World({ index }) {
  return (
    <Block
      id="no-mundo-real"
      index={index}
      title="No mundo real"
      lede="O bruto aparece onde o conteúdo manda. O neo, onde a marca quer parecer gente."
    >
      <ol className={styles.world}>
        {WORLD.map((w) => (
          <li key={w.name} className={`${ui.box} ${styles.case}`} data-style={w.style}>
            <p className={styles.caseTag}>
              <span>{w.style === 'Neo' ? 'Neobrutalismo' : 'Brutalismo'}</span>
              <span>{w.year}</span>
            </p>
            <h3 className={styles.caseName}>{w.name}</h3>
            <p>{w.text}</p>
          </li>
        ))}
      </ol>
    </Block>
  )
}

/* "De onde vem": pouca história, em seis marcos. */
export function History({ index }) {
  return (
    <Block id="de-onde-vem" index={index} title="De onde vem">
      <dl className={styles.timeline}>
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

/* O fim: "O que não é" e "Para ir além", com a última troca de modo. */
export function Closing({ index, lab }) {
  const other = lab.mode === 'neo' ? 'bruto' : 'neo'
  return (
    <>
      <Block id="o-que-nao-e" index={index} title="O que não é">
        <ul className={styles.notList}>
          {NOT_THIS.map((n) => (
            <li key={n.term}>
              <span className={styles.notMark} aria-hidden="true">
                ✕
              </span>
              <p>
                <strong>{n.term}</strong> {n.text}
              </p>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="para-ir-alem" index={index + 1} title="Para ir além">
        <div className={`${ui.box} ${styles.related}`}>
          <RelatedLinks items={RELATED} />
        </div>
        <div className={styles.again}>
          <p>Troque o modo mais uma vez e repare: o texto é o mesmo, só a roupa muda.</p>
          <button
            type="button"
            className={ui.button}
            style={{ '--fill': 'var(--br-c2)' }}
            onClick={() => lab.chooseMode(other)}
          >
            Ver em {STYLE_NAMES[other].toLowerCase()}
          </button>
        </div>
      </Block>
    </>
  )
}
