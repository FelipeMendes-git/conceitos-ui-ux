import styles from './plate.module.css'

/*
 * Uma placa de cor lisa: o lugar do texto. Regra da tela: nenhum parágrafo
 * fica direto sobre estampa nem sobre tinta forte; todo texto de leitura vai
 * numa placa.
 *
 * Props:
 *   as    a etiqueta HTML (div por padrão)
 *   tone  a cor: paper, pink, teal, orange, blue, mustard (tons claros),
 *         ink (preta, texto branco) ou outline (branca com contorno preto,
 *         para as peças de uso)
 *   tilt  a, b ou c: a inclinação, que só existe com a camada de
 *         sobreposição ligada
 */
export default function Plate({ as: Tag = 'div', tone = 'paper', tilt, className = '', children, ...rest }) {
  return (
    <Tag className={`${styles.plate} ${className}`} data-tone={tone} data-tilt={tilt} {...rest}>
      {children}
    </Tag>
  )
}
