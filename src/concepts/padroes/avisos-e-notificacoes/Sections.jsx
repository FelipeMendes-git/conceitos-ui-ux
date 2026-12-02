import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { VERDICTS } from '../../../shared/siteTypes.js'
import { COSTS, FIT, KINDS, NOT_THIS, ORIGIN, PARTS, RELATED, SAYS, SHOWN, TIMED, TIMES, WORLD } from './data.js'
import Alert, { Pin } from './parts/Alert.jsx'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }

/* "Os quatro avisos". Cada cartão faz a página dar aquele aviso nela mesma. */
export function Kinds({ index, nn }) {
  const show = {
    toast: () => nn.toast(SHOWN.toast),
    banner: () => nn.showBanner(SHOWN.banner),
    inline: () => nn.showInline(SHOWN.inline),
    badge: () => nn.bumpBadge(),
  }

  return (
    <Block
      id="os-quatro-avisos"
      index={index}
      title="Os quatro avisos"
      lede="O tipo depende do alcance do recado: uma ação, um trecho ou o site todo."
      nn={nn}
    >
      <div className={styles.grid4}>
        {KINDS.map((k) => (
          <article key={k.id} className={styles.card} data-kind={k.id}>
            <p className={styles.tag}>{k.also}</p>
            <h3 className={styles.name}>
              {k.name}
              {k.id === 'badge' && nn.badge > 0 && (
                <span className={styles.miniBadge} aria-label={`${nn.badge} no menu`}>
                  {nn.badge > 9 ? '9+' : nn.badge}
                </span>
              )}
            </h3>
            <p className={styles.text}>
              <strong>Onde:</strong> {k.where}
            </p>
            <p className={styles.text}>
              <strong>Para:</strong> {k.when}
            </p>
            <p className={styles.rule}>{k.rule}</p>
            <button type="button" className={styles.try} onClick={show[k.id]}>
              Mostrar nesta página
            </button>
          </article>
        ))}
      </div>

      {nn.inline && (
        <div className={styles.inlineSlot}>
          <Alert variant="inline" {...nn.inline} onClose={nn.closeInline} />
        </div>
      )}
    </Block>
  )
}

/* "As peças e o tempo": o aviso desta página, aberto, e o mesmo aviso solto
   de verdade com três tempos diferentes. */
export function Anatomy({ index, nn }) {
  return (
    <Block
      id="as-pecas"
      index={index}
      title="As peças e o tempo"
      lede="Cinco peças, e a mais perigosa é o tempo: o que some sozinho pode sumir antes de ser lido."
      nn={nn}
    >
      <div className={styles.anatomy}>
        {/* O aviso parado, para ver as peças: os botões dele não respondem. */}
        <div className={styles.specimen} inert>
          <Alert variant="toast" pins tone={TIMED.tone} title={TIMED.title} text={TIMED.text} action={TIMED.action} onClose={() => {}}>
            <span className={styles.frozenTimer} aria-hidden="true">
              <Pin n={5} />
            </span>
          </Alert>
        </div>

        <ol className={styles.parts}>
          {PARTS.map((p) => (
            <li key={p.n}>
              <span className={styles.pinNum} aria-hidden="true">
                {p.n}
              </span>
              <div>
                <h3 className={styles.name}>{p.name}</h3>
                <p className={styles.text}>{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className={styles.times}>
        <p className={styles.timesLabel}>Solte este aviso de verdade, com</p>
        <div className={styles.timesRow}>
          {TIMES.map((t) => (
            <button key={t.id} type="button" className={styles.timeBtn} onClick={() => nn.toast({ ...TIMED, duration: t.duration })}>
              <span className={styles.timeVal}>{t.label}</span>
            </button>
          ))}
        </div>
        <p className={styles.timesNote}>
          Dois segundos não dão para ler duas linhas. Para quem usa leitor de tela ou lê devagar, só o “até fechar”
          funciona. Por isso, o que é crítico nunca vai num aviso que passa.
        </p>
      </div>
    </Block>
  )
}

/* "Onde aplicar", com o que o padrão comunica. */
export function Fit({ index, nn }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      title="Onde aplicar"
      lede="Todo site avisa alguma coisa. O que muda é quanto, e qual dos quatro."
      nn={nn}
    >
      <div className={styles.says}>
        <p className={styles.saysBig}>{SAYS.big}</p>
        <dl className={styles.saysList}>
          <div>
            <dt>O que comunica</dt>
            <dd>{SAYS.trust}</dd>
          </div>
          <div>
            <dt>A marca aparece</dt>
            <dd>{SAYS.brand}</dd>
          </div>
        </dl>
      </div>

      <div className={styles.grid3}>
        {FIT.map((f) => (
          <article key={f.id} className={styles.card}>
            <h3 className={styles.name}>{f.label}</h3>
            <p className={styles.verdict} data-verdict={f.verdict}>
              <span aria-hidden="true">{MARKS[f.verdict]}</span>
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
export function Cost({ index, nn }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede="Pouco para carregar. O caro é decidir a regra de cada aviso, e o preço de errar é a pessoa parar de ler."
      nn={nn}
    >
      <div className={styles.grid4}>
        {COSTS.map((c) => (
          <article key={c.term} className={styles.card}>
            <p className={styles.tag}>{c.term}</p>
            <p className={styles.figure}>{c.figure}</p>
            <p className={styles.text}>{c.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "No mundo real". */
export function World({ index, nn }) {
  return (
    <Block id="no-mundo-real" index={index} title="No mundo real" lede={ORIGIN} nn={nn}>
      <div className={styles.grid4}>
        {WORLD.map((w) => (
          <article key={w.name} className={styles.card}>
            <h3 className={styles.name}>{w.name}</h3>
            <p className={styles.text}>{w.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* "O que não é" e "Para ir além". */
export function Closing({ index, nn }) {
  return (
    <>
      <Block id="o-que-nao-e" index={index} title="O que não é" nn={nn}>
        <div className={styles.grid2}>
          {NOT_THIS.map((n) => (
            <article key={n.term} className={styles.card}>
              <h3 className={styles.name}>{n.term}</h3>
              <p className={styles.text}>{n.text}</p>
            </article>
          ))}
        </div>
      </Block>

      <div className={styles.beyond}>
        <h2 className={styles.subhead}>Para ir além</h2>
        <RelatedLinks items={RELATED} className={styles.related} />
      </div>
    </>
  )
}
