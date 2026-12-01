import { useId, useRef, useState } from 'react'
import { NATIVE_SCROLL, useCrossing } from './motion.js'
import shared from './parts/shared.module.css'
import Title from './parts/Title.jsx'
import styles from './clocks.module.css'

/*
 * Dois relógios: o que é a animação de rolagem, e o laboratório da tela.
 *
 * Duas placas iguais, lado a lado, viram com a mesma animação (os mesmos
 * quadros, no arquivo de estilo). O que muda é quem conta o tempo:
 *
 *   disparada  a rolagem só dá a partida; a placa vira sozinha, em meio segundo
 *   amarrada   a rolagem é o relógio; a placa anda, para e volta com a mão
 *
 * As duas linhas tracejadas ("partida" e "chegada") ficam presas à janela de
 * quem lê enquanto o bloco passa. O seletor de distância muda a chegada de
 * lugar: é a decisão que mais muda a sensação de uma animação amarrada.
 *
 * Um fio invisível no meio das placas (probe) é o que cruza as linhas: é ele
 * que dispara a primeira e mede o avanço da segunda.
 */

// A linha de partida, do alto da janela (0) ao pé (1). A mesma medida está
// no arquivo de estilo, em --start-line.
const START_LINE = 0.78

const DISTANCES = [
  { id: 'curta', label: 'Curta' },
  { id: 'media', label: 'Média' },
  { id: 'longa', label: 'Longa' },
]

function Slab({ clock, turned }) {
  return (
    <div className={styles.slabBox} aria-hidden="true">
      <div className={styles.slab} data-clock={clock} data-turned={turned}>
        <span className={`${styles.face} ${styles.front}`}>antes</span>
        <span className={`${styles.face} ${styles.next}`}>depois</span>
      </div>
    </div>
  )
}

export default function Clocks({ motion }) {
  const headingId = useId()
  const groupName = useId()
  const probeRef = useRef(null)
  const [distance, setDistance] = useState('media')
  const [turned, setTurned] = useState(false)

  useCrossing(probeRef, START_LINE, () => setTurned(true), motion.motionOn)

  // Para repetir, a placa volta ao começo e, um instante depois, vira de novo.
  function replay() {
    setTurned(false)
    window.setTimeout(() => setTurned(true), 80)
  }

  return (
    <section
      className={`${shared.tone} ${shared.block} ${styles.clocks}`}
      data-hue={5}
      style={{ '--h': 5 }}
      data-distance={distance}
      aria-labelledby={headingId}
    >
      <div className={shared.wrap}>
        <Title id={headingId}>Dois relógios</Title>
        <p className={shared.lead}>
          Uma animação comum começa e acaba sozinha, no tempo dela. Na animação de rolagem, quem dá
          a partida é você.
        </p>
        <p className={`${shared.body} ${styles.how}`}>
          Há duas maneiras de fazer isso, e cada placa abaixo faz uma. Role devagar, pare no meio,
          volte: as duas cruzam as mesmas linhas.
        </p>
      </div>

      <div className={`${shared.wrap} ${styles.lanes}`}>
        <span ref={probeRef} className={styles.probe} aria-hidden="true" />

        {/* As duas linhas, presas à janela. A faixa das placas é uma máscara:
            as linhas só aparecem onde cruzam as placas, e nunca riscam o texto. */}
        <div className={styles.band} aria-hidden="true">
          <div className={styles.marks}>
            <span className={`${styles.mark} ${styles.start}`}>
              <span>partida</span>
            </span>
            <span className={`${styles.mark} ${styles.end}`}>
              <span>chegada</span>
            </span>
          </div>
        </div>

        <div className={styles.slabA}>
          <p className={styles.readout} aria-hidden="true">
            no tempo: 0,5 s
          </p>
          <Slab clock="time" turned={motion.motionOn && turned} />
        </div>

        <div className={styles.slabB}>
          <p className={styles.readout} aria-hidden="true">
            na rolagem: <span className={styles.pct} />
          </p>
          <Slab clock="scroll" />
        </div>

        <div className={styles.textA}>
          <h3 className={shared.h3}>Disparada</h3>
          <p className={shared.body}>
            A rolagem só dá a partida. Cruzou a linha, a placa vira sozinha e não desvira.
          </p>
          <button type="button" className={shared.button} onClick={replay} disabled={!motion.motionOn}>
            Virar de novo
          </button>
        </div>

        <div className={styles.textB}>
          <h3 className={shared.h3}>Amarrada</h3>
          <p className={shared.body}>
            A rolagem é o relógio. A placa vira enquanto você rola, para quando você para e desvira
            quando você volta.
          </p>
          <fieldset className={styles.distance}>
            <legend>Distância até a chegada</legend>
            <div className={styles.options}>
              {DISTANCES.map((option) => (
                <label key={option.id} className={styles.option}>
                  <input
                    type="radio"
                    name={groupName}
                    value={option.id}
                    checked={distance === option.id}
                    onChange={() => setDistance(option.id)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      {/* Avisos que só existem quando as placas não podem se mexer. */}
      {!motion.motionOn && (
        <div className={`${shared.wrap} ${styles.notice}`}>
          <p className={shared.small}>Com o movimento reduzido, as placas ficam paradas.</p>
        </div>
      )}
      {motion.motionOn && !NATIVE_SCROLL && (
        <div className={`${shared.wrap} ${styles.notice}`}>
          <p className={shared.small}>
            Este navegador ainda não anima pela rolagem sozinho: a placa amarrada fica parada.
            Chrome, Safari e Firefox fazem isso desde outubro de 2026.
          </p>
        </div>
      )}

      <div className={`${shared.wrap} ${styles.notes}`}>
        <p className={shared.body}>
          <strong>Não é paralaxe.</strong> Camadas em velocidades diferentes são um dos usos, e têm
          tela própria.
        </p>
        <p className={shared.body}>
          <strong>Não é mexer na rolagem.</strong> Aqui a página anda no passo da sua mão; só o
          conteúdo reage.
        </p>
      </div>

      {/* Dois pares de marcas nas margens, na altura das linhas: ficam à vista
          enquanto as placas passam e mostram onde está a chegada. */}
      <div className={styles.ticks} aria-hidden="true">
        <span className={`${styles.tick} ${styles.start}`} />
        <span className={`${styles.tick} ${styles.end}`} />
      </div>
    </section>
  )
}
