import styles from './parts.module.css'

/*
 * Um vão. Nesta página o vazio é uma peça como as outras: cada espaço grande
 * é um elemento, com um degrau da escala e uma função. "Pintar o vazio" só dá
 * cor ao que já estava aqui.
 */
export default function Gap({ step, kind = 'item' }) {
  return (
    <div
      className={styles.gap}
      data-eb-gap="down"
      data-kind={kind}
      style={{ '--step': `var(--eb-s${step})` }}
      aria-hidden="true"
    />
  )
}
