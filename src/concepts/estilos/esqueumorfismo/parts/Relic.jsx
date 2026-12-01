import styles from './relic.module.css'

/*
 * Os quatro ícones que sobreviveram aos objetos: disquete, envelope, lixeira
 * e fone. Cada parte é pintada por uma variável (--sk-f-*): no objeto
 * inteiro, um degradê com brilho; no plano, uma cor lisa. O mesmo desenho
 * mostra as duas épocas.
 */
const DRAWINGS = {
  salvar: (
    <>
      <rect x="6" y="6" width="52" height="52" rx="5" className={styles.plastic} />
      <rect x="18" y="6" width="28" height="19" rx="1.5" className={styles.metal} />
      <rect x="34" y="9.5" width="6" height="12" rx="1" className={styles.dark} />
      <rect x="12" y="33" width="40" height="21" rx="2" className={styles.paper} />
      <path d="M16 40h32M16 46h24" className={styles.ink} />
      <path d="M8 13 Q8 8 13 8 H17 V24 Q11 30 8 40 Z" className={styles.gloss} />
    </>
  ),
  email: (
    <>
      <rect x="5" y="15" width="54" height="36" rx="3" className={styles.paper} />
      <path d="M6 48 L26 31 M58 48 L38 31" className={styles.fold} />
      <path d="M6 17 L32 37 L58 17" className={styles.flap} />
      <circle cx="32" cy="37" r="5.5" className={styles.red} />
      <path d="M7 18 Q20 16 30 16 L7 33 Z" className={styles.gloss} />
    </>
  ),
  apagar: (
    <>
      <path d="M15 19 H49 L45.5 58 H18.5 Z" className={styles.metal} />
      <path d="M24 24 L25 53 M32 24 V53 M40 24 L39 53" className={styles.ridge} />
      <rect x="11" y="11" width="42" height="8" rx="2.5" className={styles.metal} />
      <rect x="26" y="6" width="12" height="6" rx="2" className={styles.dark} />
      <path d="M17 21 H24 L22 56 H20 Z" className={styles.gloss} />
    </>
  ),
  ligar: (
    <>
      <path
        d="M20 8 L28 8 L31 21 L25 26 C28 33 31 36 38 39 L43 33 L56 36 L56 44 C56 51 52 56 45 56 C25 56 8 39 8 19 C8 12 13 8 20 8 Z"
        className={styles.dark}
      />
      <path d="M12 20 C12 15 15 11 20 11 L24 11 L22 16 C17 17 14 21 14 30 Z" className={styles.gloss} />
    </>
  ),
}

export default function Relic({ id }) {
  return (
    <svg className={styles.relic} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      {DRAWINGS[id]}
    </svg>
  )
}
