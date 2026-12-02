import { fmt, grayForRatio } from './color.js'
import { CHART, THRESHOLDS } from './data.js'
import { MAX_RATIO, PAPER } from './ink.js'
import { Panel } from './Lab.jsx'
import styles from './opening.module.css'

/*
 * A abertura: título, a carta de contraste, os três números e o painel.
 *
 * A carta tem cores fixas: é a régua. Os 16 trios descem do preto no papel
 * até quase nada, em passos iguais para o olho (escala logarítmica). A barra
 * embaixo de cada trio diz para que ele serve: cheia, qualquer texto;
 * tracejada, só letra grande como esta; sem barra, nada.
 */
const STEPS = CHART.map((letters, i) => {
  const ratio = MAX_RATIO * (1.1 / MAX_RATIO) ** (i / (CHART.length - 1))
  return { letters, ratio, color: grayForRatio(PAPER, ratio), use: ratio >= 4.5 ? 'text' : ratio >= 3 ? 'large' : 'none' }
})

export default function Opening({ lab, panelRef }) {
  return (
    <section id="abertura" className={styles.opening} aria-labelledby="abertura-titulo">
      <div className={styles.head}>
        <p className={styles.eyebrow}>Cores</p>
        <h1 id="abertura-titulo" className={styles.title}>
          Contraste e leitura
        </h1>
        <p className={styles.lede}>
          Contraste é a diferença de luz entre a letra e o fundo. Vai de 1 para 1, quando as duas são iguais, a 21
          para 1, preto no branco. Esta página é o teste: o painel abaixo muda o contraste de todo o texto dela, do
          menu ao rodapé, e mede cada peça na hora.
        </p>
      </div>

      <figure className={styles.chart}>
        <ol className={styles.triplets} aria-hidden="true">
          {STEPS.map((s) => (
            <li key={s.letters} className={styles.triplet} data-use={s.use}>
              <span className={styles.letters} style={{ color: s.color }}>
                {s.letters}
              </span>
              <span className={styles.ratio}>{fmt(s.ratio)}</span>
            </li>
          ))}
        </ol>
        <figcaption className={styles.legend}>
          <span>
            Dezesseis trios do mesmo tamanho, cada um mais apagado, como nas cartas de contraste dos oftalmologistas.
          </span>
          <span className={styles.key}>
            <span className={styles.keyBar} data-use="text" aria-hidden="true" /> qualquer texto
          </span>
          <span className={styles.key}>
            <span className={styles.keyBar} data-use="large" aria-hidden="true" /> só letra grande, como esta
          </span>
          <span className={styles.key}>
            <span className={styles.keyBar} data-use="none" aria-hidden="true" /> não passa
          </span>
        </figcaption>
      </figure>

      <dl className={styles.thresholds}>
        {THRESHOLDS.map((t) => (
          <div key={t.ratio} className={styles.threshold}>
            <dt>
              {/* Cada número está escrito no próprio contraste. */}
              <span className={styles.big} style={{ color: grayForRatio(PAPER, t.ratio) }}>
                {fmt(t.ratio)}
              </span>
              <span className={styles.bigUnit}>para 1</span>
            </dt>
            <dd>{t.text}</dd>
          </div>
        ))}
      </dl>

      <Panel lab={lab} panelRef={panelRef} />
    </section>
  )
}
