import Title from './Title.jsx'
import styles from './block.module.css'

/*
 * Um bloco da página: o título vestido do passado em vista (com o texto de
 * verdade escondido ao lado, para os leitores de tela), a frase de abertura
 * e o conteúdo.
 */
export default function Block({ id, titulo, atual, lede, children }) {
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <h2 id={`${id}-titulo`} className={styles.heading}>
        <span className="sr-only">{titulo}</span>
        <Title texto={titulo} sabor={atual} />
      </h2>
      {lede && <p className={`${styles.lede} ${styles.plate}`}>{lede}</p>}
      {children}
    </section>
  )
}

// A placa de leitura dos anos 90, para texto que fica sobre o papel de parede.
export const placa = styles.plate
