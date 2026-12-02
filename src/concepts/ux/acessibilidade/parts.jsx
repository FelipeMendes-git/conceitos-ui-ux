import { useId } from 'react'
import styles from './sections.module.css'

/*
 * As peças que mudam de verdade quando a página é mal feita. O desenho é quase
 * o mesmo nas duas versões; o que muda é o que o teclado e o leitor de tela
 * encontram.
 */

/** Um título. Na página mal feita, vira texto comum com letra grande. */
export function Heading({ bad, level = 2, id, children }) {
  const Tag = bad ? 'p' : `h${level}`
  return (
    <Tag id={id} className={level === 2 ? styles.h2 : styles.h3}>
      {children}
    </Tag>
  )
}

/** Um bloco da página: a placa de bolinhas no caminho, o título e o conteúdo. */
export function Block({ bad, title, children }) {
  const id = useId()
  const Tag = bad ? 'div' : 'section'
  return (
    <Tag className={styles.block} aria-labelledby={bad ? undefined : id}>
      <Heading bad={bad} id={id}>
        {title}
      </Heading>
      <div className={styles.body}>{children}</div>
    </Tag>
  )
}

/** Um link para fora. Na página mal feita, só o mouse o aciona. */
export function OutLink({ bad, href, children }) {
  if (bad) {
    return (
      <span className={styles.link} onClick={() => window.open(href, '_blank', 'noopener')}>
        Clique aqui
      </span>
    )
  }
  return (
    <a className={styles.link} href={href} target="_blank" rel="noreferrer">
      {children}
      <span className="sr-only"> (abre em outra aba)</span>
    </a>
  )
}
