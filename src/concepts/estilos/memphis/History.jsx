import { HISTORY } from './data.js'
import Block from './parts/Block.jsx'
import styles from './sections.module.css'

/*
 * "De onde vem": pouca história, em cinco marcos.
 */
export default function History({ index, round }) {
  return (
    <Block id="de-onde-vem" index={index} round={round} title="De onde vem">
      <dl className={styles.timeline}>
        {HISTORY.map((h) => (
          <div key={h.term}>
            <dt>{h.term}</dt>
            <dd>{h.text}</dd>
          </div>
        ))}
      </dl>
    </Block>
  )
}
