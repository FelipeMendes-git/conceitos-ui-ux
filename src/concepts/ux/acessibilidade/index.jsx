import ConceptPage from '../../../shared/ConceptPage.jsx'
import Controls from './Controls.jsx'
import { useAccess } from './lab.js'
import Opening from './Opening.jsx'
import { About, Cost, Fit, More, Requests, Says, World } from './Sections.jsx'
import './theme.css'
import styles from './styles.module.css'

/*
 * ACESSIBILIDADE (SPEC-907)
 *
 * A página é um trecho de calçada com piso tátil, e o laboratório faz dela o
 * que outra pessoa encontraria: embaçada, por um buraco, com a letra em dobro,
 * sem mouse ou só ouvida. A chave "bem feita / mal feita" estraga a página de
 * verdade (títulos, links, foco, idioma), para a diferença ser sentida.
 *
 *   lab.js       o estado e o que ele muda fora do React
 *   Opening      o nome em braille e o laboratório
 *   Sections     os blocos de texto; parts.jsx tem as peças que pioram
 *   Controls     os véus, o mapa do teclado e o controle fixo
 *   Reader       a página como fila de frases (readPage.js a lê)
 */
export default function Acessibilidade() {
  const lab = useAccess()
  const { bad } = lab

  return (
    <>
      <ConceptPage
        className={styles.page}
        headerClassName={styles.header}
        lede="Um site que funciona para quem enxerga mal, ouve a tela ou não usa mouse."
      >
        <Opening lab={lab} />
        <div className={styles.walk}>
          <About bad={bad} />
          <Requests bad={bad} lab={lab} />
          <Says bad={bad} />
          <Fit bad={bad} />
          <Cost bad={bad} />
          <World bad={bad} />
          <More bad={bad} />
        </div>
      </ConceptPage>
      <Controls lab={lab} />
    </>
  )
}
