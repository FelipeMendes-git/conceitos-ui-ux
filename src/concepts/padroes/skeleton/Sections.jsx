import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { VERDICTS } from '../../../shared/siteTypes.js'
import { COSTS, FIT, NOT_THIS, ORIGIN, PIECES, RELATED, SAYS, SITE_PIECES, WORLD } from './data.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

const DOSES = { cheia: 'Dose cheia', meia: 'Meia dose', sem: 'Sem dose' }
// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }

/* Um texto que vira esqueleto enquanto a parte espera. */
const T = ({ children }) => <span className="sk-t">{children}</span>

/* "As seis peças": a anatomia e o laboratório juntos. Cada chave liga e
   desliga a peça na página inteira e recarrega para mostrar o efeito. As
   chaves nunca viram esqueleto. */
export function Pieces({ index, lab }) {
  return (
    <Block
      id="as-pecas"
      index={index}
      state={lab.part(1)}
      title="As seis peças"
      lede="Desligue uma de cada vez. A página recarrega e mostra o esqueleto sem ela."
    >
      <div className={styles.grid3}>
        {PIECES.map((piece) => {
          const isOn = !lab.off.includes(piece.id)
          return (
            <article key={piece.id} className={`sk-box ${styles.card}`}>
              <h3 className={styles.name}>
                <T>{piece.name}</T>
              </h3>
              <p className={styles.text}>
                <T>{isOn ? piece.does : piece.off}</T>
              </p>
              <button
                type="button"
                role="switch"
                aria-checked={isOn}
                className={`sk-keep ${styles.switch} ${styles.push}`}
                onClick={() => lab.togglePiece(piece.id)}
              >
                <span className={styles.track} aria-hidden="true">
                  <span className={styles.knob} />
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

/* "Num site de verdade": cada parte de um site, com a dose e onde ela está
   nesta página. */
export function Site({ index, lab }) {
  return (
    <Block
      id="num-site"
      index={index}
      state={lab.part(2)}
      title="Num site de verdade"
      lede="O esqueleto entra no que vem de fora e demora. O que é fixo aparece pronto."
    >
      <div className={styles.grid3}>
        {SITE_PIECES.map((p) => (
          <article key={p.id} className={`sk-box ${styles.card}`}>
            <p className={styles.dose} data-dose={p.dose}>
              <span className={`sk-dot ${styles.doseBar}`} aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <span key={i} data-filled={i < { cheia: 3, meia: 2, sem: 0 }[p.dose]} />
                ))}
              </span>
              <T>{DOSES[p.dose]}</T>
            </p>
            <h3 className={styles.name}>
              <T>{p.name}</T>
            </h3>
            <p className={styles.text}>
              <T>{p.how}</T>
            </p>
            <p className={`${styles.here} ${styles.push}`}>
              <span>
                <T>Nesta página</T>
              </span>
              <T>{p.here}</T>
            </p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "Onde aplicar", com o que o padrão comunica. */
export function Fit({ index, lab }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      state={lab.part(3)}
      title="Onde aplicar"
      lede="Onde o conteúdo chega depois da página: feeds, lojas e painéis. Onde a página já vem pronta, sobra."
    >
      <div className={`sk-box ${styles.says}`}>
        <p className={styles.saysBig}>
          <T>{SAYS.passa}</T>
        </p>
        <dl className={styles.saysList}>
          <div>
            <dt>
              <T>Combina com</T>
            </dt>
            <dd>
              <T>{SAYS.combina}</T>
            </dd>
          </div>
          <div>
            <dt>
              <T>Não combina com</T>
            </dt>
            <dd>
              <T>{SAYS.naoCombina}</T>
            </dd>
          </div>
        </dl>
      </div>

      <div className={`${styles.grid3} ${styles.after}`}>
        {FIT.map((f) => (
          <article key={f.id} className={`sk-box ${styles.card}`}>
            <h3 className={styles.name}>
              <T>{f.label}</T>
            </h3>
            <p className={styles.verdict} data-verdict={f.verdict}>
              <span className={`sk-dot ${styles.mark}`} aria-hidden="true">
                {MARKS[f.verdict]}
              </span>
              <T>{VERDICTS[f.verdict]}</T>
            </p>
            <p className={styles.text}>
              <T>{f.why}</T>
            </p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "Quanto custa", cada custo com o número que o resume. */
export function Cost({ index, lab, weight }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      state={lab.part(4)}
      title="Quanto custa"
      lede="O esqueleto é barato de carregar. O trabalho é mantê-lo igual à página, tela por tela."
    >
      <div className={styles.grid4}>
        {COSTS.map((c) => (
          <article key={c.term} className={`sk-box ${styles.card}`}>
            <h3 className={styles.label}>
              <T>{c.term}</T>
            </h3>
            <p className={styles.figure}>
              <T>{c.figureKey === 'weight' ? weight : c.figure}</T>
            </p>
            <p className={styles.text}>
              <T>{c.text}</T>
            </p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "No mundo real", com a inicial no lugar da foto. */
export function World({ index, lab }) {
  return (
    <Block id="no-mundo-real" index={index} state={lab.part(5)} title="No mundo real" lede={ORIGIN}>
      <div className={styles.grid4}>
        {WORLD.map((w) => (
          <article key={w.name} className={`sk-box ${styles.card} ${styles.person}`}>
            <span className={`sk-dot ${styles.avatar}`} aria-hidden="true">
              {w.name[0]}
            </span>
            <h3 className={styles.name}>
              <T>{w.name}</T>
            </h3>
            <p className={styles.text}>
              <T>{w.text}</T>
            </p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* O fim: "O que não é" e "Para ir além". */
export function Closing({ index, lab }) {
  return (
    <Block id="o-que-nao-e" index={index} state={lab.part(6)} title="O que não é">
      <div className={styles.grid2}>
        {NOT_THIS.map((n) => (
          <article key={n.term} className={`sk-box ${styles.card} ${styles.not}`}>
            <span className={`sk-dot ${styles.notMark}`} aria-hidden="true">
              ✕
            </span>
            <div>
              <h3 className={styles.name}>
                <T>{n.term}</T>
              </h3>
              <p className={styles.text}>
                <T>{n.text}</T>
              </p>
            </div>
          </article>
        ))}
      </div>

      <h3 className={styles.subhead}>
        <span className="sk-f">Para ir além</span>
      </h3>
      <div className={`${styles.grid2} ${styles.closing}`}>
        <div className={`sk-box sk-list ${styles.card} ${styles.related}`}>
          <RelatedLinks items={RELATED} />
        </div>
        <div className={`${styles.card} ${styles.again}`}>
          <p className={styles.name}>Uma última vez</p>
          <p className={styles.text}>
            Recarregue com a espera lenta, role a página e repare na ordem: a moldura primeiro, depois cada parte, de
            cima para baixo.
          </p>
          <button
            type="button"
            className={`${styles.primary} ${styles.push}`}
            onClick={() => {
              if (lab.wait !== 'lenta') lab.setWait('lenta')
              else lab.reload()
            }}
          >
            Recarregar devagar
          </button>
        </div>
      </div>
    </Block>
  )
}
