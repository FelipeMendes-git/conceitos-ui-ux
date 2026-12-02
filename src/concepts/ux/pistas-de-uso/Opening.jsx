import styles from './opening.module.css'

/*
 * O título é feito de controles que funcionam: "Pistas" é um botão que liga e
 * desliga todas, e "uso" é uma pega que desliza e muda a força delas na
 * página inteira. O controle de verdade é o do navegador, invisível por cima
 * do desenho: teclado e leitor de tela funcionam sem nada a mais.
 */
export default function Opening({ lab }) {
  const anyOff = lab.off.length > 0

  return (
    <div className={styles.opening}>
      <p className={styles.theme}>Experiência do usuário</p>

      <div className={styles.title}>
        <button
          type="button"
          className={styles.key}
          onClick={lab.toggleAll}
          aria-label={anyOff ? 'Ligar todas as pistas' : 'Desligar todas as pistas'}
        >
          Pistas
        </button>
        <span className={styles.of} aria-hidden="true">
          de
        </span>
        <span className={styles.rail} style={{ '--at': lab.force / 100 }}>
          <span className={styles.grip} aria-hidden="true">
            uso
          </span>
          <input
            type="range"
            min="0"
            max="100"
            value={lab.force}
            aria-label="Força das pistas"
            onChange={(e) => lab.setForce(Number(e.target.value))}
            className={styles.range}
          />
        </span>
      </div>

      <div className={styles.under}>
        <p className={styles.lede}>
          Pista de uso é o detalhe visual que conta, sem uma palavra, o que dá para fazer com cada coisa na tela.
        </p>
        <p className={styles.hint}>
          {anyOff
            ? 'Há pistas desligadas, e tudo continua funcionando. Aperte a palavra Pistas no título para trazer todas de volta.'
            : 'Você já sabia que o título se aperta e se arrasta? Foram as pistas. Aperte “Pistas” para apagar todas da página. Arraste “uso” para mudar a força delas.'}
        </p>
      </div>
    </div>
  )
}
