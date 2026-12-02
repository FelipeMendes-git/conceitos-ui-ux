import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import { contrast, fmt, invert } from './color.js'
import { BREAKS, COSTS, MAKERS, PAIRS, RELATED, VERDICTS } from './data.js'
import Switcher from './Switcher.jsx'
import styles from './sections.module.css'

function Block({ id, number, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <p className={styles.number} aria-hidden="true">
        {number}
      </p>
      <h2 id={`${id}-titulo`} className={styles.title}>
        {title}
      </h2>
      {lede && <p className={styles.lede}>{lede}</p>}
      {children}
    </section>
  )
}

/* ---------- 01. Cada cor tem um par ---------- */

const BG = { claro: PAIRS[0].light, escuro: PAIRS[0].dark, invertido: invert(PAIRS[0].light) }
const SURFACE = { claro: PAIRS[1].light, escuro: PAIRS[1].dark, invertido: invert(PAIRS[1].light) }
const COLUMNS = [
  { id: 'claro', name: 'Claro' },
  { id: 'escuro', name: 'Escuro, feito à mão' },
  { id: 'invertido', name: 'Invertido' },
]

/*
 * A amostra de cada papel, pintada com as cores daquele modo e não com as da
 * página: as três colunas aparecem juntas, qualquer que seja o modo.
 */
function Swatch({ pair, column, color }) {
  const bg = BG[column]
  if (pair.kind) {
    // Cartão: liso. Sombra: com a profundidade de cada modo.
    const look = pair.kind === 'shadow' ? column : 'flat'
    return (
      <span className={styles.swatch} style={{ background: bg }} aria-hidden="true">
        <span className={styles.card} data-look={look} style={{ background: SURFACE[column] }} />
      </span>
    )
  }
  if (pair.against) {
    return (
      <span className={styles.swatch} style={{ background: bg, color }} aria-hidden="true">
        <span className={styles.letters}>Aa</span>
      </span>
    )
  }
  return <span className={styles.swatch} style={{ background: color }} aria-hidden="true" />
}

function Cell({ pair, column, active }) {
  const color = pair.light && (column === 'claro' ? pair.light : column === 'escuro' ? pair.dark : invert(pair.light))
  const why = column === 'escuro' ? pair.darkWhy : column === 'invertido' ? pair.invertWhy : null
  const name = COLUMNS.find((c) => c.id === column).name
  return (
    <div className={styles.cell} data-active={active || undefined}>
      <p className={styles.cellMode}>{name}</p>
      <Swatch pair={pair} column={column} color={color} />
      {color && (
        <p className={styles.cellData}>
          <span>{color.toUpperCase()}</span>
          {pair.against && <span className={styles.ratio}>{fmt(contrast(color, BG[column]))} para 1</span>}
        </p>
      )}
      {why && <p className={styles.why}>{why}</p>}
    </div>
  )
}

export function Pairs({ mode }) {
  const active = mode.resolved
  return (
    <Block
      id="pares"
      number="01"
      title="Cada cor tem um par"
      lede="A paleta desta página, papel por papel. A coluna marcada é a do modo que está na tela; o contraste é medido contra o fundo do mesmo modo."
    >
      <div className={styles.pairs}>
        <div className={styles.pairsHead} aria-hidden="true">
          <span />
          {COLUMNS.map((c) => (
            <span key={c.id} data-active={active === c.id || undefined}>
              {c.name}
              {active === c.id && <em className={styles.now}>na tela</em>}
            </span>
          ))}
        </div>
        <ul className={styles.rows}>
          {PAIRS.map((pair) => (
            <li key={pair.role} className={styles.row}>
              <h3 className={styles.role}>{pair.role}</h3>
              {COLUMNS.map((c) => (
                <Cell key={c.id} pair={pair} column={c.id} active={active === c.id} />
              ))}
            </li>
          ))}
        </ul>
      </div>
    </Block>
  )
}

