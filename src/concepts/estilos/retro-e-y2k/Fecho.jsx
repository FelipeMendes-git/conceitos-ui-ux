import RelatedLinks from '../../../shared/RelatedLinks.jsx'
import { NAO_E, RELACIONADAS, SABORES } from './data.js'
import Block, { placa } from './parts/Block.jsx'
import styles from './fecho.module.css'

/*
 * O fim da página: "O que não é" (as confusões mais comuns, curtas) e
 * "Para ir além" (telas vizinhas do guia). A página termina como começou:
 * com o leitor trocando de passado, e a estrutura no lugar.
 */
export default function Fecho({ atual, escolha, vestir }) {
  return (
    <>
      <Block id="nao-e" titulo="O que não é" atual={atual}>
        <ul className={`${styles.notList} ${placa}`}>
          {NAO_E.map((item) => (
            <li key={item.titulo} className={styles.notItem}>
              <strong>{item.titulo}</strong> {item.texto}
            </li>
          ))}
        </ul>
      </Block>

      <Block id="alem" titulo="Para ir além" atual={atual}>
        <div className={`${styles.related} ${placa}`}>
          <RelatedLinks items={RELACIONADAS} />
        </div>

        <div className={`${styles.again} ${placa}`}>
          <p>Esta página está no tema. Troque o passado mais uma vez e repare no que não sai do lugar.</p>
          {/* Botões que ficam na página (o foco não se perde), cada um
              desenhado no seu passado. */}
          <div className={styles.againButtons} role="group" aria-label="Passado desta página">
            {SABORES.map((s) => (
              <button
                key={s.id}
                type="button"
                className={styles.againButton}
                data-amostra={s.id}
                aria-pressed={s.id === escolha}
                onClick={() => vestir(s.id)}
              >
                {s.nome}
              </button>
            ))}
          </div>
        </div>
      </Block>
    </>
  )
}
