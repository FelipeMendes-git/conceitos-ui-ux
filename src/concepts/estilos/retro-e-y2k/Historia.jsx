import { MARCOS } from './data.js'
import Block, { placa } from './parts/Block.jsx'
import styles from './historia.module.css'

/*
 * "De onde vem": a história do retrô na web, em seis marcos, e onde o estilo
 * está agora. A origem fora da web cabe na frase de abertura.
 */
export default function Historia({ atual }) {
  return (
    <Block
      id="historia"
      titulo="De onde vem"
      atual={atual}
      lede="A palavra vem do francês, rétro, em uso desde 1972. Os anos 70 e 80 quase não tiveram sites: o retrô deles vem do impresso e da TV; o dos 90 e o do Y2K, das próprias telas."
    >
      <ol className={`${styles.timeline} ${placa}`}>
        {MARCOS.map((m) => (
          <li key={m.ano} className={styles.mark}>
            <span className={styles.year}>{m.ano}</span>
            <p>{m.texto}</p>
          </li>
        ))}
      </ol>
      <p className={`${styles.now} ${placa}`}>
        <strong>Em 2026, tempero e não fantasia.</strong> As listas do ano falam em citar o passado, não em imitá-lo:
        o neon dos anos 80 esfria, o pixel vira peça de sistema.
      </p>
    </Block>
  )
}
