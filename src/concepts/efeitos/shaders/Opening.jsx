import { MATTERS, SCALE, SCALE_WORDS, SPEED, SPEED_WORDS } from './data.js'
import { useStats } from './useShader.js'
import ui from './parts/ui.module.css'
import styles from './opening.module.css'

const word = (list, v, min, max) =>
  list[Math.min(list.length - 1, Math.floor(((v - min) / (max - min)) * (list.length - 0.01)))]

/* Milhões de pixels, com uma casa decimal: "48,2 milhões". */
export const millions = (n) =>
  (n / 1e6).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })

/* Os números ao vivo: quantos pixels a placa de vídeo pinta por segundo e
   quantos quadros saem por segundo. */
export function Readout({ lab }) {
  const { pixels, fps } = useStats(lab)
  if (!lab.gl) return <p className={styles.readout}>Este navegador não deu acesso à placa de vídeo: o fundo está parado.</p>
  return (
    <p className={styles.readout}>
      {lab.paused ? (
        <span>
          <strong>Parada.</strong> Um quadro só, desenhado quando algo muda.
        </span>
      ) : (
        <>
          <span>
            <strong>{millions(pixels)} milhões</strong> de pixels por segundo
          </span>
          <span>
            <strong>{fps}</strong> quadros por segundo
          </span>
        </>
      )}
    </p>
  )
}

/*
 * A abertura é o laboratório. À esquerda, o título pintado pelo shader por
 * dentro das letras, num papel que o shader também pinta; à direita, os
 * controles que mudam a textura da página inteira, menu incluído.
 */
export default function Opening({ lab }) {
  return (
    <div className={styles.opening}>
      <div ref={lab.heroRef} className={styles.hero}>
        <p className={styles.eyebrow}>3D e efeitos</p>
        <div className={styles.name} aria-hidden="true">
          {/* O texto existe, mas transparente: quem pinta as letras é o shader. */}
          <span ref={lab.titleRef} className={styles.painted}>
            Shaders
          </span>
          <span className={styles.rest}>e texturas vivas</span>
        </div>
        <p className={styles.lede}>
          Um shader é um programa pequeno que a placa de vídeo roda para cada pixel da tela, muitas vezes por
          segundo. Ele não guarda imagem nenhuma: calcula a cor de cada ponto na hora. Esta página inteira é
          pintada assim, inclusive as letras ali em cima. Passe o mouse ou o dedo.
        </p>
      </div>

      <div className={`${ui.sheet} ${styles.lab}`} role="group" aria-labelledby="sh-lab-titulo">
        <p className={styles.eyebrow}>Laboratório</p>
        <h2 id="sh-lab-titulo" className={styles.labTitle}>
          Mude a matéria desta página
        </h2>

        {lab.stillByDevice && (
          <p className={styles.note}>
            Seu aparelho pede menos movimento, então a textura começou parada. Solte quando quiser.
          </p>
        )}

        <fieldset className={styles.group}>
          <legend className={styles.legend}>Matéria</legend>
          <div className={styles.matters}>
            {MATTERS.map((m) => (
              <label key={m.id} className={styles.matter}>
                <input
                  type="radio"
                  name="sh-materia"
                  checked={lab.matter === m.id}
                  onChange={() => lab.setMatter(m.id)}
                  className="sr-only"
                />
                <span className={styles.matterFace}>
                  <span className={styles.swatch} style={{ background: m.swatch }} aria-hidden="true" />
                  <span className={styles.matterName}>{m.name}</span>
                  <span className={styles.matterCaption}>{m.caption}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className={styles.ranges}>
          <label className={styles.group}>
            <span className={styles.legend}>
              Escala: <strong>{word(SCALE_WORDS, lab.scale, SCALE.min, SCALE.max)}</strong>
            </span>
            <input
              type="range"
              min={SCALE.min}
              max={SCALE.max}
              value={lab.scale}
              onChange={(e) => lab.setScale(e.target.value)}
              aria-valuetext={word(SCALE_WORDS, lab.scale, SCALE.min, SCALE.max)}
              className={ui.range}
            />
          </label>

          <label className={styles.group}>
            <span className={styles.legend}>
              Velocidade: <strong>{word(SPEED_WORDS, lab.speed, SPEED.min, SPEED.max)}</strong>
            </span>
            <input
              type="range"
              min={SPEED.min}
              max={SPEED.max}
              value={lab.speed}
              onChange={(e) => lab.setSpeed(e.target.value)}
              aria-valuetext={word(SPEED_WORDS, lab.speed, SPEED.min, SPEED.max)}
              className={ui.range}
            />
          </label>
        </div>

        <Readout lab={lab} />

        <div className={styles.actions}>
          <button
            type="button"
            className={`${ui.button} ${ui.solid}`}
            onClick={lab.togglePause}
            aria-pressed={lab.paused}
            disabled={!lab.gl}
          >
            {lab.paused ? 'Soltar a textura' : 'Parar a textura'}
          </button>
          <button type="button" className={ui.button} onClick={lab.reset} disabled={lab.pristine}>
            Voltar ao começo
          </button>
        </div>
      </div>
    </div>
  )
}
