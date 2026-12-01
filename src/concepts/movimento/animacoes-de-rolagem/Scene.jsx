import { useEffect, useId, useRef } from 'react'
import { MILESTONES } from './data.js'
import { formatNumber, NATIVE_SCROLL, useMedia, watchScroll } from './motion.js'
import shared from './parts/shared.module.css'
import Title from './parts/Title.jsx'
import styles from './scene.module.css'

/*
 * Uma cena presa: a única cena fixada da tela.
 *
 * O palco para na janela enquanto a rolagem continua, e quem anda é o
 * conteúdo: os seis marcos da animação de rolagem na web passam de lado. Um
 * medidor diz quanta rolagem a cena já gastou, porque esse é o preço dela: a
 * página fica mais comprida sem mostrar mais nada.
 *
 * A cena só prende quando três coisas são verdade: a janela é larga e alta o
 * bastante, o movimento está ligado e o navegador anima pela rolagem. Fora
 * disso (no celular, por exemplo, onde os testes de uso pedem para não
 * prender), os marcos viram uma lista comum, na mesma ordem.
 */

// Abaixo disto, a cena não prende.
const ROOMY = '(min-width: 901px) and (min-height: 38rem)'

export default function Scene({ motion }) {
  const headingId = useId()
  const sceneRef = useRef(null)
  const stageRef = useRef(null)
  const meterRef = useRef(null)
  const roomy = useMedia(ROOMY)
  const pinned = roomy && motion.motionOn && NATIVE_SCROLL

  // O medidor: quantas janelas de rolagem já passaram com a cena parada.
  useEffect(() => {
    if (!pinned) return undefined
    return watchScroll(() => {
      const scene = sceneRef.current
      const stage = stageRef.current
      if (!scene || !stage) return
      const held = scene.offsetHeight - stage.offsetHeight
      const spent = Math.min(held, Math.max(0, -scene.getBoundingClientRect().top))
      meterRef.current.textContent = formatNumber(spent / window.innerHeight, 1)
    })
  }, [pinned])

  return (
    <section
      ref={sceneRef}
      className={`${shared.tone} ${styles.scene}`}
      data-hue={290}
      style={{ '--h': 290, '--n': MILESTONES.length }}
      data-pinned={pinned || undefined}
      aria-labelledby={headingId}
    >
      <div ref={stageRef} className={styles.stage}>
        <header className={`${shared.wrap} ${styles.header}`}>
          <div>
            <Title id={headingId}>Uma cena presa</Title>
            <p className={shared.lead}>
              {pinned
                ? 'A página parou. Você continua rolando, e quem anda é o conteúdo: seis marcos da animação de rolagem, de lado.'
                : 'Numa janela larga, este trecho para no lugar e os seis marcos da animação de rolagem passam de lado.'}
            </p>
          </div>
          {pinned && (
            <p className={styles.meter}>
              {/* O número muda a cada passo; o leitor de tela recebe a frase fixa. */}
              <span aria-hidden="true">
                <b ref={meterRef}>0,0</b> janela de rolagem gasta aqui
              </span>
              <span className="sr-only">Esta cena consome cerca de duas janelas de rolagem.</span>
            </p>
          )}
        </header>

        <div className={`${shared.wrap} ${styles.track}`}>
          <ol className={styles.belt}>
            {MILESTONES.map((milestone, index) => (
              <li key={milestone.year} style={{ '--i': index }}>
                <span className={styles.year}>{milestone.year}</span>
                <h3 className={shared.h3}>{milestone.title}</h3>
                <p>{milestone.text}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* O trilho da cena: enche da esquerda para a direita enquanto ela
            está presa, e mostra quanto falta para soltar. */}
        {pinned && (
          <div className={`${shared.wrap} ${styles.rail}`} aria-hidden="true">
            <span className={styles.railFill} />
          </div>
        )}

        <p className={`${shared.wrap} ${styles.note}`}>
          {pinned
            ? 'Texto curto, de propósito: cena presa não é lugar de leitura longa.'
            : !motion.motionOn
              ? 'Com o movimento reduzido, ela não prende.'
              : !NATIVE_SCROLL
                ? 'Neste navegador ela não prende: ele ainda não anima pela rolagem sozinho.'
                : 'Aqui ela não prende: em tela pequena, os testes de uso pedem rolagem comum.'}
        </p>
      </div>
    </section>
  )
}
