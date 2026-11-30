import styles from './pairs.module.css'

/*
 * Uma lista de pares: um rótulo curto na coluna estreita da esquerda e o
 * texto à direita, separados por fios finos. É a mesma assimetria das
 * seções, repetida dentro delas: cronologia (o ano e o fato), ficha de custos
 * (o custo e o que ele quer dizer), perguntas que se desfazem (o engano e a
 * correção).
 *
 * items: [{ term, figure?, text }]. "figure" é um número que resume o par e
 * aparece em destaque no começo do texto.
 * "tone": "year" deixa o rótulo no tamanho dos subtítulos (para os anos).
 */
export default function Pairs({ items, tone, className = '' }) {
  return (
    <dl className={`${styles.pairs} ${className}`} data-tone={tone}>
      {items.map((item) => (
        <div key={item.term} className={styles.pair}>
          <dt className={styles.term}>{item.term}</dt>
          <dd className={styles.text}>
            {item.figure && <span className={styles.figure}>{item.figure}</span>} {item.text}
          </dd>
        </div>
      ))}
    </dl>
  )
}
