import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { RELATED } from './data.js'
import Band from './parts/Band.jsx'
import styles from './closing.module.css'

/*
 * "Para ir além": o rodapé da página. As telas vizinhas e o crédito das
 * estampas (de onde vieram, de quem são, por que podem ser usadas).
 */
export default function Closing() {
  return (
    <Band id="alem" field="ink" title="Para ir além" tone="sun">
      <RelatedLinks items={RELATED} className={styles.links} />

      <p className={styles.credit}>
        As estampas são do álbum Papillons, de E. A. Séguy (Paris, cerca de
        1925), desenhado para virar tecido e papel de parede. Digitalização da
        Smithsonian Libraries, na Biodiversity Heritage Library. Domínio
        público.
      </p>
    </Band>
  )
}
