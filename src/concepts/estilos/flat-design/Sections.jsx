import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { VERDICTS } from '../../../shared/siteTypes.js'
import { COSTS, FIT, NOT_THIS, ORIGIN, PIECES, RELATED, SAYS, SITE_PIECES, WORLD } from './data.js'
import Block from './parts/Block.jsx'
import Icon from './parts/Icon.jsx'
import flat from './parts/flat.module.css'
import styles from './sections.module.css'

// As cores dos blocos, em rodízio.
const TONES = [flat.t1, flat.t2, flat.t3, flat.t4]
const tone = (i) => TONES[i % TONES.length]
// As cinco peças: as quatro cores e a faixa escura.
const PIECE_TONES = [...TONES, flat.deep]

const DOSES = { cheia: 'Dose cheia', meia: 'Meia dose', sem: 'Sem dose' }
// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }

/* "As cinco peças": a anatomia e o laboratório juntos. Cada chave liga e
   desliga a peça na página inteira, menu incluído. */
export function Pieces({ index, lab }) {
  return (
    <Block
      id="as-pecas"
      index={index}
      title="As cinco peças"
      lede="Desligue uma de cada vez e veja a página inteira perder o flat."
    >
      <div className={styles.grid5}>
        {PIECES.map((piece, i) => {
          const isOn = !lab.off.includes(piece.id)
          return (
            <article key={piece.id} className={`${flat.tile} ${PIECE_TONES[i]} ${styles.card}`}>
              <Icon name={piece.icon} />
              <h3 className={styles.name}>{piece.name}</h3>
              <p className={styles.text}>{isOn ? piece.does : piece.off}</p>
              <button
                type="button"
                role="switch"
                aria-checked={isOn}
                className={`${flat.switch} ${styles.push}`}
                onClick={() => lab.togglePiece(piece.id)}
              >
                <span className={flat.track} aria-hidden="true">
                  <span className={flat.knob} />
                </span>
                <span>
                  <span className="sr-only">{piece.name}: </span>
                  {isOn ? 'Ligada na página' : 'Desligada'}
                </span>
              </button>
            </article>
          )
        })}
      </div>
    </Block>
  )
}

/* A dose como três barrinhas de cor: cheias, duas ou nenhuma. */
function Dose({ dose }) {
  const filled = { cheia: 3, meia: 2, sem: 0 }[dose]
  return (
    <p className={styles.dose}>
      <span className={styles.doseBars} aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} data-filled={i < filled} />
        ))}
      </span>
      {DOSES[dose]}
    </p>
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
      lede="O flat cabe em quase tudo. O cuidado é com o que precisa parecer clicável."
      band="soft"
    >
      <div className={styles.grid3}>
        {SITE_PIECES.map((p) => (
          <article key={p.id} className={`${flat.tile} ${flat.plain} ${styles.card}`}>
            <div className={styles.cardTop}>
              <Icon name={p.icon} />
              <Dose dose={p.dose} />
            </div>
            <h3 className={styles.name}>{p.name}</h3>
            <p className={styles.text}>{p.how}</p>
            <p className={`${styles.here} ${styles.push}`}>
              <span>Nesta página</span>
              {p.here}
            </p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "Onde aplicar", com o que o estilo comunica. */
export function Fit({ index }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      title="Onde aplicar"
      lede="Onde a pessoa quer resolver algo rápido. Onde a marca vende textura e tradição, fica frio."
    >
      <div className={`${flat.tile} ${flat.t2} ${styles.says}`}>
        <p className={styles.saysBig}>{SAYS.passa}</p>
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
          <article key={f.id} className={`${flat.tile} ${styles.card}`}>
            <div className={styles.cardTop}>
              <Icon name={f.icon} />
              <p className={styles.verdict} data-verdict={f.verdict}>
                <span className={styles.mark} aria-hidden="true">
                  {MARKS[f.verdict]}
                </span>
                {VERDICTS[f.verdict]}
              </p>
            </div>
            <h3 className={styles.name}>{f.label}</h3>
            <p className={styles.text}>{f.why}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "Quanto custa", na faixa escura, cada custo com o número que o resume. */
export function Cost({ index, weight }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede="É barato e leve. O preço aparece no contraste e nos botões que ninguém vê."
      band="deep"
    >
      <div className={styles.grid4}>
        {COSTS.map((c, i) => (
          <article key={c.term} className={`${flat.tile} ${tone(i)} ${styles.card}`}>
            <Icon name={c.icon} />
            <h3 className={styles.label}>{c.term}</h3>
            <p className={styles.figure}>{c.figureKey === 'weight' ? weight : c.figure}</p>
            <p className={styles.text}>{c.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "No mundo real", com a origem em uma linha. */
export function World({ index }) {
  return (
    <Block id="no-mundo-real" index={index} title="No mundo real" lede={ORIGIN}>
      <div className={styles.grid4}>
        {WORLD.map((w, i) => (
          <article key={w.name} className={`${flat.tile} ${styles.card} ${styles.world}`} data-tone={i}>
            <h3 className={styles.name}>{w.name}</h3>
            <p className={styles.text}>{w.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* O fim: "O que não é" e "Para ir além". */
export function Closing({ index, lab }) {
  const flatOn = lab.off.length === 0
  return (
    <Block id="o-que-nao-e" index={index} title="O que não é" band="soft">
      <div className={styles.grid2}>
        {NOT_THIS.map((n) => (
          <article key={n.term} className={`${flat.tile} ${flat.plain} ${styles.card} ${styles.not}`}>
            <span className={`${flat.tile} ${flat.t4} ${styles.notMark}`} aria-hidden="true">
              <Icon name="cross" />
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
        <div className={`${flat.tile} ${flat.plain} ${styles.card} ${styles.related}`}>
          <RelatedLinks items={RELATED} />
        </div>
        <div className={`${flat.tile} ${flat.t1} ${styles.card} ${styles.again}`}>
          <p className={styles.name}>Uma última vez</p>
          <p className={styles.text}>
            {flatOn
              ? 'Desligue as cinco peças e repare: o texto é o mesmo, só o flat some.'
              : `${PIECES.length - lab.off.length} de ${PIECES.length} peças ligadas. Ligue todas para ver o estilo inteiro de novo.`}
          </p>
          <button type="button" className={`${flat.button} ${styles.push}`} onClick={() => lab.setAll(!flatOn)}>
            {flatOn ? 'Desligar o flat' : 'Ligar o flat'}
          </button>
        </div>
      </div>
    </Block>
  )
}
