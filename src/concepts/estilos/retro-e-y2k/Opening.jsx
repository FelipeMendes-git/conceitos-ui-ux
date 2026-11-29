import styles from './opening.module.css'
import Title from './parts/Title.jsx'
import Selector from './Selector.jsx'

/*
 * A abertura: o nome da tela na letra do passado em vista, a frase que diz o
 * que a página é, e o seletor, que é a ação principal. O título de verdade
 * (para leitores de tela) é o da moldura comum, escondido da vista.
 */
export default function Opening({ atual, escolha, vestir }) {
  return (
    <div className={styles.opening}>
      <div className={styles.lead}>
        <Title texto={'Retrô e\nY2K'} sabor={atual} className={styles.title} />
        <p className={styles.thesis}>Um site de hoje vestido de um passado. Escolha qual.</p>
      </div>

      <div className={styles.choose}>
        <Selector escolha={escolha} vestir={vestir} />
        <p className={styles.note}>Tudo o que é pele troca, do menu ao rodapé. O que é tarefa fica onde está.</p>
        <a className={styles.link} href="#pecas">
          Ver peça por peça
        </a>
      </div>
    </div>
  )
}
