import { BOUNCE, BOUNCE_WORDS, TITLE_WORDS, WORLDS } from './data.js'
import { useStats } from './useLab.js'
import ui from './parts/ui.module.css'
import styles from './opening.module.css'

const word = (list, v, min, max) =>
  list[Math.min(list.length - 1, Math.floor(((v - min) / (max - min)) * (list.length - 0.01)))]

/* As bolas do título, uma por letra. Cada bola guarda a palavra e a posição
   na palavra; o motor decide as linhas conforme a largura da caixa. */
const BALLS = TITLE_WORDS.flatMap((w, word) => [...w].map((letter, index) => ({ letter, word, index }))).map(
  (b, i) => ({ ...b, tone: i % 4 }),
)

/* Os números ao vivo: quantas letras se mexem e quantos quadros por
   segundo o aparelho calcula. Quando tudo para, a cena dorme. */
export function Readout({ lab }) {
  const { awake, fps, asleep } = useStats(lab)
  return (
    <p className={styles.readout}>
      <span>
        <strong>{awake}</strong> de {BALLS.length} letras em movimento
      </span>
      <span>{asleep ? <strong>cena dormindo</strong> : <><strong>{fps}</strong> quadros por segundo</>}</span>
    </p>
  )
}

/*
 * A abertura é o laboratório. À esquerda, a caixa onde o título vive, feito
 * de bolas com letras: dá para arrastar e jogar. À direita, os controles que
 * mudam a física da página inteira, menu incluído.
 */
export default function Opening({ lab }) {
  const loose = lab.off.includes('mola')

  return (
    <div className={styles.opening}>
      <div className={`${ui.panel} ${styles.hero}`}>
        <p className={styles.kicker}>3D e efeitos</p>
        <div ref={lab.arenaRef} className={styles.arena} data-paused={lab.paused} aria-hidden="true">
          <span className={styles.floor} />
          {BALLS.map((b, i) => (
            <span
              key={i}
              className={styles.ball}
              data-ball={i}
              data-word={b.word}
              data-index={b.index}
              data-tone={b.tone}
            >
              <span className={styles.letter}>{b.letter}</span>
            </span>
          ))}
        </div>
        <div className={styles.heroFoot}>
          <p className={styles.lede}>
            Peso, mola, quique e atrito calculados a cada quadro, para a interface responder como um objeto. Arraste
            uma letra e jogue.
          </p>
          <button type="button" className={`${ui.button} ${ui.solid}`} onClick={() => lab.togglePiece('mola')}>
            {loose ? 'Montar o título' : 'Soltar as letras'}
          </button>
        </div>
      </div>

      <div className={`${ui.panel} ${styles.lab}`} role="group" aria-labelledby="fi-lab-titulo">
        <h2 id="fi-lab-titulo" className={styles.labTitle}>
          Mude a física desta página
        </h2>

        {lab.stillByDevice && (
          <p className={styles.note}>
            Seu aparelho pede menos movimento, então tudo começou parado. Solte quando quiser.
          </p>
        )}

        <fieldset className={styles.group}>
          <legend className={styles.legend}>Mundo</legend>
          <div className={styles.worlds}>
            {WORLDS.map((w) => (
              <label key={w.id} className={ui.option}>
                <input
                  type="radio"
                  name="fi-mundo"
                  checked={lab.world === w.id}
                  onChange={() => lab.setWorld(w.id)}
                  className="sr-only"
                />
                <span className={ui.optionFace}>
                  <span className={ui.optionName}>
                    {w.name}
                    <span className={styles.g}>{w.g.toLocaleString('pt-BR')} g</span>
                  </span>
                  <span className={ui.optionCaption}>{w.caption}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className={styles.side}>
        <label className={styles.group}>
          <span className={styles.legend}>
            Quique: <strong>{word(BOUNCE_WORDS, lab.bounce, BOUNCE.min, BOUNCE.max)}</strong>
          </span>
          <input
            type="range"
            min={BOUNCE.min}
            max={BOUNCE.max}
            value={lab.bounce}
            onChange={(e) => lab.setBounce(e.target.value)}
            aria-valuetext={word(BOUNCE_WORDS, lab.bounce, BOUNCE.min, BOUNCE.max)}
            className={ui.range}
          />
        </label>

        <Readout lab={lab} />

        <div className={styles.actions}>
          <button type="button" className={`${ui.button} ${ui.solid}`} onClick={lab.shake}>
            Sacudir
          </button>
          <button type="button" className={ui.button} onClick={lab.togglePause} aria-pressed={lab.paused}>
            {lab.paused ? 'Soltar a física' : 'Parar tudo'}
          </button>
          <button type="button" className={ui.button} onClick={lab.reset} disabled={lab.pristine}>
            Voltar ao começo
          </button>
        </div>
        </div>
      </div>
    </div>
  )
}
