import { concepts } from '../../../app/catalog.js'
import { isReady } from '../../../app/pages.js'
import { Link } from '../../../app/router.jsx'
import { SITE_TYPES, VERDICTS } from '../../../shared/siteTypes.js'
import { BRANCHES, CHANGES, COSTS, ERAS, FIT, SAYS, STAYS, SWING } from './data.js'
import skin from './parts/skin.module.css'
import styles from './sections.module.css'

// O veredito com símbolo e palavra, nunca só cor.
const MARKS = { ok: '●', warn: '▲', avoid: '✕' }

/* Uma seção: o número na letra da régua, o título na letra da época. */
function Block({ id, index, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <div className={styles.blockHead}>
        <span className={styles.number} aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        <h2 id={`${id}-titulo`} className={`${skin.head} ${styles.title}`}>
          {title}
        </h2>
        {lede && <p className={styles.lede}>{lede}</p>}
      </div>
      {children}
    </section>
  )
}

/* ---------- 1. O pêndulo ---------- */

// O gráfico: anos de 2006 a 2026 na horizontal; na vertical, o quanto o
// estilo imita objetos (relevo, brilho, textura). As coordenadas vão de 0 a
// 100 nos dois sentidos: o desenho estica para caber na largura, e os pontos
// e os textos, em HTML por cima, ficam sempre do mesmo tamanho.
const X0 = 3
const X1 = 97
const Y0 = 88 // "assume a tela"
const Y1 = 16 // "imita objetos"
const TICKS = [2006, 2010, 2014, 2018, 2022, 2026]
const x = (year) => X0 + ((year - 2006) / 20) * (X1 - X0)
const y = (depth) => Y0 - depth * (Y0 - Y1)
const POINTS = ERAS.map((e) => [x(e.year), y(e.depth)])

// Uma curva suave que passa por todos os pontos sem passar do ponto: a
// inclinação em cada parada é limitada (interpolação monotônica), para que o
// desenho nunca suba ou desça além do que os estilos sobem ou descem.
function smoothPath(points) {
  const n = points.length
  const dx = points.slice(1).map((p, i) => p[0] - points[i][0])
  const slope = points.slice(1).map((p, i) => (p[1] - points[i][1]) / dx[i])
  const t = points.map((_, i) => {
    if (i === 0) return slope[0]
    if (i === n - 1) return slope[n - 2]
    const a = slope[i - 1]
    const b = slope[i]
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b)
  })
  let d = `M ${points[0][0]} ${points[0][1]}`
  for (let i = 0; i < n - 1; i++) {
    const [x0, y0] = points[i]
    const [x1, y1] = points[i + 1]
    const h = dx[i] / 3
    d += ` C ${(x0 + h).toFixed(1)} ${(y0 + t[i] * h).toFixed(1)}, ${(x1 - h).toFixed(1)} ${(y1 - t[i + 1] * h).toFixed(1)}, ${x1.toFixed(1)} ${y1.toFixed(1)}`
  }
  return d
}
const CURVE = smoothPath(POINTS)

