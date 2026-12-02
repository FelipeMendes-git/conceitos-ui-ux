import { VOIDS } from './data.js'
import Gap from './parts/Gap.jsx'
import styles from './styles.module.css'

/*
 * A abertura: o nome à esquerda e, no campo vazio à direita, um ponto. É o
 * menor desenho da página e o primeiro que se vê, porque não há nada perto
 * dele. No "Apertado" ele encosta nas letras e some.
 *
 * O título de verdade (h1) vem da moldura comum, escondido; este é desenho.
 */
export default function Opening({ lab }) {
  return (
    <div className={styles.section}>
      <div className={styles.wrap}>
        <Gap step={4} kind="grupo" />
        <p className={styles.theme} aria-hidden="true">
          Composição
        </p>
        <Gap step={2} />

        <div className={styles.stage}>
          <p className={styles.name} aria-hidden="true">
            Espaço em branco
          </p>
          <div className={styles.lonely}>
            <span className={styles.point} data-eb-solid="" aria-hidden="true" />
            <p className={styles.pointNote}>
              Este ponto é pequeno e você o viu logo. Quem apontou para ele foi o vazio em volta.
            </p>
          </div>
        </div>

        <Gap step={5} kind="grupo" />

        <div className={styles.start}>
          <p className={styles.lede}>
            É a área sem nada entre as coisas de uma página. Ela agrupa, separa, destaca e até muda o preço que o
            produto parece ter. Mexa no <strong>Respiro</strong>: nada entra nem sai, só a distância
            muda.
          </p>

          <div className={styles.colors} role="radiogroup" aria-labelledby="eb-cor">
            <p id="eb-cor" className={styles.colorTitle}>
              E não precisa ser branco
            </p>
            <div className={styles.colorRow}>
              {VOIDS.map((v) => (
                <label key={v.id} className={styles.color}>
                  <input
                    type="radio"
                    name="eb-cor"
                    value={v.id}
                    checked={lab.color === v.id}
                    onChange={() => lab.chooseColor(v.id)}
                  />
                  <span
                    className={styles.chip}
                    data-eb-solid=""
                    style={{ background: v.chips[0], color: v.chips[1] }}
                    aria-hidden="true"
                  />
                  {v.name}
                </label>
              ))}
            </div>
          </div>
        </div>
        <Gap step={5} kind="grupo" />
      </div>
    </div>
  )
}
