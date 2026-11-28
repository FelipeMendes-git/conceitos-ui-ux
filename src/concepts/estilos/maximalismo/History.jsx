import { HISTORY } from './data.js'
import Band from './parts/Band.jsx'
import Plate from './parts/Plate.jsx'
import styles from './history.module.css'

/*
 * "De onde vem": a história do estilo na web, em cinco momentos.
 *
 * Numa página comercial, é o histórico de versões. O estilo vai e volta, e
 * cada entrada se veste do lado em que está: as do "menos" são folhas
 * brancas, retas, na letra de texto; as do "mais" têm tinta, letreiro no ano
 * e inclinação.
 */

// A roupa de cada entrada do lado "mais", na ordem em que aparecem.
const MORE_LOOKS = [
  { tone: 'orange', tilt: 'b' },
  { tone: 'mustard', tilt: 'c' },
  { tone: 'pink', tilt: 'b' },
]

// A entrada do lado "menos" não se veste: folha branca, sem inclinação.
const LESS_LOOK = { tone: 'paper', tilt: undefined }

export default function History() {
  const moreEntries = HISTORY.filter((entry) => entry.side === 'mais')

  return (
    <Band id="origem" field="petrol" title="De onde vem" tone="paper">
      <ol className={styles.list}>
        {HISTORY.map((entry) => {
          const look =
            entry.side === 'mais' ? MORE_LOOKS[moreEntries.indexOf(entry) % MORE_LOOKS.length] : LESS_LOOK

          return (
            <Plate
              as="li"
              key={entry.year}
              tone={look.tone}
              tilt={look.tilt}
              className={styles.entry}
              data-side={entry.side}
            >
              <p className={styles.year}>{entry.year}</p>
              <div>
                <h3 className={styles.entryTitle}>
                  {entry.title} <span className={styles.side}>({entry.side})</span>
                </h3>
                <p>{entry.text}</p>
              </div>
            </Plate>
          )
        })}
      </ol>

      <Plate tone="ink" tilt="a" className={styles.note}>
        <p>
          Os dois lemas vêm da arquitetura: “menos é mais” e a resposta de 1966,
          “menos é um tédio”. A volta de agora é reação aos sites todos iguais
          e ao visual liso das imagens feitas por IA.
        </p>
      </Plate>
    </Band>
  )
}
