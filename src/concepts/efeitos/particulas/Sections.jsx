import { useState } from 'react'
import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { VERDICTS } from '../../../shared/siteTypes.js'
import { COSTS, FIT, NOT_THIS, ORIGIN, PIECES, RELATED, SAYS, SITE_PIECES, WORLD } from './data.js'
import Block from './parts/Block.jsx'
import ui from './parts/ui.module.css'
import { useStats } from './useParticles.js'
import styles from './sections.module.css'

const DOSES = { cheia: 'Dose cheia', meia: 'Meia dose', sem: 'Sem dose' }
// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }

/* "As seis peças": a anatomia e o laboratório juntos. Cada chave liga e
   desliga a peça no céu da página e no nome da abertura. */
export function Pieces({ index, lab }) {
  return (
    <Block
      id="as-pecas"
      index={index}
      title="As seis peças"
      lede="Um ponto que anda não é efeito ainda. Estas seis peças é que fazem o céu. Ligue e desligue uma de cada vez."
    >
      <div className={styles.grid3}>
        {PIECES.map((piece) => {
          const isOn = !lab.off.includes(piece.id)
          return (
            <article key={piece.id} className={`${ui.panel} ${styles.card}`} data-on={isOn}>
              <h3 className={styles.name}>{piece.name}</h3>
              <p className={styles.text}>{isOn ? piece.does : piece.off}</p>
              <button
                type="button"
                role="switch"
                aria-checked={isOn}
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
    </Block>
  )
}

/* A dose como três pontos: acesos, dois ou nenhum. */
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

/* O botão de comemorar: confete de verdade, saindo dele. */
function Celebrate({ lab }) {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      className={`${ui.button} ${ui.solid} ${styles.push}`}
      onClick={(e) => {
        lab.celebrate(e)
        setDone(true)
      }}
    >
      {done ? (lab.paused ? 'Deu certo! (cena parada)' : 'Comemorar de novo') : 'Fechar o pedido'}
    </button>
  )
}

/* "Num site de verdade": cada lugar de um site, com a dose e onde ele está
   nesta página. */
export function Site({ index, lab }) {
  return (
    <Block
      id="num-site"
      index={index}
      title="Num site de verdade"
      lede="Partículas entram na chegada e na festa. Saem de onde a pessoa lê, digita ou paga."
    >
      <div className={styles.grid3}>
        {SITE_PIECES.map((p) => (
          <article key={p.id} className={`${ui.panel} ${styles.card}`}>
            <Dose dose={p.dose} />
            <h3 className={styles.name}>{p.name}</h3>
            <p className={styles.text}>{p.how}</p>
            <p className={`${styles.here} ${p.action ? '' : styles.push}`}>
              <span>Nesta página</span>
              {p.here}
            </p>
            {p.action && <Celebrate lab={lab} />}
          </article>
        ))}
      </div>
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
      lede="Onde a visita é curta e a primeira impressão conta. Onde a pessoa passa horas, cansa."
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
        {FIT.map((f) => (
          <article key={f.id} className={`${ui.panel} ${styles.card}`}>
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

/* O número de "Processador e bateria", ao vivo. */
function Draws({ lab }) {
  const { count, fps } = useStats(lab)
  if (lab.paused) return 'Zero'
  return (count * fps).toLocaleString('pt-BR')
}

/* "Quanto custa", cada custo com o número que o resume. */
export function Cost({ index, weight, lab }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede="O código é leve. O que custa é o aparelho de quem visita trabalhando sem parar enquanto a cena roda."
    >
      <div className={styles.grid4}>
        {COSTS.map((c) => (
          <article key={c.id} className={`${ui.panel} ${styles.card}`}>
            <h3 className={styles.label}>{c.term}</h3>
            <p className={styles.figure}>
              {c.figureKey === 'weight' ? weight : c.figureKey === 'draws' ? <Draws lab={lab} /> : c.figure}
            </p>
            <p className={styles.text}>{c.text}</p>
            {c.stillButton && (
              <button
                type="button"
                className={`${ui.button} ${styles.push}`}
                onClick={lab.togglePause}
                aria-pressed={lab.paused}
              >
                {lab.paused ? 'Soltar as partículas' : 'Ver a versão parada'}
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
      <div className={styles.grid4}>
        {WORLD.map((w) => (
          <article key={w.name} className={`${ui.panel} ${styles.card}`}>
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
  return (
    <Block id="o-que-nao-e" index={index} title="O que não é">
      <div className={styles.grid2}>
        {NOT_THIS.map((n) => (
          <article key={n.term} className={`${ui.panel} ${styles.card} ${styles.not}`}>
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
        <div className={`${ui.panel} ${styles.card} ${styles.related}`}>
          <RelatedLinks items={RELATED} />
        </div>
        <div className={`${ui.panel} ${styles.card}`}>
          <p className={styles.name}>Uma última vez</p>
          <p className={styles.text}>
            {lab.paused
              ? 'A cena está parada. É o que vê quem pediu menos movimento: o mesmo céu, sem nada andando.'
              : 'Pare a cena e repare: o céu continua ali, só não anda. É a versão para quem pede menos movimento.'}
          </p>
          <button type="button" className={`${ui.button} ${ui.solid} ${styles.push}`} onClick={lab.togglePause}>
            {lab.paused ? 'Soltar as partículas' : 'Parar as partículas'}
          </button>
        </div>
      </div>
    </Block>
  )
}
