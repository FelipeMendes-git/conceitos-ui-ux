import Block from './parts/Block.jsx'
import styles from './sections.module.css'

const FACTS = [
  { term: 'Nasceu', text: 'Em Milão, em 1981, em móveis e objetos.' },
  {
    term: 'Material de origem',
    text: 'Laminado plástico colorido e estampado.',
  },
  { term: 'Na web', text: 'Aberturas, campanhas, embalagens e marcas jovens.' },
  { term: 'Lembra', text: 'Os anos 80 e 90: TV, videoclipe, caderno escolar.' },
]

/*
 * "O que é": a definição em duas frases e uma ficha curta.
 */
export default function About({ index, round }) {
  return (
    <Block id="o-que-e" index={index} round={round} title="O que é">
      <div className={styles.split}>
        <div className={styles.prose}>
          <p>
            Memphis é um estilo de formas geométricas soltas, padrões miúdos em preto e branco e cores fortes que não
            combinam de propósito. Parece brincadeira, e é: nasceu para provocar.
          </p>
          <p>
            Vem de um grupo de designers de Milão que, em 1981, fez móveis de plástico colorido contra a ideia de bom
            gosto da época. Na web, é o estilo de quem quer ser lembrado pelo humor, e costuma aparecer em doses: na
            abertura, numa campanha, numa embalagem.
          </p>
        </div>
        <dl className={styles.facts}>
          {FACTS.map((f) => (
            <div key={f.term}>
              <dt>{f.term}</dt>
              <dd>{f.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Block>
  )
}
