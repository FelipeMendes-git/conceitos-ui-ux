import styles from './ruler.module.css'

/*
 * A régua de caracteres. Cada risco pequeno vale 5 caracteres da letra atual;
 * cada risco grande, 10. A faixa verde vai de 45 a 75, a largura confortável
 * de uma linha. O fio vermelho é onde a coluna desta página termina agora.
 *
 * Tudo é medido em --lg-char, a largura média de um caractere da letra do
 * texto: quando a letra cresce, os riscos se afastam.
 */
export default function Ruler({ cpl, className = '' }) {
  const inside = cpl >= 45 && cpl <= 75

  return (
    <figure className={`${styles.ruler} ${className}`}>
      <div className={styles.scale} aria-hidden="true">
        <span className={styles.zone} />
        {[45, 66, 75].map((n) => (
          <span key={n} className={styles.tick} style={{ '--at': n }}>
            {n}
          </span>
        ))}
        <span className={styles.mark} style={{ '--at': cpl }} />
      </div>
      <figcaption className={styles.caption}>
        <span className={styles.key} data-key="zone" aria-hidden="true" />
        Faixa confortável, de 45 a 75 caracteres.
        <span className={styles.key} data-key="mark" aria-hidden="true" />
        A linha desta página: {cpl} caracteres, {inside ? 'dentro da faixa' : 'fora da faixa'}.
      </figcaption>
    </figure>
  )
}
