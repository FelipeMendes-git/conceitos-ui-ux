import { COSTS } from './data.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

/*
 * "Quanto custa": velocidade, leitura, produção e durabilidade, cada uma com
 * o número que a resume. O da velocidade é o peso desta própria página.
 */
export default function Cost({ index, round, weight }) {
  return (
    <Block
      id="quanto-custa"
      index={index}
      round={round}
      title="Quanto custa"
      lede="Barato de carregar, caro de acertar. O estilo pede regras para não virar bagunça."
    >
      <dl className={styles.costs}>
        {COSTS.map((c, i) => (
          <div key={c.term} className={styles.cost}>
            <dt>{c.term}</dt>
            <dd>
              <strong
                className={styles.figure}
                style={{
                  '--chip': `var(--mp-c${[2, 4, 5, 1][i]})`,
                  '--on-chip': `var(--mp-on-c${[2, 4, 5, 1][i]})`,
                }}
              >
                {c.figureKey === 'weight' ? weight : c.figure}
              </strong>{' '}
              {c.text}
            </dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}
