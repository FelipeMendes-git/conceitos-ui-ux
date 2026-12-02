import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import { AVOIDS, BRANDS, FAQ, PAIRS, RELATED, SECTOR_NOTES, SHELVES, USES, VERDICTS } from './data.js'
import { hexToOklch, hueDistance } from './color.js'
import styles from './sections.module.css'

/*
 * Os blocos da tela, no formato de um manual de marca: número na cor da
 * marca, título, uma frase de entrada e a peça.
 */
function Block({ id, number, title, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <div className={styles.head}>
        <span className={styles.number} aria-hidden="true">
          {number}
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

const brandById = (id) => BRANDS.find((b) => b.id === id)

/* ---------- Reconhecer sem ler ----------
   Fama e exclusividade, mostradas em pares de cores medidas que quase se
   encostam no círculo. O último par é o desta página com a marca mais
   próxima dela, e muda com o laboratório. */
function Pair({ a, b, label }) {
  const degrees = Math.round(hueDistance(hexToOklch(a.hex).h, hexToOklch(b.hex).h))
  return (
    <li className={styles.pair}>
      <span className={styles.pairPaint} aria-hidden="true">
        <span style={{ background: a.hex }} />
        <span style={{ background: b.hex }} />
      </span>
      <span className={styles.pairNames}>
        {a.name} e {b.name}
      </span>
      <span className={styles.pairDegrees}>
        {label ?? `${degrees} graus de distância`}
      </span>
    </li>
  )
}

export function Recognize({ lab }) {
  const own = { name: 'Esta página', hex: lab.withoutColor ? '#8A8780' : lab.choice.hex }
  const near = lab.near.brand

  return (
    <Block
      id="reconhecer"
      number="01"
      title="Reconhecer sem ler"
      lede="A pesquisa de marca só chama uma cor de ativo quando ela passa em dois testes."
    >
      <div className={styles.twoCols}>
        <p>
          <strong>Fama:</strong> muita gente liga a cor à marca, sem ajuda, antes de ler o nome. É o que se mede
          perguntando, só com a cor na frente, de quem ela é.
        </p>
        <p>
          <strong>Exclusividade:</strong> de todas as marcas que a cor lembra, quase todas as respostas vão para a
          mesma. É o teste que mais falha.
        </p>
      </div>

      <ul className={styles.pairs}>
        {PAIRS.map(([x, y]) => (
          <Pair key={x} a={brandById(x)} b={brandById(y)} />
        ))}
        <Pair
          a={own}
          b={near}
          label={`${Math.round(lab.near.d)} graus: a vizinha mais próxima`}
        />
      </ul>
      <p className={styles.method}>
        Os dois primeiros pares são famosos, mas dividem a cor com um vizinho a poucos graus no círculo das cores.
        Nesses casos, o nome e a forma é que separam uma marca da outra.
      </p>
    </Block>
  )
}

/* ---------- Onde a cor entra nesta página ----------
   A anatomia da própria página, no formato "Use / Evite" dos manuais. O
   interruptor tira a cor de marca de todos os lugares de uma vez. */
export function Anatomy({ lab }) {
  return (
    <Block
      id="onde-entra"
      number="02"
      title="Onde a cor entra nesta página"
      lede="Num site, a cor da marca não pinta tudo: ocupa poucos lugares fixos e se repete neles. Tire a cor e veja quanto da página ela segurava."
    >
      <button
        type="button"
        role="switch"
        aria-checked={lab.withoutColor}
        className={styles.switch}
        onClick={lab.toggleColor}
      >
        <span className={styles.switchTrack} aria-hidden="true">
          <span className={styles.switchThumb} />
        </span>
        Tirar a cor da marca
      </button>

      <div className={styles.rules}>
        <div className={styles.rule}>
          <h3 className={styles.ruleHead}>Use</h3>
          <ul className={styles.ruleList}>
            {USES.map((u) => (
              <li key={u.place}>
                <strong>{u.place}</strong> {u.note}
              </li>
            ))}
          </ul>
        </div>
        <div className={`${styles.rule} ${styles.ruleAvoid}`}>
          <h3 className={styles.ruleHead}>Evite</h3>
          <ul className={styles.ruleList}>
            {AVOIDS.map((a) => (
              <li key={a.place}>
                <strong>{a.place}</strong> {a.note}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Block>
  )
}

/* ---------- A cor de cada setor ---------- */
export function Sectors() {
  return (
    <Block
      id="setores"
      number="03"
      title="A cor de cada setor"
      lede="Todo setor tem cores de costume. Seguir o costume diz de que ramo a marca é; fugir dele diz quem ela é."
    >
      <table className={styles.table}>
        <caption className="sr-only">Cor mais usada na página inicial de cada site, por setor</caption>
        <thead>
          <tr>
            <th scope="col">Setor</th>
            <th scope="col">Marcas medidas</th>
            <th scope="col">O costume</th>
          </tr>
        </thead>
        <tbody>
          {SHELVES.filter((s) => s.id !== 'todas').map((s) => (
            <tr key={s.id}>
              <th scope="row">{s.name}</th>
              <td>
                <ul className={styles.chips}>
                  {BRANDS.filter((b) => b.shelf === s.id).map((b) => (
                    <li key={b.id}>
                      <span className={styles.chip} style={{ background: b.hex }} aria-hidden="true" />
                      {b.name} <span className={styles.share}>{b.share}%</span>
                    </li>
                  ))}
                </ul>
              </td>
              <td>{SECTOR_NOTES[s.id]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={styles.method}>
        A porcentagem é a área da cor entre todas as cores da página inicial, medida em dezembro de 2026. Itaú,
        Santander, C6, iFood, Casas Bahia e O Boticário bloquearam a medição. Entre as cem marcas mais valiosas do
        mundo, segundo a Adobe, 33% usam azul e 29%, vermelho.
      </p>
    </Block>
  )
}

/* ---------- Onde serve ---------- */
export function Fit() {
  return (
    <Block
      id="onde-serve"
      number="04"
      title="Quanto de marca cabe"
      lede="Todo site tem cor de marca. O que muda é quanto da página ela pode ocupar."
    >
      <VerdictTable verdicts={VERDICTS} className={styles.verdicts} />
    </Block>
  )
}

/* ---------- Perguntas frequentes: o que custa ter uma cor ---------- */
export function Faq() {
  return (
    <Block id="perguntas" number="05" title="Perguntas frequentes" lede="O que custa ter uma cor, em seis respostas.">
      <dl className={styles.faq}>
        {FAQ.map((f) => (
          <div key={f.q} className={styles.faqItem}>
            <dt>{f.q}</dt>
            <dd>{f.a}</dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}

/* ---------- Para ir além ---------- */
export function Closing() {
  return (
    <Block id="ir-alem" number="06" title="Para ir além">
      <RelatedLinks items={RELATED} className={styles.related} />
    </Block>
  )
}
