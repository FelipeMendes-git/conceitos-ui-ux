import { Link } from '../../../app/router.jsx'
import { SITE_TYPES, VERDICTS } from '../../../shared/siteTypes.js'
import { COSTS, FIT, MILESTONES, MOMENTS, RELATED, SHEETS, STYLES, TIMES, findStyle } from './data.js'
import { Glyph } from './Turner.jsx'
import styles from './sheets.module.css'

/*
 * As cinco folhas. Cada uma abre com o fólio: o número grande, que sobe
 * para dentro do quadro quando a folha chega, e o título, que é o mesmo
 * texto do link que trouxe até aqui (no elemento compartilhado, é ele que
 * viaja). Ao lado, a pilha das cinco folhas, com a atual na frente.
 *
 * Tudo que entra numa folha nova sobe em cascata (--i é a ordem).
 */

function Stack({ sheet }) {
  return (
    <span className={styles.stack} aria-hidden="true">
      {SHEETS.map((s, i) => (
        <span key={s.id} data-folha={i + 1} style={{ '--d': (i - sheet + SHEETS.length) % SHEETS.length }} />
      ))}
    </span>
  )
}

function Folio({ sheet, lede, children }) {
  const n = String(sheet + 1).padStart(2, '0')
  return (
    <header className={styles.folio}>
      <Stack sheet={sheet} />
      <p className={styles.number} aria-hidden="true">
        <span className={styles.numberRoll}>{n}</span>
        <span className={styles.numberOf}>/05</span>
      </p>
      {children}
      <h2 id={`folha-${sheet + 1}-titulo`} className={styles.title} tabIndex={-1}>
        <span>{SHEETS[sheet].title}</span>
      </h2>
      {lede && (
        <p className={styles.lede} style={{ '--i': 2 }}>
          {lede}
        </p>
      )}
    </header>
  )
}

/* Folha 1 · Abertura e anatomia: saída, ponte e entrada. */
function Times() {
  return (
    <>
      <Folio
        sheet={0}
        lede="É o que acontece entre o clique e a página nova. Esta tela tem cinco folhas: lá embaixo, escolha como virar de uma para a outra e veja a troca na tela inteira."
      >
        <p className={styles.display} aria-hidden="true">
          {['Transições', 'entre', 'páginas'].map((word, i) => (
            <span key={word} style={{ '--i': i }}>
              {word}
            </span>
          ))}
        </p>
      </Folio>

      <ol className={styles.times}>
        {TIMES.map((t, i) => (
          <li key={t.name} className={styles.time} style={{ '--i': i + 3 }}>
            <span className={styles.timeBar} aria-hidden="true" />
            <h3 className={styles.timeName}>{t.name}</h3>
            <p className={styles.timeMeta}>{t.time}</p>
            <p>{t.text}</p>
          </li>
        ))}
      </ol>

      <div className={styles.still} style={{ '--i': 6 }}>
        <h3 className={styles.stillTitle}>O que não se mexe</h3>
        <p>
          O que é igual nas duas páginas fica parado. Aqui, o menu ao lado não se move em nenhuma troca: é ele que diz à
          pessoa que ela continua no mesmo site. E tudo cabe em menos de meio segundo; o Nielsen Norman Group recomenda de
          100 a 500 ms e lembra que o erro comum é demorar demais.
        </p>
      </div>
    </>
  )
}

/* Folha 2 · Os cinco jeitos, o que cada um comunica e onde se vê. */
function Ways({ style }) {
  return (
    <>
      <Folio
        sheet={1}
        lede="Cada jeito de trocar diz uma coisa sobre a relação entre as duas páginas. O escolhido no pé da folha aparece marcado."
      />
      <ul className={styles.ways}>
        {STYLES.map((s, i) => (
          <li key={s.id} className={styles.way} style={{ '--i': i + 3 }} data-chosen={s.id === style || undefined}>
            <Glyph kind={s.id} className={styles.wayGlyph} />
            <h3 className={styles.wayName}>
              {s.name}
              {s.id === style && <span className={styles.chosen}>escolhido</span>}
            </h3>
            <p className={styles.wayTells}>{s.tells}</p>
            <p className={styles.waySeen}>
              <span className={styles.tag}>Onde se vê</span> {s.seen}
            </p>
          </li>
        ))}
      </ul>
    </>
  )
}

