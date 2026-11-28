import Band from './parts/Band.jsx'
import Plate from './parts/Plate.jsx'
import Tag from './parts/Tag.jsx'
import styles from './says.module.css'

/*
 * "O que comunica": o que o estilo diz por uma marca, para que negócio, para
 * que público e com que risco.
 *
 * Numa página comercial, é o bloco de argumentos. Quatro placas de tamanhos
 * diferentes, encostadas umas nas outras. A etiqueta pende da placa do
 * número e traz de onde ele vem: 46 estudos.
 */
export default function Says() {
  return (
    <Band id="comunica" field="pink" title="O que comunica" tone="night">
      <div className={styles.grid}>
        <Plate tone="paper" tilt="c" className={styles.claim}>
          <p className={styles.big}>Fartura, festa, energia.</p>
          <p>
            A página diz: não temos medo de aparecer. Numa categoria em que todo
            mundo usa branco e letra fina, quem enche a página não se parece
            com ninguém.
          </p>
        </Plate>

        <Plate tone="teal" tilt="a" className={styles.fits}>
          <h3 className={styles.label}>Combina com</h3>
          <p>Entretenimento, jogos, eventos, comida e bebida, produtos para jovens, cultura.</p>
          <h3 className={styles.label}>Não combina com</h3>
          <p>Banco, saúde, governo, direito, ferramentas de trabalho, luxo discreto.</p>
        </Plate>

        <Plate tone="mustard" tilt="b" className={styles.number}>
          <p className={styles.figure}>
            <span className={styles.upTo}>até</span> 87%
          </p>
          <p>
            dos jovens de 18 a 24 anos preferiram a versão mais expressiva nos
            testes do Google. Uma minoria considerável preferiu a calma.
          </p>
          <Tag value="46" label="estudos" tilt={6} delay={0.2} className={styles.tag} />
        </Plate>

        <Plate tone="ink" tilt="c" className={styles.risk}>
          <p>
            Vazio lê como caro; cheio lê como farto. E cansa: quando todo mundo
            faz, satura depressa.
          </p>
        </Plate>
      </div>
    </Band>
  )
}
