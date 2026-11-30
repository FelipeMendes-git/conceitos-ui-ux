import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { RELATED } from './data.js'
import GridSection from './parts/GridSection.jsx'
import styles from './closing.module.css'

/*
 * Para ir além: as telas vizinhas, no rodapé em grade. As que ainda não foram
 * construídas aparecem com "em breve" e viram link sozinhas quando existirem.
 */
export default function Closing() {
  return (
    <GridSection id="para-ir-alem" number={9} title="Para ir além">
      <RelatedLinks items={RELATED} className={styles.related} />
    </GridSection>
  )
}
