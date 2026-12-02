import styles from './styles.module.css'

/*
 * A primeira dobra desta página. Ocupa exatamente a janela de quem lê, menos
 * a fatia em que aparece a metade de cima do próximo título.
 *
 * Cada abertura do laboratório reorganiza estas mesmas peças:
 *   promessa   como está
 *   clima      some tudo, menos uma palavra e a imagem
 *   espremida  entra na fila das colunas, junto com a página inteira
 *   falso      encolhe e ganha um pé de página
 */
export default function Opening({ lab, fold }) {
  if (lab.opening === 'clima') {
    return (
      <div className={`${styles.opening} ${styles.mood}`}>
        <h1 className="sr-only">Primeira dobra</h1>
        <p className={styles.moodWord}>Desdobre-se.</p>
      </div>
    )
  }

  return (
    <div className={styles.opening}>
      <div className={`${styles.wrap} ${styles.openingInner}`}>
        <p className={styles.theme}>Composição</p>
        <h1 className={styles.name}>Primeira dobra</h1>
        <div className={styles.pitch}>
          <p className={styles.promise}>É o que a pessoa vê antes de rolar. Ela decide ali se fica.</p>
          <div>
            <p className={styles.audience}>Para quem faz ou encomenda sites.</p>
            {lab.opening === 'promessa' && (
              <button type="button" className={styles.button} onClick={() => lab.choose('clima')}>
                Estragar esta abertura
              </button>
            )}
          </div>
        </div>
        {lab.opening === 'promessa' && (
          <p className={styles.meter}>
            A dobra é a borda de baixo da sua janela, a <b>{fold.height} px</b> do alto. Acima dela couberam{' '}
            <b>{Math.round(100 / fold.total)}%</b> da página.
          </p>
        )}
      </div>
      {lab.opening === 'falso' && <EndNote />}
    </div>
  )
}

/* O pé de página que mente: só existe em "Fundo falso", no fim de cada bloco. */
export function EndNote() {
  return (
    <p className={styles.endNote}>
      <span className={styles.wrap}>Obrigado pela visita.</span>
    </p>
  )
}
