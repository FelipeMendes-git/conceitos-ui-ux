import Tile, { Bento } from './Tile.jsx'
import styles from './block.module.css'

/*
 * Um bloco da página: uma grade de caixas cuja primeira caixa é o título.
 *
 * O título é uma caixa como as outras (size, quatro colunas por padrão), com
 * o número do bloco, o nome e a frase de abertura. As caixas do conteúdo vêm
 * em seguida, na mesma grade.
 */
export default function Block({ id, index, total, title, lede, size = 'wide', children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <Bento>
        <Tile size={size} className={styles.head}>
          <p className={styles.number} aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
            <span className={styles.total}> / {total}</span>
          </p>
          <h2 id={`${id}-titulo`} className={styles.title}>
            {title}
          </h2>
          {lede && <p className={styles.lede}>{lede}</p>}
        </Tile>
        {children}
      </Bento>
    </section>
  )
}