/* Folha 3 · Em que parte de um site entra cada jeito, e quatro marcos. */
function Site({ style, onStyle }) {
  return (
    <>
      <Folio
        sheet={2}
        lede="Num site, a troca muda conforme o momento. Escolha um jeito por aqui e vire a página para sentir."
      />
      <ul className={styles.moments}>
        {MOMENTS.map((m, i) => {
          const s = findStyle(m.style)
          return (
            <li key={m.name} className={styles.moment} style={{ '--i': i + 3 }}>
              <h3 className={styles.momentName}>{m.name}</h3>
              <p className={styles.momentText}>{m.text}</p>
              <button
                type="button"
                className={styles.use}
                aria-pressed={style === s.id}
                onClick={() => onStyle(s.id)}
              >
                <Glyph kind={s.id} className={styles.useGlyph} />
                {s.name}
              </button>
            </li>
          )
        })}
      </ul>

      <h3 className={styles.subhead} style={{ '--i': 8 }}>
        Na web
      </h3>
      <ol className={styles.milestones}>
        {MILESTONES.map((m, i) => (
          <li key={m.year} className={styles.milestone} style={{ '--i': i + 9 }}>
            <span className={styles.year}>{m.year}</span>
            <p>{m.text}</p>
          </li>
        ))}
      </ol>
    </>
  )
}

const VERDICT_FILL = { ok: 3, warn: 2, avoid: 0 }

/* Folha 4 · Os seis tipos de site de todas as telas. */
function Fit() {
  return (
    <>
      <Folio
        sheet={3}
        lede="Quanto mais a pessoa troca de página para trabalhar, mais curta e discreta a troca. Quanto mais a visita é passeio, mais ela pode aparecer."
      />
      <ul className={styles.fit}>
        {SITE_TYPES.map((type, i) => {
          const v = FIT[type.id]
          return (
            <li key={type.id} className={styles.fitItem} data-verdict={v.verdict} style={{ '--i': i + 3 }}>
              <h3 className={styles.fitType}>{type.label}</h3>
              <p className={styles.fitVerdict}>
                <span className={styles.meter} aria-hidden="true">
                  {[1, 2, 3].map((n) => (
                    <span key={n} data-on={n <= VERDICT_FILL[v.verdict] || undefined} />
                  ))}
                </span>
                {VERDICTS[v.verdict]}
              </p>
              <p className={styles.fitWhy}>{v.why}</p>
            </li>
          )
        })}
      </ul>
    </>
  )
}

/* Folha 5 · Quanto custa e para ir além. */
function Cost({ weight }) {
  return (
    <>
      <Folio
        sheet={4}
        lede="Barata de fazer, cara se atrasa a página. A troca cobra de quem tem pressa e de quem enjoa."
      />
      <dl className={styles.costs}>
        {COSTS.map((c, i) => (
          <div key={c.term} className={styles.cost} style={{ '--i': i + 3 }}>
            <dt>{c.term}</dt>
            <dd>
              <strong className={styles.figure}>{c.figureKey === 'weight' ? weight : c.figure}</strong> {c.text}
            </dd>
          </div>
        ))}
      </dl>

      <h3 className={styles.subhead} style={{ '--i': 9 }}>
        Para ir além
      </h3>
      <ul className={styles.related}>
        {RELATED.map((r, i) => (
          <li key={r.to} style={{ '--i': i + 10 }}>
            <Link to={r.to} className={styles.relatedLink}>
              <span className={styles.relatedTitle}>{r.title}</span>
              <span>{r.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}

export default function Sheet({ sheet, style, onStyle, weight }) {
  switch (sheet) {
    case 0:
      return <Times />
    case 1:
      return <Ways style={style} />
    case 2:
      return <Site style={style} onStyle={onStyle} />
    case 3:
      return <Fit />
    default:
      return <Cost weight={weight} />
  }
}
