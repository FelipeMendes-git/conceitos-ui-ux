import { SITE_PIECES } from './data.js'
import Block from './parts/Block.jsx'
import Shape from './parts/Shape.jsx'
import styles from './sections.module.css'

// A dose desenhada: círculo cheio, meia-lua ou anel vazio, sempre com o nome
// escrito ao lado.
const DOSE_SHAPE = {
  'Dose cheia': 'circulo',
  'Meia dose': 'meialua',
  'Sem dose': 'anel',
}

/*
 * "Num site de verdade": onde o estilo entra num site, em que dose, e onde
 * cada peça está nesta página.
 */
export default function Site({ index, round }) {
  return (
    <Block
      id="num-site"
      index={index}
      round={round}
      title="Num site de verdade"
      lede="Um site inteiro em Memphis cansa em minutos. Os bons usam o estilo onde se olha, e deixam liso onde se trabalha."
    >
      <ul className={styles.rows}>
        {SITE_PIECES.map((p, i) => (
          <li key={p.id} className={styles.row}>
            <h3 className={styles.rowName}>{p.name}</h3>
            <p className={styles.dose}>
              <Shape
                shape={DOSE_SHAPE[p.dose]}
                color={['c1', 'c2', 'c5'][Object.keys(DOSE_SHAPE).indexOf(p.dose)]}
                className={styles.doseMark}
              />
              {p.dose}
            </p>
            <p className={styles.rowText}>{p.how}</p>
            <p className={styles.rowHere}>
              <span className={styles.hereLabel}>Nesta página</span>
              {p.here === '—' ? 'Não há: esta página não tem formulário nem erro.' : p.here}
            </p>
          </li>
        ))}
      </ul>
    </Block>
  )
}
