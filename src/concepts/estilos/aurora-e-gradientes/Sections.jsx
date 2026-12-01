import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { SITE_TYPES, VERDICTS } from '../../../shared/siteTypes.js'
import { formatRatio, measure, worstBare } from './contrast.js'
import {
  CASES,
  COSTS,
  FIT,
  FIT_WORDS,
  INTENSITY,
  LAYERS,
  MILESTONES,
  NOT_THIS,
  ORIGIN,
  PALETTES,
  RELATED,
  SAYS,
  SITE_PIECES,
} from './data.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }
const MIN = 4.5

/* 1. "Cinco camadas": a página desmontada. Cada interruptor tira uma camada
   do céu desta página, e a amostra ao lado mostra a camada sozinha. */
export function Layers({ index, aurora }) {
  return (
    <Block
      id="camadas"
      index={index}
      title="Cinco camadas"
      lede="Toda aurora é feita das mesmas cinco camadas, de baixo para cima. Desligue uma por vez e veja o que ela fazia nesta página."
    >
      <ol className={styles.layers}>
        {LAYERS.map((l, i) => {
          const on = aurora.layers[l.id]
          return (
            <li key={l.id} className={styles.layer} data-on={on}>
              <span className={styles.sample} data-layer={l.id} aria-hidden="true">
                <span />
              </span>
              <div className={styles.layerText}>
                <h3 className={styles.name}>
                  <span className={styles.step} aria-hidden="true">
                    {i + 1}
                  </span>
                  {l.name}
                </h3>
                <p className={styles.text}>{on ? l.text : l.off}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={on}
                aria-label={l.name}
                className={styles.switch}
                onClick={() => aurora.toggleLayer(l.id)}
              >
                <span className={styles.switchWord} aria-hidden="true">
                  {on ? 'Ligada' : 'Desligada'}
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </Block>
  )
}

/* 2. "O texto fica fora da luz": o contraste do texto sobre o ponto mais
   claro de cada cor da aurora atual, sem véu e com véu. Calculado na hora. */
export function Reading({ index, aurora }) {
  const base = aurora.layers.base ? 'noite' : 'dia'
  const amount = aurora.layers.manchas ? aurora.amount : 0
  const rows = measure(aurora.colors, amount, base)
  const palette = PALETTES.find((p) => p.id === aurora.palette).name

  return (
    <Block
      id="leitura"
      index={index}
      title="O texto fica fora da luz"
      lede="As regras de acessibilidade pedem 4,5 para 1 entre texto e fundo. Numa aurora, a conta vale no ponto mais claro, não na média. Aqui está a desta página, agora."
    >
      <p className={styles.now}>
        Aurora {palette}, intensidade {INTENSITY[aurora.intensity].word}
        {aurora.layers.manchas ? '' : ', sem manchas'}, base {base === 'noite' ? 'escura' : 'clara'}.
      </p>
      <div className={styles.strips}>
        {rows.map((r, i) => (
          <figure key={i} className={styles.strip}>
            <Sample color={r.peak} where="Direto na luz" value={r.bare} />
            <Sample color={r.veiled} where="Com o véu" value={r.withVeil} />
            <figcaption className="sr-only">
              Cor {i + 1}: texto direto na luz, {formatRatio(r.bare)}; com o véu, {formatRatio(r.withVeil)}.
            </figcaption>
          </figure>
        ))}
      </div>
      <p className={styles.footnote}>
        Por isso esta página nunca põe um parágrafo sobre a luz. Ela fica nas margens e no título; o véu escurece a
        coluna de leitura. Desligue o véu lá em cima e compare.
      </p>
    </Block>
  )
}

/* Uma amostra: o texto desta página sobre uma cor, e a medida embaixo, já
   sobre o escuro (a medida tem que ser lida mesmo quando a amostra reprova). */
function Sample({ color, where, value }) {
  const pass = value >= MIN
  return (
    <div className={styles.sampleItem} aria-hidden="true">
      <div className={styles.sampleBox} style={{ '--tone': color }}>
        <span className={styles.aa}>Aa</span>
      </div>
      <p className={styles.where}>{where}</p>
      <p className={styles.verdictLine}>
        <span className={styles.ratio}>{formatRatio(value)}</span>
        <span className={styles.pass} data-pass={pass}>
          {pass ? '● passa' : '✕ reprova'}
        </span>
      </p>
    </div>
  )
}

/* 3. "Num site de verdade": cada parte de um site, se a aurora entra, e onde
   isso está nesta página. */
export function Site({ index }) {
  return (
    <Block
      id="num-site"
      index={index}
      title="Num site de verdade"
      lede="A aurora entra onde o site quer criar clima ou chamar o olho, e sai de onde a pessoa lê, compara ou digita."
    >
      <ul className={styles.pieces}>
        {SITE_PIECES.map((p) => (
          <li key={p.name} className={styles.piece} data-fit={p.fit}>
            <p className={styles.fit}>{FIT_WORDS[p.fit]}</p>
            <h3 className={styles.name}>{p.name}</h3>
            <p className={styles.text}>{p.how}</p>
            <p className={styles.here}>
              <span>Nesta página</span> {p.here}
            </p>
          </li>
        ))}
      </ul>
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
          <li key={f.id} className={styles.verdict} data-verdict={f.verdict}>
            <h3 className={styles.name}>{SITE_TYPES.find((t) => t.id === f.id).label}</h3>
            <p className={styles.mark}>
              <span aria-hidden="true">{MARKS[f.verdict]}</span> {VERDICTS[f.verdict]}
            </p>
            <p className={styles.text}>{f.why}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* 5. "Quanto custa": quatro números, cada um com um halo de luz atrás. */
export function Cost({ index, weight }) {
  const figures = { weight, worst: formatRatio(worstBare(PALETTES)) }
  return (
    <Block
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede="Pintar a luz é barato. O que custa é o movimento, a leitura e a semelhança com todo mundo."
    >
      <div className={styles.costs}>
        {COSTS.map((c) => (
          <article key={c.term} className={styles.cost}>
            <h3 className={styles.label}>{c.term}</h3>
            <p className={styles.figure}>{c.figureKey ? figures[c.figureKey] : c.figure}</p>
            <p className={styles.text}>{c.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}

/* 6. "Quem usa e de onde veio": três casos medidos por nós, quatro marcos,
   o que não é e para ir além. */
export function Who({ index }) {
  return (
    <Block id="quem-usa" index={index} title="Quem usa e de onde veio" lede={ORIGIN}>
      <h3 className={styles.subhead}>Medido por nós, em 1º de dezembro de 2026</h3>
      <ul className={styles.cases}>
        {CASES.map((c) => (
          <li key={c.name} className={styles.case}>
            <p className={styles.caseFigure}>{c.figure}</p>
            <h4 className={styles.name}>{c.name}</h4>
            <p className={styles.text}>{c.text}</p>
          </li>
        ))}
      </ul>

      <ol className={styles.timeline}>
        {MILESTONES.map((m) => (
          <li key={m.year} className={styles.milestone}>
            <span className={styles.year}>{m.year}</span>
            <p className={styles.text}>{m.text}</p>
          </li>
        ))}
      </ol>

      <div className={styles.closing}>
        <div>
          <h3 className={styles.subhead}>O que não é</h3>
          <ul className={styles.nots}>
            {NOT_THIS.map((n) => (
              <li key={n.term}>
                <p className={styles.name}>{n.term}</p>
                <p className={styles.text}>{n.text}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className={styles.subhead}>Para ir além</h3>
          <RelatedLinks items={RELATED} className={styles.related} />
        </div>
      </div>
    </Block>
  )
}
