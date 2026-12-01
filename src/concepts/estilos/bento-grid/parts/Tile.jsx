import styles from './tile.module.css'

/*
 * Uma caixa da marmita.
 *
 *   size    quanto da grade de seis colunas ela ocupa:
 *             hero   4 colunas × 2 linhas     block  3 × 2
 *             tall   2 × 2                    wide   4 × 1
 *             half   3 × 1                    sq     2 × 1
 *             full   6 × 1
 *   tone    a cor do fundo: 'accent' (laranja) ou 'soft' (lilás). Sem tom, é
 *           a superfície branca.
 *   anchor  a caixa-âncora do bloco: escura e, com a peça desligada, igual
 *           às outras.
 *
 * Com a tela estreita, a grade vira duas colunas e depois uma; as medidas
 * acompanham (ver tile.module.css).
 */
export default function Tile({ as: Tag = 'div', size = 'sq', tone, anchor = false, className = '', children, ...rest }) {
  const cls = [styles.tile, styles[size], tone && styles[tone], anchor && styles.anchor, className]
    .filter(Boolean)
    .join(' ')
  return (
    <Tag className={cls} {...rest}>
      {children}
    </Tag>
  )
}

/* A grade que segura as caixas. */
export function Bento({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`${styles.bento} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

export { styles as tile }
