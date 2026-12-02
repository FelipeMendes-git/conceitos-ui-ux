import styles from './opening.module.css'

/* A abertura avisa que a página engana e dá a saída, sempre num clique só. */
export default function Opening({ lab }) {
  return (
    <div className={styles.opening}>
      <p className={styles.theme}>Experiência do usuário</p>
      <p className={styles.title} aria-hidden="true">
        Dark
        <br />
        patterns
      </p>
      <div className={styles.under}>
        <p className={styles.lede}>
          São escolhas de desenho feitas para você decidir contra a própria vontade: assinar, pagar, aceitar ou ficar.
        </p>
        <div>
          <p className={styles.status}>
            {lab.tricky
              ? 'Esta página está usando seis truques com você. Nenhum cobra nem envia nada.'
              : 'Os seis truques estão desligados. Compare as mesmas peças, agora honestas.'}
          </p>
          <button type="button" className={styles.toggle} onClick={lab.toggle}>
            {lab.tricky ? 'Desligar os truques' : 'Ligar os truques'}
          </button>
        </div>
      </div>
    </div>
  )
}
