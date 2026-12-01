import styles from './block.module.css'

/*
 * Uma faixa da página, de ponta a ponta, pintada pela sua fatia do círculo:
 * fundo, placa do título e disco do número saem da mesma fatia; links e
 * botões, da oposta. Qual fatia é, quem decide é o esquema escolhido no
 * laboratório (ver color.js).
 *
 * "index" é a posição da faixa: 0 é a abertura, 1 a primeira seção e assim
 * por diante.
 */
export default function Block({ id, index, title, lede, lab, children, as: Tag = 'section', className = '' }) {
  const step = lab.stepOf(index)
  return (
    <Tag
      id={id}
      className={`${styles.band} ${className}`}
      aria-labelledby={title ? `${id}-titulo` : undefined}
      style={{ '--h': lab.hueAt(step), '--o': lab.hueAt(step + 6) }}
    >
      <div className={styles.block}>
        {title && (
          <div className={styles.head}>
            <span className={styles.number} aria-hidden="true">
              {String(index).padStart(2, '0')}
            </span>
            <h2 id={`${id}-titulo`} className={styles.title}>
              {title}
            </h2>
            <span className={styles.slice}>
              <span className={styles.sliceDot} aria-hidden="true" />
              fatia: {lab.names[step]}
            </span>
          </div>
        )}
        {lede && <p className={styles.lede}>{lede}</p>}
        {children}
      </div>
    </Tag>
  )
}
