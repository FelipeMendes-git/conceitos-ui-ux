import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { SITE_TYPES, VERDICTS } from '../../../shared/siteTypes.js'
import { COSTS, FIT, NOT_THIS, ORIGIN, PIECES, RELATED, SAYS, SITE_PIECES, WORLD } from './data.js'
import Block from './parts/Block.jsx'
import ui from './parts/ui.module.css'
import styles from './sections.module.css'

const DOSES = { cheia: 'Dose cheia', meia: 'Meia dose', sem: 'Sem dose' }
// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }

/* "As seis peças": a anatomia e o laboratório juntos. Cada chave liga e
   desliga a peça na página inteira. */
export function Pieces({ index, lab }) {
  return (
    <Block
      id="as-pecas"
      index={index}
      title="As seis peças"
      lede="Um cursor de marca é feito destas peças. Desligue uma de cada vez e passe o mouse pela página."
    >
      <div className={styles.grid3}>
        {PIECES.map((piece) => {
          const isOn = lab.isOn(piece.id)
          return (
            <article key={piece.id} className={`${ui.panel} ${styles.card}`} data-on={isOn}>
              <h3 className={styles.name}>{piece.name}</h3>
              <p className={styles.text}>{isOn ? piece.does : piece.off}</p>
              <button
                type="button"
                role="switch"
                aria-checked={isOn}
                data-magnet=""
                className={`${ui.switch} ${styles.push}`}
                onClick={() => lab.togglePiece(piece.id)}
              >
                <span className={ui.track} aria-hidden="true">
                  <span className={ui.knob} />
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
      {lab.reducedMotion && (
        <p className={styles.aside}>
          Seu aparelho pede menos movimento: suavidade, ímã e rastro ficam parados mesmo ligados.
        </p>
      )}
    </Block>
  )
}

/* A dose desenhada como o próprio cursor: ponto e anel (cheia), só o anel
   (meia) ou o anel tracejado (sem). Sempre com a palavra ao lado. */
function Dose({ dose }) {
  return (
    <p className={styles.dose}>
      <span className={styles.doseMark} data-dose={dose} aria-hidden="true" />
      {DOSES[dose]}
    </p>
  )
}

/* "Num site de verdade": cada lugar de um site, com a dose e onde ele está
   nesta página. */
export function Site({ index }) {
  return (
    <Block
      id="num-site"
      index={index}
      title="Num site de verdade"
      lede="O cursor de marca entra onde se olha e sai de onde se lê, digita ou paga."
    >
      <ul className={`${ui.panel} ${styles.rows}`}>
        {SITE_PIECES.map((p) => (
          <li key={p.id} className={styles.row}>
            <h3 className={styles.rowName}>{p.name}</h3>
            <Dose dose={p.dose} />
            <p className={styles.text}>{p.how}</p>
            <p className={styles.here}>
              <span>Nesta página</span>
              {p.here}
            </p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* "Onde aplicar", com o que o efeito comunica. */
export function Fit({ index }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      title="Onde aplicar"
      lede="Quanto mais a visita é para ver, mais o cursor pode brincar. Quanto mais é para trabalhar, mais ele some."
    >
      <div className={`${ui.panel} ${styles.says}`}>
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
        {SITE_TYPES.map((type) => {
          const f = FIT[type.id]
          return (
            <article key={type.id} className={`${ui.panel} ${styles.card}`}>
              <h3 className={styles.name}>{type.label}</h3>
              <p className={styles.verdict} data-verdict={f.verdict}>
                <span className={styles.mark} aria-hidden="true">
                  {MARKS[f.verdict]}
                </span>
                {VERDICTS[f.verdict]}
              </p>
              <p className={styles.text}>{f.why}</p>
            </article>
          )
        })}
      </div>
    </Block>
  )
}

/* "Quanto custa", cada custo com o número que o resume. */
export function Cost({ index, weight, lab }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede="O código é pouco. O preço é de quem fica de fora: quem não tem mouse e quem precisa da própria seta."
    >
      <div className={styles.grid4}>
        {COSTS.map((c) => (
          <article key={c.id} className={`${ui.panel} ${styles.card}`}>
            <h3 className={styles.label}>{c.term}</h3>
            <p className={styles.figure}>{c.figureKey === 'weight' ? weight : c.figure}</p>
            <p className={styles.text}>{c.text}</p>
            {c.systemButton && (
              <button
                type="button"
                data-magnet=""
                className={`${ui.button} ${styles.push}`}
                onClick={() => lab.setMode(lab.mode === 'sistema' ? 'ponto' : 'sistema')}
              >
                {lab.mode === 'sistema' ? 'Usar o cursor da página' : 'Devolver a seta'}
              </button>
            )}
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
      <ol className={styles.grid4}>
        {WORLD.map((w) => (
          <li key={w.name} className={`${ui.panel} ${styles.card}`}>
            <span className={styles.year}>{w.year}</span>
            <h3 className={styles.name}>{w.name}</h3>
            <p className={styles.text}>{w.text}</p>
          </li>
        ))}
      </ol>
    </Block>
  )
}

/* O fim: "O que não é" e "Para ir além". */
export function Closing({ index, lab }) {
  return (
    <Block id="o-que-nao-e" index={index} title="O que não é">
      <ul className={styles.grid2}>
        {NOT_THIS.map((n) => (
          <li key={n.term} className={`${ui.panel} ${styles.card}`}>
            <h3 className={styles.name}>{n.term}</h3>
            <p className={styles.text}>{n.text}</p>
          </li>
        ))}
      </ul>

      <h3 className={styles.subhead}>Para ir além</h3>
      <div className={`${styles.grid2} ${styles.top}`}>
        <div className={`${ui.panel} ${styles.card} ${styles.related}`}>
          <RelatedLinks items={RELATED} />
        </div>
        <div className={`${ui.panel} ${styles.card}`}>
          <p className={styles.name}>Uma última volta</p>
          <p className={styles.text}>
            {lab.mode === 'lanterna'
              ? 'A lanterna está acesa. Tente ler a página assim e repare quanto custa ver só um pedaço de cada vez.'
              : 'Acenda a lanterna e role de volta ao começo. É o mesmo site, mas só se vê o que a mão ilumina.'}
          </p>
          <button
            type="button"
            data-magnet=""
            className={`${ui.button} ${ui.solid} ${styles.push}`}
            onClick={() => lab.setMode(lab.mode === 'lanterna' ? 'ponto' : 'lanterna')}
          >
            {lab.mode === 'lanterna' ? 'Apagar a lanterna' : 'Acender a lanterna'}
          </button>
        </div>
      </div>
    </Block>
  )
}
