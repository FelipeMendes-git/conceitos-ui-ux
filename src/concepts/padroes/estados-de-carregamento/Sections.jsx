import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { VERDICTS } from '../../../shared/siteTypes.js'
import { BANDS, CARES, COSTS, FIT, NOT_THIS, RELATED, SAYS, SITE_PIECES, WAITS } from './data.js'
import { useClock } from './loading.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }

/* A régua não é linear: cada faixa ocupa um quarto, para as curtas caberem. */
const STOPS = [0, 0.3, 2, 10, 20]
function position(s) {
  for (let i = 1; i < STOPS.length; i++) {
    if (s <= STOPS[i]) return ((i - 1 + (s - STOPS[i - 1]) / (STOPS[i] - STOPS[i - 1])) / 4) * 100
  }
  return 100
}
const fmt = (s) => s.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

/* "A régua da espera": o tempo de cada carregamento medido na hora, e a
   faixa em que ele caiu. */
export function Ruler({ index, lab }) {
  const now = useClock(lab.busy)
  const run = lab.run
  let elapsed = null
  if (lab.busy) elapsed = (now - run.start) / 1000
  else if (lab.result) elapsed = lab.result.end / 1000
  const at = elapsed == null ? null : position(elapsed)
  const bandNow = elapsed == null ? null : BANDS.find((b) => elapsed < b.to)?.id ?? 'porcento'
  const notch = run?.from != null ? position(run.from / 1000) : null

  return (
    <Block
      id="a-regua"
      index={index}
      busy={lab.busy}
      title="A régua da espera"
      lede="Cada faixa de tempo pede um indicador. A régua mede esta página toda vez que ela carrega."
    >
      <div className={styles.ruler}>
        <div className={styles.scale} aria-hidden="true">
          {BANDS.map((b) => (
            <div key={b.id} className={styles.seg} data-band={b.id} data-on={bandNow === b.id || undefined} />
          ))}
          {STOPS.map((s, i) => (
            <span key={s} className={styles.stop} style={{ left: `${i * 25}%` }}>
              {i === 4 ? '20 s +' : `${fmt(s).replace(',0', '')} s`}
            </span>
          ))}
          {notch != null && lab.busy && <span className={styles.notch} style={{ left: `${notch}%` }} />}
          {at != null && (
            <span className={styles.head} style={{ left: `${at}%` }} data-busy={lab.busy || undefined}>
              <span className={styles.readout}>{fmt(elapsed)} s</span>
            </span>
          )}
        </div>

        <div className={styles.bands}>
          {BANDS.map((b) => {
            const w = WAITS.find((x) => x.id === b.test)
            return (
              <article key={b.id} className={styles.band} data-band={b.id} data-on={bandNow === b.id || undefined}>
                <p className={styles.range}>{b.range}</p>
                <h3 className={styles.bandName}>{b.name}</h3>
                <p className={styles.text}>{b.text}</p>
                <button
                  type="button"
                  className={styles.ghost}
                  onClick={() => lab.loadWith({ wait: b.test, indicator: 'auto' })}
                >
                  Carregar em {w.caption}
                </button>
              </article>
            )
          })}
        </div>
      </div>
    </Block>
  )
}

/* "Os quatro cuidados": cada chave muda como a página carrega, e o botão
   do cartão carrega com a espera que mostra a diferença. */
export function Cares({ index, lab }) {
  return (
    <Block
      id="os-cuidados"
      index={index}
      busy={lab.busy}
      title="Os quatro cuidados"
      lede="O indicador certo ainda erra se aparecer na hora errada. Desligue um cuidado e carregue de novo."
    >
      <div className={styles.grid4}>
        {CARES.map((c) => {
          const on = lab.cares[c.id]
          return (
            <article key={c.id} className={styles.card} data-off={!on || undefined}>
              <button
                type="button"
                role="switch"
                aria-checked={on}
                className={styles.switch}
                onClick={() => lab.toggleCare(c.id)}
              >
                <span className={styles.track} aria-hidden="true">
                  <span className={styles.knob} />
                </span>
                <span>
                  <span className="sr-only">{c.name}: </span>
                  {on ? 'Ligado na página' : 'Desligado'}
                </span>
              </button>
              <h3 className={styles.name}>{c.name}</h3>
              <p className={styles.text}>{on ? c.on : c.off}</p>
              <button type="button" className={`${styles.ghost} ${styles.push}`} onClick={() => lab.loadWith(c.test)}>
                {c.testLabel}
              </button>
            </article>
          )
        })}
      </div>
    </Block>
  )
}

