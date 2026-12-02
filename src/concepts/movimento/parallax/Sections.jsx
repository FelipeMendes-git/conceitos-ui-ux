import { Link } from '../../../app/router.jsx'
import { SITE_TYPES, VERDICTS } from '../../../shared/siteTypes.js'
import { CASES, COSTS, DOSE_NAMES, FIT, LAYERS, RELATED, SITE_PARTS, TONES } from './data.js'
import { speedOf, useDepth } from './depth.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

/* Uma pilha de três tiras: cheias conforme a dose (3, 2 ou 0 camadas). */
function Stack({ count, className = '' }) {
  return (
    <span className={`${styles.stack} ${className}`} aria-hidden="true">
      {[3, 2, 1].map((n) => (
        <span key={n} className={styles.strip} data-on={n <= count || undefined} />
      ))}
    </span>
  )
}

/*
 * 01 · Como funciona. As quatro camadas desta página; cada cartão tem uma
 * janela com uma faixa que anda na velocidade da própria camada.
 */
export function Layers({ index }) {
  const { item } = useDepth()
  return (
    <Block
      id="como-funciona"
      index={index}
      title="Quatro camadas, quatro velocidades"
      lede="A rolagem anda, e cada camada anda uma fração dela. O olho lê o que atrasa como distante. A cor ajuda: aqui, o que está longe é mais claro, como numa paisagem com névoa."
    >
      <ol className={styles.layers}>
        {LAYERS.map((layer) => (
          <li key={layer.id} className={styles.layer} style={{ '--tone': `var(--px-${layer.color})` }}>
            <div className={styles.window} data-depth-anchor="center" aria-hidden="true">
              <div
                className={styles.windowBand}
                data-depth={layer.depth}
                data-depth-name={layer.name}
                data-depth-max="56"
                style={{ '--px-tag': `var(--px-${layer.color})` }}
              />
            </div>
            <h3 className={styles.layerName}>{layer.name}</h3>
            <p className={styles.speed}>
              <strong>{speedOf(layer.depth, item.k)}%</strong> da rolagem
            </p>
            <p className={styles.layerText}>{layer.text}</p>
          </li>
        ))}
      </ol>
    </Block>
  )
}

/* 02 · Num site de verdade: onde as camadas entram e onde ficam de fora. */
export function Site({ index }) {
  return (
    <Block
      id="num-site"
      index={index}
      title="Num site de verdade"
      lede="Parallax é tempero de abertura e de passagem. Onde a pessoa lê, compara ou decide, tudo anda junto."
    >
      <ul className={styles.rows}>
        {SITE_PARTS.map((part) => (
          <li key={part.id} className={styles.row}>
            <h3 className={styles.rowName}>{part.name}</h3>
            <p className={styles.dose}>
              <Stack count={part.dose} />
              {DOSE_NAMES[part.dose]}
            </p>
            <p className={styles.rowText}>{part.how}</p>
            <p className={styles.rowHere}>
              <span className={styles.hereLabel}>Nesta página</span> {part.here}
            </p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* 03 · O que comunica, com três momentos do efeito na web. */
export function Says({ index }) {
  return (
    <Block
      id="o-que-comunica"
      index={index}
      title="O que comunica"
      lede="Profundidade transforma uma página num lugar. Por isso o efeito aparece em marcas que vendem experiência, e some das que vendem rapidez."
    >
      <ul className={styles.tones}>
        {TONES.map((tone) => (
          <li key={tone.name} className={styles.tone}>
            <h3 className={styles.toneName}>{tone.name}</h3>
            <p>{tone.text}</p>
          </li>
        ))}
      </ul>

      <ol className={styles.cases}>
        {CASES.map((c) => (
          <li key={c.name} className={styles.case}>
            <span className={styles.caseYear}>{c.year}</span>
            <h3 className={styles.caseName}>{c.name}</h3>
            <p className={styles.caseText}>{c.text}</p>
          </li>
        ))}
      </ol>
    </Block>
  )
}

const VERDICT_COUNT = { ok: 3, warn: 2, avoid: 0 }

/* 04 · Onde aplicar: os seis tipos de site de todas as telas. */
export function Fit({ index }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      title="Onde aplicar"
      lede="Quanto mais a visita é uma vez só, mais profundidade cabe. Quanto mais a pessoa volta para trabalhar, menos."
    >
      <ul className={styles.verdicts}>
        {SITE_TYPES.map((type) => {
          const v = FIT[type.id]
          return (
            <li key={type.id} className={styles.verdict} data-verdict={v.verdict}>
              <h3 className={styles.verdictType}>{type.label}</h3>
              <p className={styles.verdictLabel}>
                <Stack count={VERDICT_COUNT[v.verdict]} />
                {VERDICTS[v.verdict]}
              </p>
              <p className={styles.verdictWhy}>{v.why}</p>
            </li>
          )
        })}
      </ul>
    </Block>
  )
}

/* 05 · Quanto custa. O primeiro número é o peso desta própria página. */
export function Cost({ index, weight }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      title="Quanto custa"
      lede="Barato de programar, caro em atenção. O efeito cobra de quem lê, de quem enjoa e de quem abre no celular."
    >
      <dl className={styles.costs}>
        {COSTS.map((c) => (
          <div key={c.term} className={styles.cost}>
            <dt>{c.term}</dt>
            <dd>
              <strong className={styles.figure}>{c.figureKey === 'weight' ? weight : c.figure}</strong> {c.text}
            </dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}

/* 06 · Para ir além. */
export function Related({ index }) {
  return (
    <Block id="para-ir-alem" index={index} title="Para ir além">
      <ul className={styles.related}>
        {RELATED.map((r) => (
          <li key={r.to}>
            <Link to={r.to} className={styles.relatedLink}>
              <span className={styles.relatedTitle}>{r.title}</span>
              <span className={styles.relatedText}>{r.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Block>
  )
}