/* ---------- 02. Inverter não é ter modo escuro ---------- */
export function Invert({ mode }) {
  const inverted = mode.choice === 'invertido'
  return (
    <Block
      id="inverter"
      number="02"
      title="Inverter não é ter modo escuro"
      lede="O atalho é virar cada cor do avesso, como faz o “inverter cores” do celular. Veja esta página assim e procure quatro estragos."
    >
      <button
        type="button"
        className={styles.invertButton}
        aria-pressed={inverted}
        onClick={() => mode.choose(inverted ? mode.beforeInvert : 'invertido')}
      >
        {inverted ? 'Desfazer a inversão' : 'Inverter esta página'}
      </button>
      <ol className={styles.breaks}>
        {BREAKS.map((b) => (
          <li key={b.title}>
            <h3>{b.title}</h3>
            <p>{b.text}</p>
          </li>
        ))}
      </ol>
    </Block>
  )
}

/* ---------- 03. Três escolhas e uma memória ---------- */
export function Choice({ mode }) {
  const system = mode.systemDark ? 'escuro' : 'claro'
  const saved = mode.choice === 'claro' || mode.choice === 'escuro' ? mode.choice : 'automático'
  return (
    <Block
      id="escolha"
      number="03"
      title="Três escolhas e uma memória"
      lede="O seletor desta página segue quatro regras que valem para qualquer site."
    >
      <ol className={styles.rules}>
        <li>
          <h3>Comece pelo aparelho</h3>
          <p>
            Na primeira visita, siga o que o celular ou o computador pede. O seu está pedindo{' '}
            <strong>modo {system}</strong> agora.
          </p>
        </li>
        <li>
          <h3>Três opções, não duas</h3>
          <p>Claro, escuro e automático. Um botão de duas posições não tem como voltar a seguir o aparelho.</p>
        </li>
        <li>
          <h3>Lembre a escolha</h3>
          <p>
            Esta página guarda a sua neste navegador. Agora está guardado: <strong>{saved}</strong>.
          </p>
        </li>
        <li>
          <h3>Sem clarão</h3>
          <p>
            O modo entra antes de a página aparecer. Senão, ela surge clara por um instante e só depois escurece, o
            que à noite incomoda.
          </p>
        </li>
      </ol>
      <Switcher mode={mode} label="Modo da página, de novo" />
    </Block>
  )
}

/* ---------- 04. Onde vale ter os dois ---------- */
export function Fit() {
  return (
    <Block
      id="onde"
      number="04"
      title="Onde vale ter os dois"
      lede="Quanto mais tempo a pessoa passa no site, e quanto mais à noite, mais o segundo modo se paga."
    >
      <VerdictTable verdicts={VERDICTS} className={styles.verdicts} />
    </Block>
  )
}

/* ---------- 05. O que comunica e quanto custa ---------- */
export function Cost() {
  return (
    <Block
      id="custo"
      number="05"
      title="O que comunica e quanto custa"
      lede="Ter os dois modos diz ao visitante que o site o respeita: ele lê como já escolheu ler no aparelho. Um site que acende branco às onze da noite diz o contrário."
    >
      <dl className={styles.costs}>
        {COSTS.map((c) => (
          <div key={c.label} className={styles.cost}>
            <dt>{c.label}</dt>
            <dd>
              <span className={styles.costValue}>{c.value}</span>
              {c.note}
            </dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}

/* ---------- 06. Quem faz bem ---------- */
export function Makers() {
  return (
    <Block id="quem-faz" number="06" title="Quem faz bem">
      <ul className={styles.makers}>
        {MAKERS.map((m) => (
          <li key={m.name}>
            <h3>{m.name}</h3>
            <p>{m.fact}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* ---------- Para ir além ---------- */
export function Closing() {
  return (
    <Block id="ir-alem" number="07" title="Para ir além">
      <RelatedLinks items={RELATED} className={styles.related} />
    </Block>
  )
}