/* Um desenho pequeno de cada indicador, em movimento. */
function Mini({ kind }) {
  return (
    <div className={styles.mini} data-kind={kind} aria-hidden="true">
      {kind === 'giro' && (
        <span className={styles.miniBtn}>
          <span className="ld-spin" />
          <span className={styles.miniLine} />
        </span>
      )}
      {kind === 'topo' && (
        <span className={styles.miniWin}>
          <span className={styles.miniBar} />
          <span className={styles.miniLine} />
          <span className={styles.miniLine} />
        </span>
      )}
      {kind === 'esmaece' && (
        <span className={styles.miniFade}>
          <span className={styles.miniLine} />
          <span className={styles.miniLine} />
          <span className={styles.miniLine} />
        </span>
      )}
      {kind === 'porcento' && (
        <span className={styles.miniPct}>
          <span className={styles.miniNum}>62%</span>
          <span className={styles.miniTrack}>
            <span />
          </span>
        </span>
      )}
      {kind === 'otimista' && (
        <span className={styles.miniOpt}>
          <span className={styles.miniToggle} />
          <span className={styles.miniLine} />
        </span>
      )}
      {kind === 'forma' && (
        <span className={styles.miniForm}>
          <span />
          <span />
          <span />
        </span>
      )}
    </div>
  )
}

/* "Num site de verdade": onde cada indicador entra, e onde está nesta
   página. */
export function Site({ index }) {
  return (
    <Block
      id="num-site"
      index={index}
      title="Num site de verdade"
      lede="Cada espera tem um lugar. O indicador aparece onde a pessoa está olhando."
    >
      <div className={styles.grid3}>
        {SITE_PIECES.map((p) => (
          <article key={p.id} className={styles.card}>
            <Mini kind={p.mini} />
            <h3 className={styles.name}>{p.name}</h3>
            <p className={styles.text}>{p.how}</p>
            <p className={`${styles.here} ${styles.push}`}>
              <span>Nesta página</span>
              {p.here}
            </p>
          </article>
        ))}
      </div>
      <p className={styles.cases}>
        A barra fina do topo é a das trocas de página do Turbo, da 37signals, que só a mostra depois de meio
        segundo, e a do NProgress, que diz ter se inspirado no Google, no YouTube e no Medium. A Apple pede a
        porcentagem sempre que der; o Material, do Google, avisa que uma porcentagem inventada engana.
      </p>
    </Block>
  )
}

/* "Onde aplicar", com o que comunica. */
export function Fit({ index }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      title="Onde aplicar"
      lede="Em todo site que responde a um clique. O que muda é quanto espera existe para cuidar."
    >
      <div className={styles.says}>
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

      <ul className={styles.fit}>
        {FIT.map((f) => (
          <li key={f.id} className={styles.fitRow}>
            <span className={styles.fitName}>{f.label}</span>
            <span className={styles.verdict} data-verdict={f.verdict}>
              <span aria-hidden="true">{MARKS[f.verdict]}</span>
              {VERDICTS[f.verdict]}
            </span>
            <span className={styles.text}>{f.why}</span>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* "Quanto custa", cada custo com a palavra que o resume. */
export function Cost({ index }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede="O indicador é barato. Caro é esquecer dele: a pessoa clica duas vezes, paga duas vezes ou desiste."
    >
      <div className={styles.grid4}>
        {COSTS.map((c) => (
          <article key={c.term} className={styles.card}>
            <h3 className={styles.label}>{c.term}</h3>
            <p className={styles.figure}>{c.figure}</p>
            <p className={styles.text}>{c.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* O fim: "O que não é" e "Para ir além". */
export function Closing({ index, lab }) {
  return (
    <Block id="o-que-nao-e" index={index} busy={lab.busy} title="O que não é">
      <div className={styles.grid3}>
        {NOT_THIS.map((n) => (
          <article key={n.term} className={`${styles.card} ${styles.not}`}>
            <h3 className={styles.name}>
              <span className={styles.notMark} aria-hidden="true">
                ✕
              </span>
              {n.term}
            </h3>
            <p className={styles.text}>{n.text}</p>
          </article>
        ))}
      </div>

      <h3 className={styles.subhead}>Para ir além</h3>
      <div className={styles.grid2}>
        <div className={`${styles.card} ${styles.related}`}>
          <RelatedLinks items={RELATED} />
        </div>
        <div className={`${styles.card} ${styles.again}`}>
          <p className={styles.name}>Uma última vez</p>
          <p className={styles.text}>
            Carregue devagar e continue rolando. A porcentagem fica no canto, o título enche e a página segue
            sua.
          </p>
          <button
            type="button"
            className={`${styles.primary} ${styles.push}`}
            onClick={() => lab.loadWith({ wait: 'longa', indicator: 'auto' })}
          >
            Carregar em 15 s
          </button>
        </div>
      </div>
    </Block>
  )
}
