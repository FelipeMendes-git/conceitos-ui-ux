import { COSTS } from './data.js'
import Band from './parts/Band.jsx'
import Plate from './parts/Plate.jsx'
import styles from './cost.module.css'

/*
 * "Quanto custa": os quatro custos do estilo, numa tabela de preços.
 *
 * Numa página comercial, a tabela de preços mostra o que cada plano custa.
 * Aqui o "preço" é o custo de verdade: peso, uso, trabalho e prazo de
 * validade. A coluna da velocidade traz os números medidos, inclusive o
 * desta página.
 */
export default function Cost() {
  return (
    <Band id="custo" field="eyes" title="Quanto custa" tone="sun" titleOnPlate>
      <ul className={styles.prices}>
        {COSTS.map((cost) => (
          <Plate as="li" key={cost.name} tone="outline" className={styles.price}>
            <h3 className={styles.name}>{cost.name}</h3>
            <p className={styles.amount}>{cost.price}</p>
            <p className={styles.text}>{cost.text}</p>
          </Plate>
        ))}
      </ul>

      <Plate tone="pink" tilt="b" className={styles.sales}>
        <h3 className={styles.salesTitle}>E vende mais?</h3>
        <p>
          Não há estudo independente que ligue o estilo a vendas. Quem vende
          otimização mostra casos em que limpar a página aumentou as compras; o
          Google mostra que deixar a ação principal maior a fez ser achada mais
          rápido. Os dois lados concordam: grande e forte, só o que importa.
        </p>
      </Plate>
    </Band>
  )
}
