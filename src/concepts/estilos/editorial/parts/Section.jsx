import Note from './Note.jsx'
import styles from './section.module.css'

/*
 * Uma seção diagramada como uma matéria: fio forte no alto, o chapéu na
 * coluna de margem, o título e a linha fina na coluna larga. No pé, o fólio,
 * como o rodapé de uma página impressa.
 *
 * headNote é a nota de margem que fala do próprio cabeçalho (só na seção das
 * peças). Os filhos são linhas (Row) ou blocos que ocupam a coluna larga.
 */
export default function Section({ id, page, kicker, title, lede, headNote, folioNote, children }) {
  return (
    <section id={id} className={styles.section} aria-labelledby={`${id}-titulo`}>
      <div className={styles.wrap}>
        <header className={styles.head}>
          <div className={styles.margin}>
            <p className={styles.kicker}>{kicker}</p>
            {headNote && <Note label={headNote.label}>{headNote.text}</Note>}
          </div>
          <div className={styles.headMain}>
            <h2 id={`${id}-titulo`} className={styles.title}>
              {title}
            </h2>
            {lede && <p className={styles.lede}>{lede}</p>}
          </div>
        </header>

        {children}

        <footer className={styles.foot}>
          <div className={styles.margin}>{folioNote && <Note label={folioNote.label}>{folioNote.text}</Note>}</div>
          <p className={styles.folio} aria-hidden="true">
            <span className={styles.guide}>
              conceitos<span>UI</span>
            </span>
            <span>Editorial</span>
            <span className={styles.pageNumber}>{page}</span>
          </p>
        </footer>
      </div>
    </section>
  )
}

/* Uma linha da seção: a nota na margem (se houver) e o conteúdo ao lado. */
export function Row({ note, children, className = '' }) {
  return (
    <div className={`${styles.row} ${className}`}>
      <div className={styles.margin}>{note && <Note label={note.label}>{note.text}</Note>}</div>
      <div className={styles.main}>{children}</div>
    </div>
  )
}
