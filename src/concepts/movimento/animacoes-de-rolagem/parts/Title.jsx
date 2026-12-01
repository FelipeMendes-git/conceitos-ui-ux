import { Fragment } from 'react'
import shared from './shared.module.css'
import styles from './title.module.css'

/*
 * O título de um bloco.
 *
 * Ele chega "rolando": cada palavra começa deitada para trás e levanta
 * conforme o título sobe pela janela, uma depois da outra. O relógio é a
 * rolagem, então o movimento para quando a mão para e volta quando ela volta.
 * É a assinatura da página, e sai do próprio nome do assunto.
 *
 * As palavras nunca ficam invisíveis: deitadas, continuam lá. E o texto do
 * título segue sendo um texto só para quem usa leitor de tela, porque é
 * partido em palavras inteiras, com os espaços no lugar.
 *
 * "still" deixa o título parado (o bloco dos freios pede isso).
 */
export default function Title({ id, children, still = false, className = '' }) {
  if (still) {
    return (
      <h2 id={id} className={`${shared.h2} ${className}`}>
        {children}
      </h2>
    )
  }

  const words = String(children).split(' ')

  return (
    <h2 id={id} className={`${shared.h2} ${styles.roll} ${className}`}>
      {words.map((word, index) => (
        <Fragment key={index}>
          <span className={styles.word} style={{ '--i': index }}>
            {word}
          </span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </h2>
  )
}
