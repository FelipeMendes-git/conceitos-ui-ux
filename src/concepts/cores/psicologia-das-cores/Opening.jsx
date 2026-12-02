import { toneSample } from './clima.js'
import { HUES, TONES } from './data.js'
import Signal, { SIGNAL_WORDS } from './parts/Signal.jsx'
import styles from './opening.module.css'

/*
 * A abertura é o laboratório "O clima". Uma cor e um tom pintam a página
 * inteira, do menu ao rodapé. Ao lado, a leitura: o clima que as pesquisas
 * de tom associam à escolha e o que as pessoas sentem ao ler o nome da cor.
 * O aviso de nota embaixo não muda: é a lição do laboratório.
 */
export default function Opening({ lab }) {
  const { hue, tone, feel } = lab

  return (
    <section id="abertura" className={styles.opening} aria-labelledby="abertura-titulo">
      <p className={styles.eyebrow}>Cores</p>
      <h1 id="abertura-titulo" className={styles.title}>
        Psicologia das cores
      </h1>
      <p className={styles.lede}>
        A cor chega antes da palavra. Escolha uma cor e um tom: a página inteira muda de clima, e o texto continua
        o mesmo.
      </p>

      <div className={styles.lab}>
        <div className={styles.controls}>
          <fieldset className={styles.group}>
            <legend className={styles.legend}>A cor</legend>
            <div className={styles.hues}>
              {HUES.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  className={styles.hue}
                  aria-pressed={h.id === hue.id}
                  onClick={() => lab.chooseHue(h.id)}
                >
                  <span className={styles.chip} style={{ background: toneSample(h, 'alegre') }} aria-hidden="true" />
                  {h.name}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className={styles.group}>
            <legend className={styles.legend}>O tom</legend>
            <div className={styles.tones}>
              {TONES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={styles.tone}
                  aria-pressed={t.id === tone.id}
                  onClick={() => lab.chooseTone(t.id)}
                >
                  <span className={styles.toneChip} style={{ background: toneSample(hue, t.id) }} aria-hidden="true" />
                  <span className={styles.toneName}>{t.name}</span>
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className={styles.reading}>
          <p className={styles.readingLabel}>O clima agora</p>
          <p className={styles.mood}>{tone.mood}.</p>
          <p className={styles.feel}>
            {hue.gray ? 'Cinza não tem intensidade: vivo ou apagado dá no mesmo. ' : ''}
            Quem lê a palavra <em>{hue.name.toLowerCase()}</em> costuma sentir{' '}
            <strong>
              {feel[0][0]} ({feel[0][1]}%)
            </strong>{' '}
            e{' '}
            <strong>
              {feel[1][0]} ({feel[1][1]}%)
            </strong>
            . Troque só o tom e veja: é ele que muda o clima.
          </p>
        </div>
      </div>

      <div className={styles.signals}>
        <Signal kind="nota">
          Os avisos desta página não mudam com o clima. O clima é da marca; o sinal é do site inteiro.
        </Signal>
        {/* O segundo aviso sempre ocupa o lugar, para a página não pular. */}
        {hue.signal ? (
          <Signal kind="atencao">
            A página agora tem a cor do aviso de {SIGNAL_WORDS[hue.signal].toLowerCase()}. O que separa um do outro
            é a palavra e a forma.
          </Signal>
        ) : (
          <Signal kind="certo">Nenhum aviso desta página tem a cor do fundo agora: clima e sinal não se confundem.</Signal>
        )}
      </div>
    </section>
  )
}
