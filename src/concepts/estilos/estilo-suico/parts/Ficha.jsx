import styles from './ficha.module.css'

/*
 * Uma ficha técnica: linhas com um título e campos, alinhados às colunas da
 * página. É a tabela de um site de serviço (horários, especificações), sem
 * caixa nem sombra: fios finos e números à direita.
 *
 * Na grade de 12 colunas ela se lê como tabela, com uma linha de cabeçalho em
 * cima. Com 8 ou 4, cada linha vira um bloco, com o nome de cada campo à vista.
 *
 * Para leitores de tela, cada linha é um item com título, e cada campo, um par
 * nome e valor (lista de definições): "SBB. Letra: SBB Web. Texto à esquerda:
 * 100%". A linha de cabeçalho é só desenho.
 *
 * columns: [{ key, label, short, span, numeric }]; a primeira é a do título
 * da linha. "short" é o nome do campo dentro de cada linha (o que o leitor de
 * tela ouve, e o que aparece com 8 ou 4 colunas), quando o do cabeçalho é longo.
 * rows: [{ id, head, cells: { key: conteúdo }, current }]
 */
export default function Ficha({ columns, rows, className = '' }) {
  const [headColumn, ...fields] = columns

  return (
    // Os campos começam na coluna seguinte à do título da linha.
    <div className={`${styles.ficha} ${className}`} style={{ '--fields-start': headColumn.span + 1 }}>
      <div className={styles.headRow} aria-hidden="true">
        {columns.map((column) => (
          <span
            key={column.key}
            className={styles.headCell}
            data-numeric={column.numeric || undefined}
            style={{ '--span': column.span }}
          >
            {column.label}
          </span>
        ))}
      </div>

      <ul className={styles.rows}>
        {rows.map((row) => (
          <li key={row.id} className={styles.row} data-current={row.current || undefined}>
            <h3 className={styles.rowHead} style={{ '--span': headColumn.span }}>
              {row.head}
            </h3>
            <dl className={styles.fields}>
              {fields.map((column) => (
                <div
                  key={column.key}
                  className={styles.field}
                  data-numeric={column.numeric || undefined}
                  style={{ '--span': column.span }}
                >
                  <dt className={styles.label}>{column.short ?? column.label}</dt>
                  <dd className={styles.value}>{row.cells[column.key]}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </div>
  )
}
