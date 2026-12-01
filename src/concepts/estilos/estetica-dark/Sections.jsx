import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { SITE_TYPES, VERDICTS } from '../../../shared/siteTypes.js'
import {
  COSTS,
  FIT,
  GROUNDS,
  MILESTONES,
  NOT_THIS,
  ORIGIN,
  READING,
  RELATED,
  SAYS,
  SITES,
  STEPS,
  TUNINGS,
  ratio,
} from './data.js'
import styles from './sections.module.css'

// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }

/* Uma seção: número discreto, título em serifada e uma frase curta. */
function Block({ id, index, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <div className={styles.head}>
        <span className={styles.number} aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        <h2 id={`${id}-titulo`} className={styles.title}>
          {title}
        </h2>
        {lede && <p className={styles.lede}>{lede}</p>}
      </div>
      {children}
    </section>
  )
}

/* Passa ou reprova, com símbolo e palavra. */
function Verdict({ value, min, bare = false }) {
  const pass = value >= min
  return (
    <span className={styles.pass} data-pass={pass}>
      <span aria-hidden="true">{pass ? '●' : '✕'}</span> {bare ? '' : `${ratio(value)}, `}
      {pass ? 'passa' : 'reprova'}
    </span>
  )
}

/* 1. "Quatro ajustes": cada um com o valor que a página está usando agora, e a
   escada com os quatro degraus de superfície desta página. */
export function Tunings({ index, lab }) {
  const p = lab.palette
  const now = {
    fundo: <span className={styles.now}>{GROUNDS.find((g) => g.id === lab.ground).name}</span>,
    texto: <Verdict value={p.inkRatio} min={4.5} />,
    destaque: <Verdict value={p.accentRatio} min={4.5} />,
    camadas: (
      <span className={styles.now}>
        {lab.layers === 'claridade' ? 'Por claridade' : 'Por sombra: os degraus somem'}
      </span>
    ),
  }

  return (
    <Block
      id="quatro-ajustes"
      index={index}
      title="Quatro ajustes, não uma inversão"
      lede="Escuro bom não é preto com letra branca. São quatro decisões, e cada uma está valendo nesta página agora."
    >
      <div className={styles.tunings}>
        {TUNINGS.map((t) => (
          <article key={t.id} className={styles.tuning}>
            <h3 className={styles.name}>{t.name}</h3>
            <p className={styles.text}>{t.text}</p>
            <p className={styles.nowLine}>
              <span className={styles.nowLabel}>Nesta página</span>
              {now[t.id]}
            </p>
          </article>
        ))}
      </div>

      <figure className={styles.stairs}>
        <figcaption className={styles.stairsCaption}>
          Os quatro degraus desta página. Quanto mais perto de quem olha, mais claro.
        </figcaption>
        <ol className={styles.steps}>
          {STEPS.map((s, i) => (
            <li key={s.id} className={styles.step} style={{ '--i': i, background: i === 0 ? 'var(--dk-ground)' : `var(--dk-s${i})` }}>
              <span className={styles.stepName}>{s.name}</span>
            </li>
          ))}
        </ol>
      </figure>
    </Block>
  )
}

/* 2. "Nos sites de verdade": cada placa é pintada com o fundo e o texto
   medidos num site real. */
export function Sites({ index }) {
  return (
    <Block
      id="nos-sites"
      index={index}
      title="Oito pretos de verdade"
      lede="Medimos a primeira tela de oito sites escuros. Cada placa tem o fundo e a cor de texto que eles usam."
    >
      <ul className={styles.mural}>
        {SITES.map((s) => (
          <li key={s.name} className={styles.plate} style={{ background: s.ground, color: s.ink }}>
            <span className={styles.plateName}>{s.name}</span>
            <span className={styles.plateKind}>{s.kind}</span>
            <span className={styles.plateRatio}>texto a {ratio(s.ratio)}</span>
          </li>
        ))}
      </ul>
      <p className={styles.note}>
        Os streamings, Netflix e Globoplay, usam preto total e branco puro: quem brilha ali é o filme. A Linear,
        ferramenta de trabalho de horas seguidas, é a única das oito que alivia também o branco. No mesmo dia, Vercel e
        Cursor, que já foram símbolos do escuro, estavam com a página inicial clara.
      </p>
    </Block>
  )
}

