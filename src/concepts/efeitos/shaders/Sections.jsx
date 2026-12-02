import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { VERDICTS } from '../../../shared/siteTypes.js'
import { COSTS, FIT, NOT_THIS, ORIGIN, PIECES, RELATED, SAYS, SITE_PIECES, WORLD } from './data.js'
import Block from './parts/Block.jsx'
import ui from './parts/ui.module.css'
import { useStats } from './useShader.js'
import styles from './sections.module.css'

const DOSES = { cheia: 'Dose cheia', meia: 'Meia dose', sem: 'Sem dose' }
// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }

/* "As seis peças": a anatomia e o laboratório juntos. Cada chave liga e
   desliga a peça no fundo da página inteira; o visor no alto de cada cartão
   é um recorte por onde se vê o resultado. */
export function Pieces({ lab }) {
  return (
    <Block
      id="as-pecas"
      title="As seis peças"
      lede="Toda textura viva sai das mesmas peças. Desligue uma de cada vez e olhe a página inteira mudar."
    >
      <div className={styles.grid3}>
        {PIECES.map((piece) => {
          const isOn = !lab.off.includes(piece.id)
          return (
            <article key={piece.id} className={styles.piece} data-on={isOn}>
              <div className={`${ui.visor} ${styles.pieceVisor}`} aria-hidden="true" />
              <div className={`${ui.sheet} ${styles.card}`}>
                <h3 className={styles.name}>{piece.name}</h3>
                <p className={styles.text}>{isOn ? piece.does : piece.off}</p>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isOn}
                  className={`${ui.switch} ${styles.push}`}
                  onClick={() => lab.togglePiece(piece.id)}
                  disabled={!lab.gl}
                >
                  <span className={ui.track} aria-hidden="true">
                    <span className={ui.knob} />
                  </span>
                  <span>
                    <span className="sr-only">{piece.name}: </span>
                    {isOn ? 'Ligada na página' : 'Desligada'}
                  </span>
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </Block>
  )
}

/* A dose como três quadradinhos: cheios, dois ou nenhum. */
function Dose({ dose }) {
  const filled = { cheia: 3, meia: 2, sem: 0 }[dose]
  return (
    <p className={styles.dose}>
      <span className={styles.doseMarks} aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} data-filled={i < filled} />
        ))}
      </span>
      {DOSES[dose]}
    </p>
  )
}

/* "Num site de verdade": cada lugar de um site, com a dose e onde ele está
   nesta página. */
export function Site() {
  return (
    <Block
      id="num-site"
      title="Num site de verdade"
      lede="A textura entra onde a visita começa e onde algo muda. Sai de onde a pessoa lê, digita ou paga."
    >
      <div className={styles.grid3}>
        {SITE_PIECES.map((p) => (
          <article key={p.id} className={`${ui.sheet} ${styles.card}`}>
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

/* "Onde aplicar", com o que a textura comunica. */
export function Fit() {
  return (
    <Block
      id="onde-aplicar"
      title="Onde aplicar"
      lede="Rende onde a primeira impressão vende. Atrapalha onde a pessoa passa horas trabalhando."
    >
      <div className={`${ui.sheet} ${styles.says}`}>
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
          <article key={f.id} className={`${ui.sheet} ${styles.card}`}>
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

/* O número de "Placa de vídeo e bateria", ao vivo. */
function Pixels({ lab }) {
  const { pixels } = useStats(lab)
  if (!lab.gl) return 'Zero'
  if (lab.paused || !pixels) return lab.paused ? 'Zero' : '…'
  return `${Math.round(pixels / 1e6).toLocaleString('pt-BR')} mi`
}

/* "Quanto custa", cada custo com o número que o resume. */
export function Cost({ weight, lab }) {
  return (
    <Block
      id="quanto-custa"
      title="Quanto custa"
      lede="Baixar é barato. O que custa é a placa de vídeo de quem visita trabalhando sem parar enquanto a textura anda."
    >
      <div className={styles.grid4}>
        {COSTS.map((c) => (
          <article key={c.id} className={`${ui.sheet} ${styles.card}`}>
            <h3 className={styles.label}>{c.term}</h3>
            <p className={styles.figure}>
              {c.figureKey === 'weight' ? weight : c.figureKey === 'pixels' ? <Pixels lab={lab} /> : c.figure}
            </p>
            <p className={styles.text}>{c.text}</p>
            {c.stillButton && (
              <button
                type="button"
                className={`${ui.button} ${styles.push}`}
                onClick={lab.togglePause}
                aria-pressed={lab.paused}
                disabled={!lab.gl}
              >
                {lab.paused ? 'Soltar a textura' : 'Ver a versão parada'}
              </button>
            )}
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "No mundo real", com a origem em uma linha. */
export function World() {
  return (
    <Block id="no-mundo-real" title="No mundo real" lede={ORIGIN}>
      <div className={styles.grid4}>
        {WORLD.map((w) => (
          <article key={w.name} className={`${ui.sheet} ${styles.card}`}>
            <h3 className={styles.name}>{w.name}</h3>
            <p className={styles.text}>{w.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* O fim: "O que não é" e "Para ir além". */
export function Closing({ lab }) {
  return (
    <Block id="o-que-nao-e" title="O que não é">
      <div className={styles.grid2}>
        {NOT_THIS.map((n) => (
          <article key={n.term} className={`${ui.sheet} ${styles.card}`}>
            <h3 className={styles.name}>{n.term}</h3>
            <p className={styles.text}>{n.text}</p>
          </article>
        ))}
      </div>

      <div className={`${styles.grid2} ${styles.after}`}>
        <div className={`${ui.sheet} ${styles.card}`}>
          <h3 className={styles.name}>Para ir além</h3>
          <RelatedLinks items={RELATED} className={styles.related} />
        </div>
        <div className={`${ui.sheet} ${styles.card}`}>
          <h3 className={styles.name}>Uma última vez</h3>
          <p className={styles.text}>
            {lab.paused
              ? 'A textura está parada. É o que vê quem pediu menos movimento: a mesma página, sem nada andando.'
              : 'Pare a textura e repare: a página continua bonita, só não anda. É a versão de quem pede menos movimento.'}
          </p>
          <button
            type="button"
            className={`${ui.button} ${ui.solid} ${styles.push}`}
            onClick={lab.togglePause}
            disabled={!lab.gl}
          >
            {lab.paused ? 'Soltar a textura' : 'Parar a textura'}
          </button>
        </div>
      </div>
    </Block>
  )
}
