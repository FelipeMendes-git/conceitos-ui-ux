import { MARCAS, SABORES } from './data.js'
import Block, { placa } from './parts/Block.jsx'
import botao from './parts/button.module.css'
import Frame from './parts/Frame.jsx'
import styles from './marca.module.css'

/*
 * "Que passado combina com a sua marca": os quatro passados numa tabela, cada
 * um com o nome escrito na sua própria letra e um botão que veste a página
 * com ele, ali mesmo.
 *
 * O botão da linha em vista continua sendo um botão (desligado, com o texto
 * "Nesta página"): quem vestiu a página pelo teclado não perde o lugar.
 *
 * Os papéis escritos na tabela (role) repetem o que as marcas já dizem. Em
 * tela estreita as células viram blocos, e alguns navegadores deixam de
 * apresentar a tabela como tabela aos leitores de tela quando isso acontece.
 */
export default function Marca({ atual, escolha, vestir }) {
  return (
    <Block
      id="marca"
      titulo="Que passado combina"
      atual={atual}
      lede="Cada passado diz uma coisa. A pergunta é se ela tem a ver com a marca e com quem compra."
    >
      <Frame faixa={false} className={styles.frame}>
        <table className={styles.table} role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th scope="col" role="columnheader">
                Passado
              </th>
              <th scope="col" role="columnheader">
                Diz
              </th>
              <th scope="col" role="columnheader">
                Combina com
              </th>
              <th scope="col" role="columnheader">
                Quem usa hoje
              </th>
              <th scope="col" role="columnheader">
                Risco
              </th>
              <th scope="col" role="columnheader">
                <span className="sr-only">Vestir a página</span>
              </th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {SABORES.map((s) => {
              const m = MARCAS[s.id]
              const emVista = s.id === escolha
              return (
                <tr key={s.id} role="row" data-em-vista={emVista}>
                  <th scope="row" role="rowheader">
                    <span className={styles.pastName} data-amostra={s.id}>
                      {s.nome}
                    </span>
                  </th>
                  <td role="cell" data-rotulo="Diz">
                    {m.diz}
                  </td>
                  <td role="cell" data-rotulo="Combina com">
                    {m.combina}
                  </td>
                  <td role="cell" data-rotulo="Quem usa hoje">
                    {m.quem}
                  </td>
                  <td role="cell" data-rotulo="Risco">
                    {m.risco}
                  </td>
                  <td role="cell" className={styles.action}>
                    <button
                      type="button"
                      className={emVista ? styles.now : `${botao.button} ${botao.secondary}`}
                      aria-disabled={emVista || undefined}
                      onClick={() => {
                        if (!emVista) vestir(s.id)
                      }}
                    >
                      {emVista ? 'Nesta página' : s.vestir}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </Frame>

      <div className={styles.after}>
        <p className={placa}>
          <strong>Não combina</strong> com banco, saúde e governo, onde o visitante quer confiança antes de diversão.
        </p>
        <p className={placa}>
          <strong>Passado próprio ou emprestado.</strong> A marca que volta ao próprio visual diz "somos os originais"
          (Burger King, Polaroid). A que pega uma época emprestada diz "somos do momento", e dura enquanto a moda durar
          (Olipop).
        </p>
        <p className={placa}>
          <strong>Parecer antigo não basta.</strong> Numa pesquisa de 2026 em 13 países, Brasil incluído, só 19% das
          pessoas ligaram nostalgia a visual retrô (Kantar, empresa que vende pesquisa). O passado precisa ter a ver com
          a marca.
        </p>
      </div>
    </Block>
  )
}
