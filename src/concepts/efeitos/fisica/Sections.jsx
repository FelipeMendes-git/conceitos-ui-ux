import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { VERDICTS } from '../../../shared/siteTypes.js'
import { COSTS, FIT, NOT_THIS, ORIGIN, PIECES, RELATED, SAYS, SITE_PIECES, WORLD } from './data.js'
import Block from './parts/Block.jsx'
import ui from './parts/ui.module.css'
import { useStats } from './useLab.js'
import styles from './sections.module.css'

const DOSES = { cheia: 'Dose cheia', meia: 'Meia dose', sem: 'Sem dose' }
// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '◐', avoid: '○' }

/* "As seis peças": a anatomia e o laboratório juntos. Cada chave liga e
   desliga a peça no título lá em cima e nos blocos da página. */
export function Pieces({ lab }) {
  return (
    <Block
      id="as-pecas"
      title="As seis peças"
      lede="Seis regras simples fazem uma letra parecer objeto. Desligue uma de cada vez e volte ao título para ver a diferença."
    >
      <div className={styles.grid3}>
        {PIECES.map((piece) => {
          const isOn = !lab.off.includes(piece.id)
          return (
            <article key={piece.id} className={`${ui.panel} ${styles.card}`} data-on={isOn} data-body>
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

/* A dose como três bolinhas apoiadas no chão: cheias, duas ou nenhuma. */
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

/* "Num site de verdade": cada lugar de um site, com a dose e onde ele está
   nesta página. */
export function Site() {
  return (
    <Block
      id="num-site"
      title="Num site de verdade"
      lede="A física entra onde a mão toca e onde algo chega. Sai de onde a pessoa lê, digita ou paga."
    >
      <div className={styles.grid3}>
        {SITE_PIECES.map((p) => (
          <article key={p.id} className={`${ui.panel} ${styles.card}`} data-body>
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

/* "Onde aplicar", com o que a física comunica. */
export function Fit() {
  return (
    <Block
      id="onde-aplicar"
      title="Onde aplicar"
      lede="Onde se toca muito, a física ajuda a entender. Onde se lê muito, distrai."
    >
      <div className={`${ui.panel} ${styles.says}`} data-body>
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
          <article key={f.id} className={`${ui.panel} ${styles.card}`} data-body>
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

/* O número de "Processador e bateria", ao vivo: letras que se mexem vezes
   quadros por segundo vezes os passos de cálculo de cada quadro. */
function Live({ lab }) {
  const { awake, fps, asleep } = useStats(lab)
  if (asleep || lab.paused) return 'Zero'
  return (awake * fps * 4).toLocaleString('pt-BR')
}

/* "Quanto custa", cada custo com o número que o resume. */
export function Cost({ weight, lab }) {
  return (
    <Block
      id="quanto-custa"
      title="Quanto custa"
      lede="O código é pequeno. O que custa é o tempo de ajustar e o aparelho calculando enquanto algo se mexe."
    >
      <div className={styles.grid4}>
        {COSTS.map((c) => (
          <article key={c.id} className={`${ui.panel} ${styles.card}`} data-body>
            <h3 className={styles.label}>{c.term}</h3>
            <p className={styles.figure}>
              {c.figureKey === 'weight' ? weight : c.figureKey === 'live' ? <Live lab={lab} /> : c.figure}
            </p>
            <p className={styles.text}>{c.text}</p>
            {c.stillButton && (
              <button
                type="button"
                className={`${ui.button} ${styles.push}`}
                onClick={lab.togglePause}
                aria-pressed={lab.paused}
              >
                {lab.paused ? 'Soltar a física' : 'Ver a versão parada'}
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
          <article key={w.name} className={`${ui.panel} ${styles.card}`} data-body>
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
          <article key={n.term} className={`${ui.panel} ${styles.card}`} data-body>
            <h3 className={styles.name}>{n.term}</h3>
            <p className={styles.text}>{n.text}</p>
          </article>
        ))}
      </div>

      <h3 className={styles.subhead}>Para ir além</h3>
      <div className={`${styles.grid2} ${styles.closing}`}>
        <div className={`${ui.panel} ${styles.card} ${styles.related}`} data-body>
          <RelatedLinks items={RELATED} />
        </div>
        <div className={`${ui.panel} ${styles.card}`} data-body>
          <p className={styles.name}>Uma última vez</p>
          <p className={styles.text}>
            Troque de mundo aqui embaixo e veja estes blocos pularem com o peso novo. Depois, sacuda o título lá em
            cima.
          </p>
          <div className={styles.worldRow}>
            {['lua', 'jupiter', 'terra'].map((id) => (
              <button
                key={id}
                type="button"
                className={`${ui.button} ${lab.world === id ? ui.solid : ''}`}
                aria-pressed={lab.world === id}
                onClick={() => lab.setWorld(id)}
              >
                {{ lua: 'Lua', jupiter: 'Júpiter', terra: 'Terra' }[id]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Block>
  )
}