/* 3. "O preço é a leitura": o contraste desta página, ao vivo, e os três
   cuidados de leitura. */
export function Reading({ index, lab }) {
  const p = lab.palette
  return (
    <Block
      id="leitura"
      index={index}
      title="O preço é a leitura"
      lede="O mínimo para texto é 4,5 para 1, no claro e no escuro. Aqui, o problema raramente é pouco contraste no preto: é contraste demais ou cinza de menos."
    >
      <div className={styles.reading}>
        <dl className={styles.gauges}>
          <div>
            <dt>Texto desta página</dt>
            <dd>
              <span className={styles.big}>{ratio(p.inkRatio)}</span>
              <Verdict value={p.inkRatio} min={4.5} bare />
            </dd>
          </div>
          <div>
            <dt>Texto de apoio</dt>
            <dd>
              <span className={styles.big}>{ratio(p.mutedRatio)}</span>
              <Verdict value={p.mutedRatio} min={4.5} bare />
            </dd>
          </div>
        </dl>
        <ul className={styles.cares}>
          {READING.map((r) => (
            <li key={r.term}>
              <h3 className={styles.name}>{r.term}</h3>
              <p className={styles.text}>{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}

/* 4. "O que comunica e onde aplicar". */
export function Fit({ index }) {
  return (
    <Block id="onde-aplicar" index={index} title="O que comunica e onde aplicar">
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

      <ul className={styles.verdicts}>
        {FIT.map((f) => (
          <li key={f.id} className={styles.verdict}>
            <h3 className={styles.name}>{SITE_TYPES.find((t) => t.id === f.id).label}</h3>
            <p className={styles.fit} data-verdict={f.verdict}>
              <span aria-hidden="true">{MARKS[f.verdict]}</span> {VERDICTS[f.verdict]}
            </p>
            <p className={styles.text}>{f.why}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* 5. "Quanto custa": quatro números, o último é o peso desta página. */
export function Cost({ index, weight }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede="Um site só escuro é barato. Caro é manter os dois temas, e prometer economia que não existe."
    >
      <ul className={styles.costs}>
        {COSTS.map((c) => (
          <li key={c.term} className={styles.cost}>
            <span className={styles.figure}>{c.figure}</span>
            <h3 className={styles.name}>{c.term}</h3>
            <p className={styles.text}>{c.text}</p>
          </li>
        ))}
        <li className={styles.cost}>
          <span className={styles.figure}>{weight}</span>
          <h3 className={styles.name}>O peso desta página</h3>
          <p className={styles.text}>O escuro não pesa nada: são as mesmas cores, trocadas. O que pesa são as letras.</p>
        </li>
      </ul>
    </Block>
  )
}

/* 6. "De onde veio", o que não é e para ir além. */
export function Origin({ index }) {
  return (
    <Block id="de-onde-veio" index={index} title="De onde veio" lede={ORIGIN}>
      <ol className={styles.milestones}>
        {MILESTONES.map((m, i) => (
          <li key={i} className={styles.milestone}>
            <span className={styles.year}>{m.year}</span>
            <p className={styles.text}>{m.text}</p>
          </li>
        ))}
      </ol>

      <div className={styles.closing}>
        <div>
          <h3 className={styles.label}>O que não é</h3>
          <ul className={styles.notThis}>
            {NOT_THIS.map((n) => (
              <li key={n.term} className={styles.text}>
                <strong>{n.term}</strong> {n.text}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className={styles.label}>Para ir além</h3>
          <RelatedLinks items={RELATED} className={styles.related} />
        </div>
      </div>
    </Block>
  )
}
