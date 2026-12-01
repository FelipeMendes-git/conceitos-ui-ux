import { useId } from 'react'
import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { RELATED } from './data.js'
import shared from './parts/shared.module.css'
import Title from './parts/Title.jsx'
import styles from './closing.module.css'

/*
 * Para ir além: as telas vizinhas. As que ainda não foram construídas
 * aparecem com "em breve" e viram link sozinhas quando existirem.
 *
 * A página fecha com o mapa da jornada de cor: a mesma faixa fina do alto,
 * agora larga, que se completa quando a rolagem chega ao fim.
 */
export default function Closing() {
  const headingId = useId()

  return (
    <section className={`${shared.tone} ${styles.closing}`} data-hue={155} style={{ '--h': 155 }} aria-labelledby={headingId}>
      <div className={shared.wrap}>
        <Title id={headingId}>Para ir além</Title>
        <RelatedLinks items={RELATED} className={styles.related} />
      </div>
      <div className={`${shared.wrap} ${styles.map}`} aria-hidden="true">
        <span />
      </div>
    </section>
  )
}
