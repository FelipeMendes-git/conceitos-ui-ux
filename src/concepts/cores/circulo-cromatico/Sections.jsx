import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import VerdictTable from '../../../shared/VerdictTable.jsx'
import { isWarm, sliceColor, STEPS, wrap } from './color.js'
import { COSTS, FACTS, FIT, HISTORY, NOT_THIS, RELATED, SAYS, SITE_PIECES, WORLD } from './data.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

/* ---------- O que é ---------- */
export function About({ index, lab }) {
  return (
    <Block id="o-que-e" index={index} lab={lab} title="O que é">
      <div className={styles.split}>
        <div className={styles.prose}>
          <p>
            O círculo cromático é o arco-íris dobrado até as pontas se encontrarem. Em volta dele ficam todos os matizes,
            em ordem; do lado de fora, a cor mais forte; no centro, o cinza.
          </p>
          <p>
            Ele não escolhe cores por ninguém: mostra a distância entre elas. Duas cores lado a lado se parecem; duas em
            lados opostos se destacam. Num site, é com essa régua que se escolhe a cor da marca, o destaque dos botões e
            os tons claros e escuros de cada fundo.
          </p>
        </div>
        <dl className={styles.facts}>
          {FACTS.map((f) => (
            <div key={f.term}>
              <dt>{f.term}</dt>
              <dd>{f.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Block>
  )
}

/* ---------- Num site de verdade ---------- */
export function Site({ index, lab }) {
  return (
    <Block
      id="num-site"
      index={index}
      lab={lab}
      title="Num site de verdade"
      lede="Num site, o círculo trabalha em silêncio: decide de que fatia sai cada cor da interface. Assim ele está usado nesta página."
    >
      <ul className={styles.rows}>
        {SITE_PIECES.map((p) => (
          <li key={p.id} className={styles.row}>
            <h3 className={styles.rowName}>{p.name}</h3>
            <p className={styles.tag}>{p.wheel}</p>
            <p className={styles.rowText}>{p.how}</p>
            <p className={styles.rowHere}>
              <span className={styles.hereLabel}>Nesta página</span>
              {p.here}
            </p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* A amostra de cada tile de "O que comunica", feita do próprio círculo. */
function SayChips({ side, lab }) {
  const { model, base } = lab
  let chips = []
  if (side === 'quente' || side === 'fria') {
    chips = Array.from({ length: STEPS }, (_, s) => s)
      .filter((s) => isWarm(model, s) === (side === 'quente'))
      .map((s) => sliceColor(model, s))
  } else if (side === 'viva') {
    chips = [100, 100, 100].map((sat, i) => sliceColor(model, base + i * 4, sat))
  } else if (side === 'apagada') {
    chips = [0, 4, 8].map((d) => sliceColor(model, base + d, 22, 58))
  } else if (side === 'opostas') {
    chips = [sliceColor(model, base), sliceColor(model, wrap(base + 6))]
  } else {
    chips = [-1, 0, 1].map((d) => sliceColor(model, base + d))
  }
  return (
    <span className={styles.sayChips} aria-hidden="true">
      {chips.map((c, i) => (
        <span key={i} style={{ background: c }} />
      ))}
    </span>
  )
}

/* ---------- O que comunica ---------- */
export function Says({ index, lab }) {
  return (
    <Block
      id="o-que-comunica"
      index={index}
      lab={lab}
      title="O que comunica"
      lede="Cada região do círculo fala num tom. Não são regras: são tendências fortes o bastante para um site levar em conta."
    >
      <ul className={styles.tiles}>
        {SAYS.map((s) => (
          <li key={s.term} className={styles.tile}>
            <SayChips side={s.side} lab={lab} />
            <h3>{s.term}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

/* ---------- Onde aplicar ---------- */
export function Fit({ index, lab }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      lab={lab}
      title="Onde aplicar"
      lede="O círculo serve a todo site. A pergunta é quanto dele usar: uma fatia, duas opostas ou uma volta inteira."
    >
      <VerdictTable verdicts={FIT} className={styles.verdicts} />
    </Block>
  )
}

/* ---------- Quanto custa ---------- */
export function Cost({ index, lab, weight }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      lab={lab}
      title="Quanto custa"
      lede="De graça para escolher, trabalhoso para acertar. O círculo mostra matiz, não mostra contraste."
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
      <div className={styles.contrast} aria-label="O mesmo branco sobre o amarelo puro e sobre o azul puro">
        <p style={{ background: 'hsl(60 100% 50%)' }}>
          <span>Branco sobre amarelo puro</span>
          <strong>1,07 : 1</strong>
        </p>
        <p style={{ background: 'hsl(240 100% 50%)' }}>
          <span>Branco sobre azul puro</span>
          <strong>8,6 : 1</strong>
        </p>
      </div>
      <p className={styles.contrastNote}>
        As duas cores estão na borda do círculo, com a mesma luminosidade no seletor de cor. O texto da esquerda está
        aí, mas quase ninguém o lê.
      </p>
    </Block>
  )
}

/* ---------- No mundo real ---------- */
export function World({ index, lab }) {
  return (
    <Block
      id="no-mundo-real"
      index={index}
      lab={lab}
      title="No mundo real"
      lede="O círculo saiu dos livros de pintura e foi parar dentro dos programas e dos celulares."
    >
      <ol className={styles.world}>
        {WORLD.map((w) => (
          <li key={w.name}>
            <span className={styles.year}>{w.year}</span>
            <h3>{w.name}</h3>
            <p>{w.text}</p>
          </li>
        ))}
      </ol>
    </Block>
  )
}

/* ---------- De onde vem ---------- */
export function History({ index, lab }) {
  return (
    <Block id="de-onde-vem" index={index} lab={lab} title="De onde vem">
      <dl className={styles.history}>
        {HISTORY.map((h) => (
          <div key={h.term + h.text.slice(0, 8)}>
            <dt>{h.term}</dt>
            <dd>{h.text}</dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}

/* ---------- O que não é e Para ir além ---------- */
export function Closing({ index, lab }) {
  return (
    <>
      <Block id="o-que-nao-e" index={index} lab={lab} title="O que não é">
        <ul className={styles.notList}>
          {NOT_THIS.map((n) => (
            <li key={n.term}>
              <span className={styles.notMark} aria-hidden="true" />
              <p>
                <strong>{n.term}</strong> {n.text}
              </p>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="para-ir-alem" index={index + 1} lab={lab} title="Para ir além">
        <div className={styles.related}>
          <RelatedLinks items={RELATED} />
        </div>
        <div className={styles.again}>
          <p>
            Esta é a última fatia: a próxima seria a abertura de novo. Gire mais uma vez e veja a volta inteira mudar.
          </p>
          <button type="button" className={styles.againButton} onClick={() => lab.turn(1)}>
            Avançar uma fatia
          </button>
          <a href="#abertura" className={styles.top}>
            Voltar ao círculo do começo
          </a>
        </div>
      </Block>
    </>
  )
}
