import { SITE_TYPES, VERDICTS } from '../../../shared/siteTypes.js'
import { FIT } from './data.js'
import Block from './parts/Block.jsx'
import Shape from './parts/Shape.jsx'
import styles from './sections.module.css'

// O veredito como forma (círculo, triângulo, cruz), sempre com o texto ao
// lado: quem não distingue cores entende pela forma e pela palavra.
const MARKS = {
  ok: { shape: 'circulo', color: 'c5' },
  warn: { shape: 'triangulo', color: 'c2' },
  avoid: { shape: 'cruz', color: 'c1' },
}

/*
 * "Onde aplicar": os seis tipos de site de todas as telas do guia.
 */
export default function Fit({ index, round }) {
  return (
    <Block
      id="onde-aplicar"
      index={index}
      round={round}
      title="Onde aplicar"
      lede="Quanto menos tempo a pessoa passa na tela, mais Memphis cabe."
    >
      <ul className={styles.verdicts}>
        {SITE_TYPES.map((type) => {
          const v = FIT[type.id]
          const mark = MARKS[v.verdict]
          return (
            <li key={type.id} className={styles.verdict}>
              <h3 className={styles.verdictType}>{type.label}</h3>
              <p className={styles.verdictLabel} data-verdict={v.verdict}>
                <Shape shape={mark.shape} color={mark.color} className={styles.verdictMark} />
                {VERDICTS[v.verdict]}
              </p>
              <p className={styles.verdictWhy}>{v.why}</p>
            </li>
          )
        })}
      </ul>
    </Block>
  )
}
