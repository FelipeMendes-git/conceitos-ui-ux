import { createPortal } from 'react-dom'
import styles from './sky.module.css'

/*
 * O céu desta página: a aurora que pinta a janela inteira, atrás do menu
 * também. De baixo para cima:
 *
 *   base      a noite (ou o dia, quando a seção 1 desliga a base escura)
 *   manchas   cinco elipses compridas e inclinadas, borradas, que derivam
 *   raios     a faixa de raios verticais, como a cortina da aurora boreal
 *   grão      o chuvisco que esconde os degraus da luz
 *   véu       a sombra larga atrás da coluna de texto
 *
 * Cada camada obedece a um atributo data-au-* no elemento raiz.
 */
export default function Sky() {
  return (
    <div className={styles.sky} aria-hidden="true">
      <div className={styles.lights}>
        <span className={`${styles.curtain} ${styles.c1}`} />
        <span className={`${styles.curtain} ${styles.c2}`} />
        <span className={`${styles.curtain} ${styles.c3}`} />
        <span className={`${styles.curtain} ${styles.c4}`} />
        <span className={`${styles.curtain} ${styles.c5}`} />
        <div className={styles.rays}>
          <span />
        </div>
      </div>
      <div className={styles.grain} />
      <div className={styles.veil} />
    </div>
  )
}

/*
 * O sinal de "está pensando": as bordas da janela acendem por um instante,
 * como a Siri faz desde 2024. Vai direto no corpo da página para ficar acima
 * do menu. A chave (flash) recomeça a animação a cada troca.
 */
export function EdgeGlow({ flash }) {
  if (!flash) return null
  return createPortal(
    <div key={flash} className={styles.edge} aria-hidden="true">
      <span className={styles.edgeBlur}>
        <span className={styles.edgeSoft} />
      </span>
      <span className={styles.edgeLine} />
    </div>,
    document.body,
  )
}
