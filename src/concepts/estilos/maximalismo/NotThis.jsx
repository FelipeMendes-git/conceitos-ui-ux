import { QUESTIONS } from './data.js'
import Band from './parts/Band.jsx'
import styles from './notThis.module.css'

/*
 * "O que não é": as quatro confusões mais comuns.
 *
 * Numa página comercial, são as perguntas frequentes. Cada pergunta abre e
 * fecha (é a peça nativa do navegador para isso, que já funciona por teclado
 * e com leitor de tela). A primeira vem aberta, para mostrar que há resposta.
 */
export default function NotThis() {
  return (
    <Band id="nao-e" field="red" title="O que não é" tone="paper">
      <div className={styles.list}>
        {QUESTIONS.map((item, index) => (
          <details key={item.question} className={styles.item} open={index === 0}>
            <summary className={styles.question}>
              {/* A pergunta é um título: quem usa leitor de tela pula de uma
                  pergunta para a outra pela lista de títulos da página. */}
              <h3 className={styles.questionText}>{item.question}</h3>
              {/* O sinal de mais vira menos quando a resposta está aberta. */}
              <span className={styles.mark} aria-hidden="true" />
            </summary>
            <p className={styles.answer}>{item.answer}</p>
          </details>
        ))}
      </div>
    </Band>
  )
}
