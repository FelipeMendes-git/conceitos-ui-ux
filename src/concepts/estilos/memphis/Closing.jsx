import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { NOT_THIS, RELATED } from './data.js'
import Block from './parts/Block.jsx'
import Shape from './parts/Shape.jsx'
import styles from './sections.module.css'

/*
 * O fim da página: "O que não é" (as confusões mais comuns, curtas) e
 * "Para ir além" (telas vizinhas do guia), com um último embaralhar.
 */
export default function Closing({ index, lab }) {
  return (
    <>
      <Block id="o-que-nao-e" index={index} round={lab.round} title="O que não é">
        <ul className={styles.notList}>
          {NOT_THIS.map((n) => (
            <li key={n.term}>
              <Shape shape="cruz" color="c1" className={styles.notMark} />
              <p>
                <strong>{n.term}</strong> {n.text}
              </p>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="para-ir-alem" index={index + 1} round={lab.round} title="Para ir além">
        <div className={styles.related}>
          <RelatedLinks items={RELATED} />
        </div>
        <div className={styles.again}>
          <p>Embaralhe as formas mais uma vez e repare: tudo se mexe, menos o texto.</p>
          <button type="button" className={styles.againButton} onClick={lab.shuffle}>
            Embaralhar as formas
          </button>
        </div>
      </Block>
    </>
  )
}
