import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { VERDICTS } from '../../../shared/siteTypes.js'
import { COSTS, FIT, NOT_THIS, ORIGIN, PIECES, RELATED, SAYS, SITE_PIECES, WORLD } from './data.js'
import Block from './parts/Block.jsx'
import clay from './parts/clay.module.css'
import styles from './sections.module.css'

// As cores das peças, em rodízio.
const TONES = [clay.t1, clay.t2, clay.t3, clay.t4]
const tone = (i) => TONES[i % TONES.length]

const DOSES = { cheia: 'Dose cheia', meia: 'Meia dose', sem: 'Sem dose' }
// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }

/* "As seis peças": a anatomia e o laboratório juntos. Cada chave liga e
   desliga a peça na página inteira, menu incluído. */
export function Pieces({ index, lab }) {
  return (
    <Block
      id="as-pecas"
      index={index}
      title="As seis peças"
      lede="Desligue uma de cada vez e veja a massinha da página inteira perder o efeito."
    >
      <div className={styles.grid3}>
        {PIECES.map((piece, i) => {
          const isOn = !lab.off.includes(piece.id) && lab.view === 'massinha'
          return (
            <article key={piece.id} className={`${clay.clay} ${tone(i)} ${styles.card}`}>
              <h3 className={styles.name}>{piece.name}</h3>
              <p className={styles.text}>{isOn ? piece.does : piece.off}</p>
              <button
                type="button"
                role="switch"
                aria-checked={isOn}
                className={`${clay.switch} ${styles.push}`}
                onClick={() => lab.togglePiece(piece.id)}
              >
                <span className={clay.track} aria-hidden="true">
                  <span className={clay.knob} />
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

/* A dose como três bolinhas de massinha: cheias, duas ou nenhuma. */
function Dose({ dose }) {
  const filled = { cheia: 3, meia: 2, sem: 0 }[dose]
  return (
    <p className={styles.dose}>
      <span className={styles.doseDots} aria-hidden="true">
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
      lede="A massinha entra no que se aperta e no que enfeita. Sai de onde a pessoa lê ou digita."
    >
      <div className={styles.grid3}>
        {SITE_PIECES.map((p) => (
          <article key={p.id} className={`${clay.clay} ${styles.card}`}>
            <Dose dose={p.dose} />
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
      lede="Onde a marca quer parecer simpática e a tela tem pouca coisa. Onde há muito para ler, atrapalha."
    >
      <div className={`${clay.clay} ${clay.t1} ${styles.says}`}>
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
          <article key={f.id} className={`${clay.clay} ${styles.card}`}>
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
      lede="As sombras são baratas. Caro é a ilustração 3D e o cuidado para o texto continuar legível."
    >
      <div className={styles.grid4}>
        {COSTS.map((c, i) => (
          <article key={c.term} className={`${clay.clay} ${tone(i + 2)} ${styles.card}`}>
            <h3 className={styles.label}>{c.term}</h3>
            <p className={styles.figure}>{c.figureKey === 'weight' ? weight : c.figure}</p>
            <p className={styles.text}>{c.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "No mundo real", com o nome em uma linha. */
export function World({ index }) {
  return (
    <Block id="no-mundo-real" index={index} title="No mundo real" lede={ORIGIN}>
      <div className={styles.grid4}>
        {WORLD.map((w, i) => (
          <article key={w.name} className={`${clay.clay} ${i === 0 ? clay.t4 : ''} ${styles.card}`}>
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
  const neu = lab.view === 'neu'
  const clayOn = lab.view === 'massinha' && lab.off.length === 0
  return (
    <Block id="o-que-nao-e" index={index} title="O que não é">
      <div className={styles.grid2}>
        {NOT_THIS.map((n) => (
          <article key={n.term} className={`${clay.clay} ${styles.card} ${styles.not}`}>
            <span className={`${clay.well} ${styles.notMark}`} aria-hidden="true">
              ✕
            </span>
            <div>
              <h3 className={styles.name}>{n.term}</h3>
              <p className={styles.text}>{n.text}</p>
              {n.view && (
                <button
                  type="button"
                  className={`${clay.button} ${clay.soft} ${styles.inlineButton}`}
                  aria-pressed={neu}
                  onClick={() => lab.setView(neu ? 'massinha' : 'neu')}
                >
                  {neu ? 'Voltar à massinha' : 'Ver esta página em relevo'}
                </button>
              )}
            </div>
          </article>
        ))}
      </div>

      <h3 className={styles.subhead}>Para ir além</h3>
      <div className={`${styles.grid2} ${styles.closing}`}>
        <div className={`${clay.clay} ${styles.card} ${styles.related}`}>
          <RelatedLinks items={RELATED} />
        </div>
        <div className={`${clay.clay} ${clay.t2} ${styles.card} ${styles.again}`}>
          <p className={styles.name}>Uma última vez</p>
          <p className={styles.text}>
            {clayOn
              ? 'Achate a página e repare: o texto é o mesmo, só a massinha some.'
              : 'A página não está em massinha agora. Volte para ver o estilo inteiro de novo.'}
          </p>
          <button
            type="button"
            className={`${clay.button} ${styles.push}`}
            onClick={() => (clayOn ? lab.setView('plano') : lab.setView('massinha'))}
          >
            {clayOn ? 'Achatar a página' : 'Voltar à massinha'}
          </button>
        </div>
      </div>
    </Block>
  )
}
