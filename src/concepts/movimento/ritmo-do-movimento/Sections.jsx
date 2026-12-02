import { useRef } from 'react'
import { Link } from '../../../app/router.jsx'
import { COSTS, FIT, VERDICTS, VOICES } from './data.js'
import Block from './parts/Block.jsx'
import CurveGraph, { placeDot } from './parts/CurveGraph.jsx'
import useLoop from './parts/useLoop.js'
import { useRhythm } from './rhythm.js'
import styles from './sections.module.css'

/* Uma voz: o gráfico com o ponto correndo sem parar na curva da marca. */
function Voice({ voice }) {
  const { still } = useRhythm()
  const ref = useRef(null)
  const dot = useRef(null)

  useLoop(ref, {
    curve: voice.curves[0],
    run: 1000,
    hold: 400,
    still,
    onFrame: (_, t, p) => placeDot(dot.current, t, p),
  })

  return (
    <li ref={ref} className={styles.voice} data-beat>
      <CurveGraph ref={dot} curves={voice.curves} className={styles.voiceGraph} />
      <div>
        <h3 className={styles.tone}>{voice.tone}</h3>
        <p className={styles.who}>{voice.who}</p>
        <p className={styles.voiceText}>{voice.text}</p>
      </div>
    </li>
  )
}

export function Says({ index }) {
  return (
    <Block
      id="o-que-comunica"
      index={index}
      title="O que comunica"
      lede="A curva é o tom de voz de uma marca em movimento. Linear soa mecânico; a freada soa cuidadosa; a mola soa jovem. Os grandes sistemas de design escolhem poucas curvas e repetem em tudo."
    >
      <ul className={styles.voices}>
        {VOICES.map((voice) => (
          <Voice key={voice.id} voice={voice} />
        ))}
      </ul>
      <p className={styles.legend}>
        <span className={styles.legendLime} aria-hidden="true" /> curva principal
        <span className={styles.legendPink} aria-hidden="true" /> no IBM Carbon, a expressiva
      </p>
    </Block>
  )
}

export function Fit({ index }) {
  return (
    <Block id="onde-aplicar" index={index} title="Onde aplicar">
      <ul className={styles.fit}>
        {FIT.map((f) => (
          <li key={f.type} data-beat className={styles.fitItem} data-verdict={f.verdict}>
            <h3 className={styles.fitType}>{f.type}</h3>
            <p className={styles.verdict}>{VERDICTS[f.verdict]}</p>
            <p className={styles.fitText}>{f.text}</p>
          </li>
        ))}
      </ul>
    </Block>
  )
}

export function Cost({ index, weight }) {
  return (
    <Block id="quanto-custa" index={index} title="Quanto custa">
      <dl className={styles.costs}>
        {COSTS.map((c) => (
          <div key={c.title} className={styles.cost} data-beat>
            <dt>{c.title}</dt>
            <dd>{c.text}</dd>
          </div>
        ))}
      </dl>
      <p className={styles.weight}>
        Esta página inteira, com as letras, pesa cerca de <strong>{weight}</strong>. As curvas não somam nada a
        isso.
      </p>
    </Block>
  )
}

const RELATED = [
  { to: '/movimento/principios-de-animacao', title: 'Princípios de animação', text: 'Para que serve cada movimento.' },
  { to: '/movimento/animacoes-de-rolagem', title: 'Animações de rolagem', text: 'O ritmo amarrado à rolagem.' },
  { to: '/movimento/gsap', title: 'GSAP e sites premiados', text: 'Curvas e tempos no limite.' },
]

export function Related({ index }) {
  return (
    <Block id="para-ir-alem" index={index} title="Para ir além">
      <ul className={styles.related}>
        {RELATED.map((r) => (
          <li key={r.to} data-beat>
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
