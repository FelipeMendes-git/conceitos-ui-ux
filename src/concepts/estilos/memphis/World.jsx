import { WORLD } from './data.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

/*
 * "No mundo real": marcas que vestiram o estilo depois do grupo original.
 */
export default function World({ index, round }) {
  return (
    <Block
      id="no-mundo-real"
      index={index}
      round={round}
      title="No mundo real"
      lede="Depois dos anos 80, o Memphis voltou pela moda e pelos móveis, e de lá foi para embalagens, campanhas e telas."
    >
      <ol className={styles.world}>
        {WORLD.map((w, i) => (
          <li
            key={w.name}
            className={styles.case}
            style={{
              '--chip': `var(--mp-c${(i % 5) + 1})`,
              '--on-chip': `var(--mp-on-c${(i % 5) + 1})`,
            }}
          >
            <span className={styles.caseYear}>{w.year}</span>
            <h3 className={styles.caseName}>{w.name}</h3>
            <p>{w.text}</p>
          </li>
        ))}
      </ol>
    </Block>
  )
}