export function Pendulum({ index, lab }) {
  const [cx, cy] = POINTS[lab.index]
  // O rótulo da época atual não pode sair do desenho nas pontas.
  const side = cx < 22 ? 'start' : cx > 78 ? 'end' : 'middle'

  return (
    <Block
      id="pendulo"
      index={index}
      title="Um pêndulo, não uma escada"
      lede="Vista de longe, a linha não avança numa direção só. Ela balança entre imitar objetos e assumir que é tela, e cada volta corrige o exagero da anterior."
    >
      <figure className={`${skin.card} ${styles.chart}`}>
        <p className={styles.axisTop}>Imita objetos: relevo, brilho, textura</p>
        <div className={styles.plot} aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={styles.svg}>
            {[Y1, (Y0 + Y1) / 2, Y0].map((gy) => (
              <line key={gy} x1={X0} x2={X1} y1={gy} y2={gy} className={styles.grid} />
            ))}
            <path d={CURVE} className={styles.curve} />
          </svg>

          {ERAS.map((e, i) => (
            <span
              key={e.era}
              className={styles.point}
              data-current={i === lab.index}
              style={{ left: `${POINTS[i][0]}%`, top: `${POINTS[i][1]}%` }}
              onClick={() => lab.choose(i)}
            />
          ))}

          <span className={styles.label} data-side={side} style={{ left: `${cx}%`, top: `${cy}%` }}>
            {lab.era.name}, {lab.era.year}
          </span>

          {TICKS.map((yr) => (
            <span key={yr} className={styles.tick} style={{ left: `${x(yr)}%` }}>
              {yr}
            </span>
          ))}
        </div>
        <p className={styles.axisBottom}>Assume a tela: cor chapada, nada de sombra</p>
        <figcaption className="sr-only">
          De 2007 a 2025, os estilos sobem e descem entre imitar objetos e assumir a tela: o esqueumorfismo no alto,
          o flat no chão, e depois uma subida aos poucos com o Material, o neumorfismo e o vidro, uma descida com o
          neobrutalismo e uma nova subida com o Liquid Glass.
        </figcaption>
      </figure>

      <ul className={styles.swing}>
        {SWING.map((s) => (
          <li key={s.name}>
            <h3 className={`${skin.head} ${styles.name}`}>{s.name}</h3>
            <p className={styles.text}>{s.text}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* ---------- 2. O mesmo botão nas sete épocas ---------- */

export function SameButton({ index, lab }) {
  return (
    <Block
      id="mesmo-botao"
      index={index}
      title="O mesmo botão, sete vezes"
      lede="Cada amostra veste uma época: um botão, um interruptor e uma busca. Toque numa delas para vestir a página inteira."
    >
      <div className={styles.samples}>
        {ERAS.map((e, i) => (
          <button
            key={e.era}
            type="button"
            data-lt-era={e.era}
            className={styles.sample}
            aria-pressed={i === lab.index}
            onClick={() => lab.choose(i)}
          >
            <span className={styles.sampleYear}>{e.year}</span>
            <span className={`${skin.head} ${styles.sampleName}`}>{e.name}</span>
            <span className={styles.sampleParts} aria-hidden="true">
              <span className={skin.button}>Começar</span>
              <span className={styles.sampleRow}>
                <span className={skin.toggle} />
                <span className={`${skin.field} ${styles.sampleField}`}>Buscar</span>
              </span>
            </span>
          </button>
        ))}
      </div>

      <div className={styles.changes}>
        <div className={skin.card}>
          <h3 className={`${skin.head} ${styles.name}`}>Muda a cada época</h3>
          <ul className={styles.tags}>
            {CHANGES.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div className={skin.card}>
          <h3 className={`${skin.head} ${styles.name}`}>Atravessa todas</h3>
          <ul className={styles.tags}>
            {STAYS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <p className={styles.moral}>
          O estilo é a pele do site. Lugar, texto e ordem atravessam as sete épocas, e é por isso que esta página
          troca de estilo sem mudar uma palavra.
        </p>
      </div>
    </Block>
  )
}

/* ---------- 3. Galhos e raízes ---------- */

function StyleLink({ to }) {
  const c = concepts.find((item) => item.key === to)
  if (!c) return null
  return isReady(c.key) ? (
    <Link to={c.path} className={styles.link}>
      {c.title}
    </Link>
  ) : (
    <span className={styles.link}>
      {c.title} <span className={styles.soon}>em breve</span>
    </span>
  )
}

export function Branches({ index }) {
  return (
    <Block
      id="galhos"
      index={index}
      title="Galhos e raízes"
      lede="Nem todo estilo muda a direção do pêndulo. Alguns nascem ao lado de uma parada, outros voltam de outra década, e há os que nunca entram na onda."
    >
      <div className={styles.branches}>
        {BRANCHES.map((b) => (
          <div key={b.group} className={`${skin.card} ${styles.branch}`}>
            <h3 className={`${skin.head} ${styles.name}`}>{b.group}</h3>
            <ul>
              {b.items.map((it) => (
                <li key={it.to} className={styles.branchItem}>
                  <span className={styles.branchYear}>{it.year}</span>
                  <StyleLink to={it.to} />
                  <span className={styles.text}>{it.text}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Block>
  )
}

/* ---------- 4. Seguir a onda ou ficar na base ---------- */

export function Wave({ index }) {
  return (
    <Block
      id="onda-ou-base"
      index={index}
      title="Seguir a onda ou ficar na base"
      lede="Escolher um estilo é escolher uma época, e a época também comunica. Abaixo, o veredito é para seguir a onda do momento."
    >
      <ul className={styles.says}>
        <li>{SAYS.new}</li>
        <li>{SAYS.old}</li>
        <li>{SAYS.base}</li>
      </ul>

      <ul className={styles.verdicts}>
        {FIT.map((f) => (
          <li key={f.id} className={`${skin.card} ${styles.verdict}`}>
            <h3 className={`${skin.head} ${styles.name}`}>{SITE_TYPES.find((t) => t.id === f.id).label}</h3>
            <p className={styles.fit}>
              <span aria-hidden="true">{MARKS[f.verdict]}</span> {VERDICTS[f.verdict]}
            </p>
            <p className={styles.text}>{f.why}</p>
          </li>
        ))}
      </ul>

      <div className={styles.costs}>
        <h3 className={`${skin.head} ${styles.costsTitle}`}>Quanto custa</h3>
        {COSTS.map((c) => (
          <article key={c.term} className={styles.cost}>
            <p className={styles.costTerm}>{c.term}</p>
            <p className={`${skin.head} ${styles.figure}`}>{c.figure}</p>
            <p className={styles.text}>{c.text}</p>
          </article>
        ))}
      </div>
    </Block>
  )
}
