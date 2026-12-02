import Scene from './Scene.jsx'
import Switcher, { statusText } from './Switcher.jsx'
import styles from './opening.module.css'

/*
 * A abertura: o título nos dois modos ao mesmo tempo, o seletor e a
 * ilustração que tem versão de dia e de noite.
 */
export default function Opening({ mode }) {
  return (
    <section id="abertura" className={styles.opening} aria-labelledby="abertura-titulo">
      <p className={styles.eyebrow}>Cores</p>
      {/* Cada palavra do título está vestida no próprio modo, em qualquer modo da página. */}
      <h1 id="abertura-titulo" className={styles.title}>
        <span className={styles.line}>
          Modo <span className={styles.wordLight}>claro</span>
        </span>{' '}
        <span className={styles.line}>
          e modo <span className={styles.wordDark}>escuro</span>
        </span>
      </h1>
      <p className={styles.lede}>
        Um site com os dois modos tem duas paletas, e cada cor de uma tem um par na outra, escolhido à mão. Não é
        inverter. Esta página tem os dois: troque e veja tudo mudar, do menu ao rodapé.
      </p>

      <Switcher mode={mode} />
      <p className={styles.status} aria-live="polite">
        {statusText(mode)}
      </p>

      <figure className={styles.scene}>
        <Scene />
        <figcaption className={styles.caption}>
          A ilustração também tem par. À noite não é o desenho de dia escurecido: é outro, com lua e janelas acesas.
        </figcaption>
      </figure>
    </section>
  )
}
