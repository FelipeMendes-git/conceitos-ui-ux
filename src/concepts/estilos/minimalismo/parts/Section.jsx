import styles from './section.module.css'

/*
 * Uma seção da página: o título numa coluna estreita à esquerda, o conteúdo
 * numa larga à direita, e espaço em volta. Nenhuma linha, número ou caixa.
 *
 * O número e o selo existem, mas só aparecem quando o mostrador devolve o que
 * o minimalismo tirou (pontos 1 e 2). São enfeite: leitores de tela não os
 * leem. A frase de apoio (data-cut) some no ponto 5, "vazio demais".
 */
export default function Section({ id, index, band, badge, title, lede, children }) {
  return (
    <section id={id} className={styles.band} data-band={band} aria-labelledby={`${id}-titulo`}>
      <div className={styles.inner}>
        <header className={styles.head}>
          <span className={styles.number} aria-hidden="true">
            {String(index).padStart(2, '0')}
          </span>
          <h2 id={`${id}-titulo`} className={styles.title}>
            {title}
            {badge && (
              <span className={styles.badge} aria-hidden="true">
                {badge}
              </span>
            )}
          </h2>
          {lede && (
            <p className={styles.lede} data-cut>
              {lede}
            </p>
          )}
        </header>
        <div className={styles.body}>{children}</div>
      </div>
    </section>
  )
}
