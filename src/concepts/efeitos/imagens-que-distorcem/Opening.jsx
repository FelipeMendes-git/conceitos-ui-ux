import { useState } from 'react'
import { EFFECTS, HERO_SEQUENCE, PHOTOS, STRENGTH, STRENGTH_WORDS } from './data.js'
import Photo from './parts/Photo.jsx'
import ui from './parts/ui.module.css'
import styles from './opening.module.css'

const strengthWord = (v) =>
  STRENGTH_WORDS[Math.min(STRENGTH_WORDS.length - 1, Math.floor((v / STRENGTH.max) * STRENGTH_WORDS.length))]

/* A foto grande da abertura, que troca derretendo uma na outra. */
function Hero() {
  const [step, setStep] = useState(0)
  const photo = PHOTOS[HERO_SEQUENCE[step]]

  return (
    <figure className={styles.hero}>
      <Photo src={photo.src} alt={photo.alt} className={styles.heroPhoto} eager />
      <figcaption className={styles.caption}>
        <span className={ui.tag}>
          {String(step + 1).padStart(2, '0')} / {String(HERO_SEQUENCE.length).padStart(2, '0')}
        </span>
        <span className={styles.place} aria-live="polite">
          {photo.place} <span className={ui.tag}>{photo.where}</span>
        </span>
        <button
          type="button"
          className={`${ui.button} ${styles.swap}`}
          onClick={() => setStep((s) => (s + 1) % HERO_SEQUENCE.length)}
        >
          Trocar a foto
          <svg className={ui.arrow} viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </button>
      </figcaption>
    </figure>
  )
}

/* O laboratório: o efeito, a força e o botão de parar. Valem para todas as
   fotos da página de uma vez. */
function Lab({ lab }) {
  return (
    <div className={styles.lab} role="group" aria-labelledby="id-lab-titulo">
      <p className={ui.tag}>Laboratório</p>
      <h2 id="id-lab-titulo" className={styles.labTitle}>
        Mude todas as fotos desta página
      </h2>

      {lab.stillByDevice && (
        <p className={styles.note}>Seu aparelho pede menos movimento, então as fotos começaram paradas.</p>
      )}

      <fieldset className={styles.group}>
        <legend className={styles.legend}>Efeito</legend>
        <div className={styles.effects}>
          {EFFECTS.map((e, i) => (
            <label key={e.id} className={styles.effect}>
              <input
                type="radio"
                name="id-efeito"
                checked={lab.effect === e.id}
                onChange={() => lab.setEffect(e.id)}
                className="sr-only"
              />
              <span className={styles.effectFace}>
                <span className={styles.effectNumber} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={styles.effectName}>{e.name}</span>
                <span className={styles.effectCaption}>{e.caption}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className={styles.group}>
        <span className={styles.legend}>
          Força: <strong>{strengthWord(lab.strength)}</strong>
        </span>
        <input
          type="range"
          min={STRENGTH.min}
          max={STRENGTH.max}
          value={lab.strength}
          onChange={(e) => lab.setStrength(e.target.value)}
          aria-valuetext={strengthWord(lab.strength)}
          className={ui.range}
          style={{ '--fill': `${lab.strength}%` }}
          disabled={lab.paused}
        />
      </label>

      <div className={styles.actions}>
        <button type="button" className={`${ui.button} ${ui.solid}`} onClick={lab.togglePause} aria-pressed={lab.paused}>
          {lab.paused ? 'Soltar as fotos' : 'Parar as fotos'}
        </button>
        <button type="button" className={ui.button} onClick={lab.reset} disabled={lab.pristine}>
          Voltar ao começo
        </button>
      </div>
    </div>
  )
}

/*
 * A abertura: o nome grande, a foto que troca e o laboratório ao lado dela.
 */
export default function Opening({ lab }) {
  return (
    <div className={styles.opening}>
      <div className={styles.head}>
        <p className={ui.tag}>3D e efeitos</p>
        <p className={styles.title} aria-hidden="true">
          Imagens que se <em>distorcem</em>
        </p>
        <p className={styles.lede}>
          Uma foto que ondula sob o mouse, entorta quando a página corre ou derrete em outra. O arquivo continua o
          mesmo: o navegador redesenha cada pixel um pouco fora do lugar, dezenas de vezes por segundo. Todas as
          fotos desta página fazem isso. Passe o mouse ou o dedo.
        </p>
      </div>

      <div className={styles.stage}>
        <Hero />
        <Lab lab={lab} />
      </div>
    </div>
  )
}
