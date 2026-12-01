import { SAYS } from './data.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

/*
 * "O que comunica": a sensação, as marcas que combinam e as que não.
 */
export default function Says({ index, round }) {
  return (
    <Block id="o-que-comunica" index={index} round={round} title="O que comunica">
      <dl className={styles.tiles}>
        {SAYS.map((s, i) => (
          <div
            key={s.term}
            className={styles.tile}
            style={{
              '--tile': `var(--mp-c${(i % 5) + 1})`,
              '--on-tile': `var(--mp-on-c${(i % 5) + 1})`,
            }}
          >
            <dt>{s.term}</dt>
            <dd>{s.text}</dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}
