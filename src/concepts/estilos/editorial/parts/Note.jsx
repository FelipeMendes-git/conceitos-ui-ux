import styles from './note.module.css'

/*
 * Nota de margem: o nome de uma peça e para que ela serve, ao lado dela, como
 * as anotações de um diagramador na prova. Na coluna estreita da esquerda no
 * computador; acima da peça no celular. Some quando as peças de revista são
 * desligadas.
 */
export default function Note({ label, children, className = '' }) {
  return (
    <aside className={`${styles.note} ${className}`}>
      <p className={styles.label}>{label}</p>
      {children && <p className={styles.text}>{children}</p>}
    </aside>
  )
}
