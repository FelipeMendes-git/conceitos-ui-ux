import Empty from './Empty.jsx'
import styles from './parts.module.css'

/*
 * Uma seção da página: número, título, uma frase curta e o conteúdo.
 *
 * Quando o laboratório esvazia a página, o conteúdo dá lugar ao vazio do
 * tipo escolhido (Empty). O título continua: a pessoa precisa saber o que
 * falta. "thing" é como o vazio chama o que falta ("os casos").
 */
export default function Block({ id, index, title, lede, lab, thing, ghosts = 3, children }) {
  const empty = lab && lab.isEmpty(id)
  return (
    <section id={id} className={styles.block} aria-labelledby={`${id}-titulo`}>
      <div className={styles.head}>
        <span className={styles.number} aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        <div>
          <h2 id={`${id}-titulo`} className={styles.title}>
            {title}
          </h2>
          {lede && !empty && <p className={styles.lede}>{lede}</p>}
        </div>
      </div>
      {empty ? (
        <Empty kind={lab.kind} mute={lab.mute} thing={thing} ghosts={ghosts} onAction={() => lab.fill(id, title)} />
      ) : (
        children
      )}
    </section>
  )
}
