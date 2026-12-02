import styles from './collection.module.css'

/*
 * Uma coleção desta página, mostrada na forma que o laboratório escolheu.
 *
 * Os mesmos itens e as mesmas colunas viram:
 *   cartoes  um bloco com borda por item: etiqueta no topo, dado grande,
 *            título, resumo e rodapé
 *   lista    uma linha por item, cada dado sempre na mesma posição
 *   tabela   uma tabela de verdade, com cabeçalho de colunas
 *
 * No celular, a tabela larga não cabe: cada linha vira um bloco com o nome
 * da coluna ao lado de cada dado (o que o próprio texto da página recomenda).
 *
 * Item com "href" é inteiro clicável no cartão e na lista (um destino por
 * cartão); na tabela, o link fica no nome.
 */
export default function Collection({ data, form, className = '' }) {
  const { label, columns, items } = data
  const col = (role) => columns.find((c) => c.role === role)
  const title = col('title')
  const tag = col('tag')
  const figure = col('figure')
  const text = col('text')
  const meta = col('meta')

  if (form === 'tabela') {
    return (
      <div className={`${styles.tableWrap} ${className}`} role="region" aria-label={label} tabIndex={0}>
        <table className={styles.table}>
          <caption className="sr-only">{label}</caption>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" data-role={c.role}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                {columns.map((c) =>
                  c.role === 'title' ? (
                    <th key={c.key} scope="row" data-role="title">
                      {item.href ? <Out href={item.href}>{item[c.key]}</Out> : item[c.key]}
                    </th>
                  ) : (
                    <td key={c.key} data-role={c.role} data-label={c.label}>
                      {item[c.key]}
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  const isList = form === 'lista'

  return (
    <ul className={`${isList ? styles.list : styles.cards} ${className}`} aria-label={label}>
      {items.map((item) => (
        <li key={item.id} className={isList ? styles.row : styles.card} data-link={!!item.href}>
          {tag && !isList && <p className={styles.tag}>{item[tag.key]}</p>}
          {figure && !isList && <p className={styles.figure}>{item[figure.key]}</p>}

          <div className={styles.name}>
            <h3 className={styles.title}>
              {item.href ? <Out href={item.href} stretch>{item[title.key]}</Out> : item[title.key]}
            </h3>
            {tag && isList && <p className={styles.tag}>{item[tag.key]}</p>}
          </div>

          {text && (
            <div className={styles.body}>
              <p className={styles.text}>{item[text.key]}</p>
              {/* Na lista, o rodapé vira uma segunda linha quando o lado
                  direito já está ocupado pelo dado grande. */}
              {isList && meta && figure && <p className={styles.under}>{item[meta.key]}</p>}
            </div>
          )}

          {isList && (figure || meta) && (
            <p className={styles.side}>{figure ? item[figure.key] : item[meta.key]}</p>
          )}
          {!isList && meta && (
            <p className={styles.meta}>
              <span className="sr-only">{meta.label}: </span>
              {item[meta.key]}
              {item.href && <span aria-hidden="true"> ↗</span>}
            </p>
          )}
        </li>
      ))}
    </ul>
  )
}

/* Link para fora. "stretch" estica a área de clique pelo cartão ou pela
   linha inteira, sem pôr o bloco todo dentro do link. */
function Out({ href, stretch, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={stretch ? styles.stretch : styles.out}>
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  )
}
