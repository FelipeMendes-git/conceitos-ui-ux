import { CUSTOS, LETRAS } from './data.js'
import Block from './parts/Block.jsx'
import Frame from './parts/Frame.jsx'
import styles from './custo.module.css'

// O maior arquivo de letra da página: a barra dele ocupa a largura inteira.
const MAIOR = Math.max(...LETRAS.map((l) => l.kb))

/*
 * "Quanto custa": velocidade, leitura, produção e durabilidade, e o peso das
 * letras desta própria página, cada nome escrito na sua letra.
 */
export default function Custo({ atual }) {
  return (
    <Block
      id="custo"
      titulo="Quanto custa"
      atual={atual}
      lede="O que pesa, o que atrapalha, o que dá trabalho e quanto tempo dura."
    >
      <Frame className={styles.frame}>
        <div className={styles.grid}>
          <dl className={styles.costs}>
            {CUSTOS.map((c) => (
              <div key={c.id} className={styles.cost}>
                <dt>{c.nome}</dt>
                <dd>{c.texto}</dd>
              </div>
            ))}
          </dl>

          <figure className={styles.fonts}>
            <figcaption className={styles.caption}>
              As letras desta página, em kB. Como o seletor mostra as quatro de época, a página usa todas: 95 kB, menos
              que a mediana da web só em letras (139 kB).
            </figcaption>
            <ul className={styles.bars}>
              {LETRAS.map((l) => (
                <li key={l.id} className={styles.bar} data-em-vista={l.id === atual || l.id === 'texto'}>
                  <span className={styles.fontName}>
                    {/* Cada nome na própria letra; a de texto, na de texto. */}
                    <span data-amostra={l.id === 'texto' ? undefined : l.id} className={styles.specimen}>
                      {l.nome}
                    </span>
                    <span className={styles.use}>{l.uso}</span>
                  </span>
                  <span className={styles.track} aria-hidden="true">
                    <span className={styles.fill} style={{ '--parte': l.kb / MAIOR }} />
                  </span>
                  <span className={styles.value}>{l.kb} kB</span>
                </li>
              ))}
            </ul>
          </figure>
        </div>
      </Frame>
    </Block>
  )
}
