import styles from './frame.module.css'

/*
 * A moldura de bloco, vestida do passado em vista: cantos de pão (70), tela
 * de tubo (80), janela de sistema (90) ou carcaça de plástico (Y2K). Dentro
 * dela fica o painel de leitura, calmo.
 *
 * A faixa de cima (barra de título, frente do aparelho, carcaça) muda de
 * desenho com o passado e tem sempre a mesma altura. Blocos que não precisam
 * dela passam faixa={false}.
 */

export function Faixa() {
  return (
    <div className={styles.band} aria-hidden="true">
      <span className={styles.bandStart} />
      <span className={styles.bandFill} />
      <span className={styles.bandEnd} />
    </div>
  )
}

export default function Frame({ faixa = true, className = '', children }) {
  return (
    <div className={`${styles.frame} ${className}`}>
      {faixa && <Faixa />}
      {children}
    </div>
  )
}
