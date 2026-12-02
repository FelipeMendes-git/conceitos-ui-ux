import { Link } from '../../../app/router.jsx'
import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import { contrast, fmt } from './color.js'
import { COSTS, MAKERS, RELATED, VERDICTS, VISIONS } from './data.js'
import styles from './sections.module.css'

/* Cabeçalho de bloco: número pequeno e uma linha grossa na cor do texto. */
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

/* ---------- 01. A cor não pode avisar sozinha ---------- */
export function Vision({ lab }) {
  return (
    <Block
      id="daltonismo"
      number="01"
      title="A cor não pode avisar sozinha"
      lede="Cerca de 1 em cada 12 homens e 1 em cada 200 mulheres não distinguem bem algumas cores. Escolha um tipo e veja a página inteira como essa pessoa vê."
    >
      <fieldset className={styles.visions}>
        <legend className="sr-only">Ver a página como</legend>
        {VISIONS.map((v) => (
          <button
            key={v.id}
            type="button"
            className={styles.vision}
            aria-pressed={lab.vision === v.id}
            onClick={() => lab.chooseVision(v.id)}
          >
            {v.name}
            {v.detail && <span className={styles.visionDetail}>{v.detail}</span>}
          </button>
        ))}
      </fieldset>
      <ul className={styles.notice}>
        <li>
          <strong>A carta do alto não muda, nem sem cor nenhuma.</strong> Contraste é luz, não matiz: quem não vê
          cor nenhuma lê pelo contraste.
        </li>
        <li>
          <strong>O verde e o vermelho do painel ficam parecidos</strong> sem vermelho ou sem verde. “Passa” e “não
          passa” continuam claros porque levam palavra e marca.
        </li>
        <li>
          <strong>Os links desta página são sublinhados.</strong> Só a cor não diria que são links.
        </li>
      </ul>
    </Block>
  )
}

/* ---------- 02. Onde os sites erram ----------
   Cada erro é cometido no próprio título, com cores fixas, e medido. */
const GRAY = '#A9A8A3'
const YELLOW = '#F5B700'
const PHOTO = ['#E9E4D8', '#2B2A27']
const LINK_TEXT = '#2B2B2B'
const LINK_SAME = '#2D3F86'

export function Mistakes() {
  const range = PHOTO.map((c) => contrast('#FFFFFF', c)).sort((a, b) => a - b)
  return (
    <Block
      id="erros"
      number="02"
      title="Onde os sites erram"
      lede="Quatro erros comuns, cometidos aqui de propósito, com a medida e o conserto."
    >
      <ol className={styles.mistakes}>
        <li className={styles.mistake}>
          <h3 className={styles.mistakeTitle} style={{ color: GRAY }}>
            Cinza claro da moda
          </h3>
          <p>
            <span className={styles.measure}>{fmt(contrast(GRAY, '#F4F3EE'))} para 1.</span> Elegante no monitor
            do escritório, apagado no celular ao sol. Escurecer até 4,5 ainda parece cinza.
          </p>
        </li>
        <li className={styles.mistake}>
          <h3 className={styles.mistakeTitle}>
            <span className={styles.yellow} style={{ background: YELLOW }}>
              Letra branca no amarelo
            </span>
          </h3>
          <p>
            <span className={styles.measure}>{fmt(contrast('#FFFFFF', YELLOW))} para 1.</span> Amarelo, laranja e
            verde-claro de marca não aguentam letra branca. O conserto é{' '}
            <span className={styles.yellowFix} style={{ background: YELLOW }}>
              letra escura
            </span>
            , como no foco do site do governo britânico.
          </p>
        </li>
        <li className={styles.mistake}>
          <h3 className={styles.mistakeTitle}>
            <span className={styles.photo} style={{ '--from': PHOTO[0], '--to': PHOTO[1] }}>
              Texto sobre imagem
            </span>
          </h3>
          <p>
            <span className={styles.measure}>
              De {fmt(range[0])} a {fmt(range[1])} para 1,
            </span>{' '}
            conforme o pedaço da imagem. Uma película escura atrás da letra, ou a letra fora da imagem, resolve.
          </p>
        </li>
        <li className={styles.mistake}>
          <h3 className={styles.mistakeTitle} style={{ color: LINK_TEXT }}>
            Link que só a cor denuncia
          </h3>
          <p style={{ color: LINK_TEXT }}>
            Há um link nesta frase, para a{' '}
            <Link to="/cores/construindo-uma-paleta" style={{ color: LINK_SAME, textDecoration: 'none' }}>
              tela de paletas
            </Link>
            . Achou? <span className={styles.measure}>{fmt(contrast(LINK_SAME, LINK_TEXT))} para 1</span> contra o
            texto em volta; sem sublinhado, precisaria de 3. Sublinhar é o conserto mais barato.
          </p>
        </li>
      </ol>
    </Block>
  )
}

/* ---------- 03. Onde pesa mais ---------- */
export function Fit() {
  return (
    <Block
      id="onde-pesa"
      number="03"
      title="Onde é fácil e onde é difícil"
      lede="Todo site precisa passar. O que muda é onde o contraste costuma escapar."
    >
      <VerdictTable verdicts={VERDICTS} className={styles.verdicts} />
    </Block>
  )
}

/* ---------- 04. O que comunica e quanto custa ---------- */
export function Cost() {
  return (
    <Block
      id="custo"
      number="04"
      title="O que comunica e quanto custa"
      lede="Contraste alto passa clareza: o visitante lê sem esforço e confia no que lê. Contraste baixo parece refinado na tela grande e some no celular, ao sol, para quem tem mais de 40 anos ou enxerga pouco."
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

/* ---------- 05. Quem faz bem ---------- */
export function Makers() {
  return (
    <Block id="quem-faz" number="05" title="Quem faz bem">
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
    <Block id="ir-alem" number="06" title="Para ir além">
      <RelatedLinks items={RELATED} className={styles.related} />
    </Block>
  )
}
