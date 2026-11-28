import styles from './sign.module.css'

/*
 * O letreiro: um título em camadas, como letra de fachada de loja.
 *
 * São duas cópias do mesmo texto, uma em cima da outra:
 *   - a de baixo, na letra Bungee, dá a cor do fio e a sombra em bloco;
 *   - a de cima, na Bungee Inline (a mesma letra com um fio vazado por
 *     dentro), dá a cor do corpo ou, no título principal, a estampa.
 * Pelo vazado da cópia de cima aparece a cor da de baixo: é o fio.
 *
 * A cópia de cima é só desenho e fica escondida de leitores de tela. O texto
 * é escrito em minúsculas e exibido em maiúsculas pelo estilo, para ser lido
 * como palavra, e não letra por letra.
 *
 * Props:
 *   as      a etiqueta HTML (h2 por padrão)
 *   id      para a seção poder apontar para o seu título
 *   tone    a combinação de cores (ver sign.module.css)
 *   print   true para o corpo recortado da estampa
 *   hidden  true quando o texto já existe em outro lugar da página
 */
export default function Sign({
  as: Tag = 'h2',
  id,
  tone = 'sun',
  print = false,
  hidden = false,
  className = '',
  children,
}) {
  return (
    <Tag
      id={id}
      className={`${styles.sign} ${className}`}
      data-tone={tone}
      data-print={print ? '' : undefined}
      aria-hidden={hidden ? 'true' : undefined}
    >
      <span className={styles.base}>{children}</span>
      <span className={styles.top} aria-hidden="true">
        {children}
      </span>
    </Tag>
  )
}
