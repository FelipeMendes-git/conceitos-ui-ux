import { useRef } from 'react'
import { curveCss } from './curves.js'
import { RULES } from './data.js'
import Block from './parts/Block.jsx'
import CurveGraph from './parts/CurveGraph.jsx'
import { useRhythm } from './rhythm.js'
import styles from './rules.module.css'

/*
 * Cada movimento pede uma curva. Os cartões fazem o que dizem: o de entrar
 * entra freando, o de sair sai embalado e volta, o de mudar de lugar arranca
 * e freia, o de comemorar quica. Aqui a curva é sempre a certa para o caso,
 * seja qual for o ritmo da página.
 */
const MOVES = {
  entra: () => [
    [{ transform: 'translateX(4rem)', opacity: 0 }, { transform: 'none', opacity: 1 }],
    { duration: 600, easing: curveCss('saida') },
  ],
  sai: () => [
    [
      { transform: 'none', opacity: 1, easing: curveCss('entrada') },
      { transform: 'translateX(5rem)', opacity: 0, offset: 0.45 },
      { transform: 'translateX(-3rem)', opacity: 0, offset: 0.5, easing: curveCss('saida') },
      { transform: 'none', opacity: 1 },
    ],
    { duration: 1100 },
  ],
  muda: (card) => {
    const shift = Math.min(card.offsetWidth * 0.35, 220)
    return [
      [
        { transform: 'none', easing: curveCss('ambas') },
        { transform: `translateX(${shift}px)`, offset: 0.45 },
        { transform: `translateX(${shift}px)`, offset: 0.55, easing: curveCss('ambas') },
        { transform: 'none' },
      ],
      { duration: 1300 },
    ]
  },
  mola: () => [
    [{ transform: 'scale(0.82)' }, { transform: 'none' }],
    { duration: 800, easing: curveCss('mola') },
  ],
}

export default function Rules({ index }) {
  const { still } = useRhythm()
  const cards = useRef({})

  function play(id) {
    const card = cards.current[id]
    if (still || !card?.animate) return
    const [frames, options] = MOVES[id](card)
    card.animate(frames, options)
  }

  return (
    <Block
      id="cada-curva"
      index={index}
      title="Cada movimento pede uma curva"
      lede="O ritmo da página é um só, mas cada tipo de movimento tem a sua curva certa. Estes cartões usam sempre a deles."
    >
      <ul className={styles.grid}>
        {RULES.map((rule, i) => (
          <li key={rule.id} ref={(n) => (cards.current[rule.id] = n)} className={styles.card} data-beat>
            <span className={styles.count} aria-hidden="true">
              {i + 1}/4
            </span>
            <h3 className={styles.title}>{rule.title}</h3>
            <p className={styles.text}>{rule.text}</p>
            <div className={styles.foot}>
              <CurveGraph curves={rule.curve} grid={false} className={styles.graph} />
              <button type="button" className={styles.play} onClick={() => play(rule.id)}>
                Ver o cartão fazer
                <span className="sr-only">: {rule.title}</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </Block>
  )
}
