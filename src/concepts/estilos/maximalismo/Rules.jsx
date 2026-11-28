import { RULES } from './data.js'
import Band from './parts/Band.jsx'
import Plate from './parts/Plate.jsx'
import Tag from './parts/Tag.jsx'
import styles from './rules.module.css'

/*
 * "O que não muda": as seis regras que seguram o excesso num site.
 *
 * Numa página comercial, é a lista de conferência. Cada item diz a regra, de
 * onde ela vem (uma medição, um teste) e aponta para a peça desta página que
 * a cumpre: a página é a prova.
 */
export default function Rules() {
  return (
    <Band id="regras" field="teal" title="O que não muda" tone="night">
      <Plate tone="mustard" tilt="b" className={styles.intro}>
        <p>
          Por baixo do excesso, os sites maximalistas seguem as regras de
          qualquer site que funciona. São seis, e esta página segue todas.
        </p>
      </Plate>

      <Plate tone="outline" tilt="c" className={styles.sheet}>
        <ul className={styles.list}>
          {RULES.map((rule, index) => (
            <li key={rule.title} className={styles.rule} data-ink={index % 5}>
              {/* A caixa marcada é desenho; quem lê a lista é o texto. */}
              <span className={styles.check} aria-hidden="true" />
              <div>
                <h3 className={styles.ruleTitle}>{rule.title}</h3>
                <p>{rule.why}</p>
                <p className={styles.here}>
                  <strong>Aqui:</strong> {rule.here}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <Tag value={RULES.length} label="regras" tilt={-5} delay={0.2} className={styles.tag} />
      </Plate>
    </Band>
  )
}
