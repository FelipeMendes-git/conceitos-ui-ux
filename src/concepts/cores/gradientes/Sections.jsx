import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { VERDICTS } from '../../../shared/siteTypes.js'
import { COSTS, FIT, NOT_THIS, ORIGIN, PIECES, RELATED, SAYS, SITE_PIECES, WORLD } from './data.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

const DOSES = { cheia: 'Dose cheia', meia: 'Meia dose', sem: 'Sem dose' }
// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }

/* O desenho de cada peça, com as cores da página. */
function Drawing({ id }) {
  if (id === 'forma') {
    return (
      <div className={`${styles.drawing} ${styles.trio}`} aria-hidden="true">
        <span data-shape="linear" />
        <span data-shape="radial" />
        <span data-shape="conic" />
      </div>
    )
  }
  if (id === 'caminho') {
    return (
      <div className={`${styles.drawing} ${styles.paths}`} aria-hidden="true">
        <span data-path="srgb">Pelo cinza</span>
        <span data-path="oklch">Pela cor</span>
      </div>
    )
  }
  return (
    <div className={styles.drawing} data-piece={id} aria-hidden="true">
      {id === 'paradas' && (
        <>
          <span className={styles.stopMark} style={{ left: '12%' }} />
          <span className={styles.stopMark} style={{ left: '88%' }} />
        </>
      )}
      {id === 'direcao' && <span className={styles.arrow}>→</span>}
      {id === 'texto' && (
        <>
          <span className={styles.sample}>Aa</span>
          <span className={styles.sample}>Aa</span>
        </>
      )}
    </div>
  )
}

/* "As seis peças": a anatomia. Cada desenho usa as cores, a direção e o
   caminho escolhidos no laboratório. */
export function Pieces({ index }) {
  return (
    <Block
      id="as-pecas"
      index={index}
      title="As seis peças"
      lede="Gradiente é a passagem gradual de uma cor para outra numa superfície. Seis escolhas decidem se ela fica limpa ou suja."
    >
      <div className={styles.grid3}>
        {PIECES.map((piece) => (
          <article key={piece.id} className={styles.card}>
            <Drawing id={piece.id} />
            <h3 className={styles.name}>{piece.name}</h3>
            <p className={styles.text}>{piece.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "Num site de verdade": cada parte de um site, com a dose e onde ela está
   nesta página. */
export function Site({ index }) {
  return (
    <Block
      id="num-site"
      index={index}
      title="Num site de verdade"
      lede="O gradiente entra nas superfícies grandes e no que deve ser clicado. O texto que se lê fica liso."
    >
      <div className={styles.grid3}>
        {SITE_PIECES.map((p) => {
          const filled = { cheia: 3, meia: 2, sem: 0 }[p.dose]
          return (
            <article key={p.id} className={styles.card}>
              <p className={styles.dose}>
                <span className={styles.doseBar} aria-hidden="true">
                  {[0, 1, 2].map((i) => (
                    <span key={i} data-filled={i < filled} />
                  ))}
                </span>
                {DOSES[p.dose]}
              </p>
              <h3 className={styles.name}>{p.name}</h3>
              <p className={styles.text}>{p.how}</p>
              <p className={`${styles.here} ${styles.push}`}>
                <span>Nesta página</span>
                {p.here}
              </p>
            </article>
          )
        })}
      </div>
    </Block>
  )
}

/* "Onde aplicar", com o que o gradiente comunica. */
export function Fit({ index }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      title="Onde aplicar"
      lede="Onde há área grande e pouco texto. Onde a pessoa lê muito ou compara números, ele sai de cena."
    >
      <div className={styles.says}>
        <p className={`g-text ${styles.saysBig}`}>{SAYS.passa}</p>
        <dl className={styles.saysList}>
          <div>
            <dt>Combina com</dt>
            <dd>{SAYS.combina}</dd>
          </div>
          <div>
            <dt>Não combina com</dt>
            <dd>{SAYS.naoCombina}</dd>
          </div>
        </dl>
      </div>

      <div className={`${styles.grid3} ${styles.after}`}>
        {FIT.map((f) => (
          <article key={f.id} className={styles.card}>
            <h3 className={styles.name}>{f.label}</h3>
            <p className={styles.verdict} data-verdict={f.verdict}>
              <span className={styles.mark} aria-hidden="true">
                {MARKS[f.verdict]}
              </span>
              {VERDICTS[f.verdict]}
            </p>
            <p className={styles.text}>{f.why}</p>
          </article>
        ))}
      </div>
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
      lede="Quase nada para carregar. O custo está na leitura do texto por cima e na escolha do par de cores."
    >
      <div className={styles.grid4}>
        {COSTS.map((c) => (
          <article key={c.term} className={styles.card}>
            <h3 className={styles.label}>{c.term}</h3>
            <p className={`g-text ${styles.figure}`}>{c.figureKey === 'weight' ? weight : c.figure}</p>
            <p className={styles.text}>{c.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "No mundo real". */
export function World({ index }) {
  return (
    <Block id="no-mundo-real" index={index} title="No mundo real" lede={ORIGIN}>
      <div className={styles.grid4}>
        {WORLD.map((w) => (
          <article key={w.name} className={styles.card}>
            <p className={`g-text ${styles.year}`}>{w.year}</p>
            <h3 className={styles.name}>{w.name}</h3>
            <p className={styles.text}>{w.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* O fim: "O que não é" e "Para ir além", com a última troca. */
export function Closing({ index, lab }) {
  return (
    <Block id="o-que-nao-e" index={index} title="O que não é">
      <div className={styles.grid2}>
        {NOT_THIS.map((n) => (
          <article key={n.term} className={`${styles.card} ${styles.not}`}>
            <span className={styles.notMark} aria-hidden="true">
              ✕
            </span>
            <div>
              <h3 className={styles.name}>{n.term}</h3>
              <p className={styles.text}>{n.text}</p>
            </div>
          </article>
        ))}
      </div>

      <h3 className={styles.subhead}>Para ir além</h3>
      <div className={`${styles.grid2} ${styles.closing}`}>
        <div className={`${styles.card} ${styles.related}`}>
          <RelatedLinks items={RELATED} />
        </div>
        <div className={`${styles.card} ${styles.again}`}>
          <p className={styles.name}>Uma última vez</p>
          <p className={styles.text}>
            {lab.on
              ? 'Tire o gradiente da página e repare: o texto é o mesmo, só a luz vai embora.'
              : 'A página está numa cor só. Devolva o gradiente e veja a luz voltar.'}
          </p>
          <button type="button" className={`${styles.primary} ${styles.push}`} onClick={() => lab.setOn(!lab.on)}>
            {lab.on ? 'Tirar o gradiente' : 'Devolver o gradiente'}
          </button>
        </div>
      </div>
    </Block>
  )
}
