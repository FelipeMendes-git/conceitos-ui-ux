import { PIECE_COLUMNS, PIECES } from './data.js'
import Ficha from './parts/Ficha.jsx'
import GridSection from './parts/GridSection.jsx'
import text from './parts/text.module.css'

/*
 * Peças de um site: a ficha técnica de como menu, botão, link, bloco, tabela
 * e formulário ficam no estilo, o que os sites medidos afrouxam e onde cada
 * peça está nesta página. A própria ficha é a peça "tabela".
 */
export default function Pieces() {
  return (
    <GridSection id="pecas-de-um-site" number={2} title="Peças de um site">
      <p className={text.lead}>
        Como cada peça de uma interface fica no estilo, o que os sites medidos
        afrouxam e onde ela está nesta página.
      </p>
      <Ficha columns={PIECE_COLUMNS} rows={PIECES} className={text.after} />
    </GridSection>
  )
}
