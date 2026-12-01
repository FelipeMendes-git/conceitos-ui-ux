import { useEffect, useId, useRef, useState } from 'react'
import { ENTRANCES, LIGHT_TEXT } from './data.js'
import { formatNumber, watchScroll } from './motion.js'
import shared from './parts/shared.module.css'
import Title from './parts/Title.jsx'
import styles from './signals.module.css'

/*
 * O que a página lê da sua rolagem: os quatro sinais.
 *
 * Toda animação de rolagem responde a uma coisa que a página consegue ler do
 * gesto. O painel mostra as quatro ao vivo e gruda no alto do bloco; abaixo
 * dele, um trecho por sinal, cada um com uma peça que usa aquele sinal:
 *
 *   entrou na janela  as seis entradas (disparadas, uma vez)
 *   quanto já rolou   o parágrafo que acende e o traço que se desenha (amarrados)
 *   para onde vai     o próprio painel, que fecha ao descer e abre ao subir
 *   com que pressa    o título do trecho, que inclina com a velocidade
 */

// O nome curto de cada trecho, do tamanho de uma casa do painel.
const PARTS = ['a entrada', 'a posição', 'o sentido', 'a pressa']
const WORDS = LIGHT_TEXT.split(' ')
// A linha que cada cartão de entrada cruza para tocar: 0 é o alto da janela, 1 o pé.
const TILE_LINE = 0.8

export default function Signals({ motion }) {
  const headingId = useId()
  const sectionRef = useRef(null)
  const panelRef = useRef(null)
  const partRefs = useRef([])
  const positionRef = useRef(null)
  const shareRef = useRef(null)
  const whereRef = useRef(null)
  const directionRef = useRef(null)
  const speedRef = useRef(null)
  const speedBarRef = useRef(null)
  const leanRef = useRef(null)

  const tilesRef = useRef(null)
  const [tilesRun, setTilesRun] = useState(0)
  const { motionOn } = motion

  /*
   * Cada cartão dispara sozinho, quando ele mesmo cruza a linha (a 80% da
   * altura da janela, de cima para baixo), e não a grade inteira de uma vez.
   * No celular a grade tem três andares: disparados juntos, os de baixo
   * terminavam fora da janela e quem chegava neles só via cartões parados.
   * Cartão que já passou da linha quando a página abre também toca.
   */
  useEffect(() => {
    const list = tilesRef.current
    if (!list || !motionOn) return undefined
    const items = [...list.children]
    const play = (item) => {
      item.dataset.seen = 'true'
    }
    if (!('IntersectionObserver' in window)) {
      items.forEach(play)
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const above = entry.boundingClientRect.top < window.innerHeight * TILE_LINE
          if (!entry.isIntersecting && !above) return
          observer.unobserve(entry.target)
          play(entry.target)
        })
      },
      { rootMargin: `0px 0px -${Math.round((1 - TILE_LINE) * 100)}% 0px`, threshold: 0 },
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [tilesRun, motionOn])

  // Para repetir, os cartões são trocados por novos, que entram de novo: os
  // que estão na janela tocam na hora, os outros quando chegarem à linha.
  function replayTiles() {
    setTilesRun((run) => run + 1)
  }

  // Os quatro sinais, escritos no painel a cada passo da rolagem.
  useEffect(() => {
    const lean = leanRef.current

    const stop = watchScroll((signal) => {
      const section = sectionRef.current
      if (!section) return
      const box = section.getBoundingClientRect()
      // Longe da janela, o painel não precisa trabalhar; o título só endireita.
      if (box.bottom < -200 || box.top > window.innerHeight + 200) {
        lean.style.setProperty('--lean', '0')
        return
      }

      positionRef.current.textContent = `${formatNumber(Math.round(signal.y))} px`
      shareRef.current.textContent = `${Math.round(signal.progress * 100)}%`

      // Qual dos quatro trechos passa pelo meio da janela.
      const middle = window.innerHeight / 2
      let where = 'nenhum'
      partRefs.current.forEach((part, index) => {
        if (!part) return
        const rect = part.getBoundingClientRect()
        if (rect.top <= middle && rect.bottom >= middle) where = PARTS[index]
      })
      whereRef.current.textContent = where

      const moving = signal.speed !== 0
      directionRef.current.textContent = !moving ? 'parado' : signal.direction > 0 ? 'descendo' : 'subindo'
      // O painel guarda o último sentido: é ele que decide se a gaveta abre.
      if (signal.direction !== 0) panelRef.current.dataset.dir = signal.direction > 0 ? 'down' : 'up'

      const speed = Math.abs(signal.speed)
      speedRef.current.textContent = `${formatNumber(Math.round(speed / 10) * 10)} px/s`
      speedBarRef.current.style.transform = `scaleX(${Math.min(1, speed / 5000).toFixed(3)})`

      // O título de "Com que pressa" inclina no sentido do gesto.
      const tilt = motionOn ? Math.max(-22, Math.min(22, signal.speed / 90)) : 0
      lean.style.setProperty('--lean', tilt.toFixed(2))
    })

    return () => {
      stop()
      lean.style.removeProperty('--lean')
    }
  }, [motionOn])

  return (
    <section
      ref={sectionRef}
      className={`${shared.tone} ${shared.block}`}
      data-hue={325}
      style={{ '--h': 325 }}
      aria-labelledby={headingId}
    >
      <div className={shared.wrap}>
        <Title id={headingId}>O que a página lê da sua rolagem</Title>
        <p className={shared.lead}>
          Quatro sinais. Toda animação de rolagem é uma resposta a um deles, e o painel mostra os
          quatro ao vivo.
        </p>
      </div>

      {/* O painel: gruda no alto enquanto o bloco passa. Os números mudam a
          cada passo, então ficam fora do leitor de tela, que recebe a frase. */}
      <div ref={panelRef} className={`${shared.wrap} ${styles.panel}`} data-dir="down">
        <p className="sr-only">
          Painel ao vivo com os quatro sinais da sua rolagem: a posição, o trecho que está na
          janela, o sentido e a velocidade.
        </p>
        <dl className={styles.cells} aria-hidden="true">
          <div className={styles.cell}>
            <dt>Onde</dt>
            <dd>
              <b ref={positionRef}>0 px</b> <span ref={shareRef}>0%</span>
            </dd>
          </div>
          <div className={styles.cell}>
            <dt>Na janela</dt>
            <dd>
              <b ref={whereRef}>nenhum</b>
            </dd>
          </div>
          <div className={styles.cell}>
            <dt>Para onde</dt>
            <dd>
              <b ref={directionRef}>parado</b>
            </dd>
          </div>
          <div className={styles.cell}>
            <dt>Pressa</dt>
            <dd>
              <b ref={speedRef}>0 px/s</b>
              <span className={styles.meter}>
                <span ref={speedBarRef} className={styles.meterFill} />
              </span>
            </dd>
          </div>
        </dl>
        <div className={styles.drawerClip} aria-hidden="true">
          <p className={styles.drawer}>Você subiu: a gaveta abriu. Desça, e ela fecha.</p>
        </div>
      </div>

      {/* 1. Entrou na janela */}
      <div ref={(element) => (partRefs.current[0] = element)} className={`${shared.wrap} ${styles.part}`}>
        <div className={styles.partText}>
          <h3 className={shared.h3}>Entrou na janela</h3>
          <p className={shared.body}>
            O sinal mais usado: o bloco cruzou uma linha, a animação dispara. São seis entradas
            clássicas, cada uma feita nela mesma. Os testes de uso pedem que durem menos de meio
            segundo e toquem uma vez só.
          </p>
          <button type="button" className={shared.button} onClick={replayTiles} disabled={!motionOn}>
            Tocar de novo
          </button>
          {!motionOn && (
            <p className={shared.small}>Com o movimento reduzido, as entradas não tocam.</p>
          )}
        </div>
        <ul
          key={tilesRun}
          ref={tilesRef}
          className={styles.tiles}
          data-armed={motionOn || undefined}
        >
          {ENTRANCES.map((entrance, index) => (
            <li key={entrance.kind}>
              {/* A coluna do cartão na grade de três (computador) e na de
                  dois (celular): cartões do mesmo andar saem um atrás do outro. */}
              <div
                className={styles.tile}
                data-kind={entrance.kind}
                style={{ '--col3': index % 3, '--col2': index % 2 }}
              >
                <strong>{entrance.name}</strong>
                <span>{entrance.note}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* 2. Quanto já rolou */}
      <div ref={(element) => (partRefs.current[1] = element)} className={`${shared.wrap} ${styles.part}`}>
        <div className={styles.partText}>
          <h3 className={shared.h3}>Quanto já rolou</h3>
          <p className={shared.body}>
            A barra fina no alto e a cor desta página usam este sinal: as duas são a sua posição.
          </p>
        </div>
        <div className={styles.lightBox}>
          <p className={styles.light} style={{ '--n': WORDS.length }}>
            {WORDS.map((word, index) => (
              <span key={index} style={{ '--i': index }}>
                {word}{' '}
              </span>
            ))}
          </p>
          <svg className={styles.stroke} viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 2 H100" pathLength="1" />
          </svg>
        </div>
      </div>

      {/* 3 e 4. Para onde vai, e com que pressa */}
      <div className={`${shared.wrap} ${styles.pair}`}>
        <div ref={(element) => (partRefs.current[2] = element)} className={styles.partText}>
          <h3 className={shared.h3}>Para onde você vai</h3>
          <p className={shared.body}>
            Quem desce quer espaço; quem sobe costuma procurar o menu. O painel dos sinais faz
            isso: role para cima e uma gaveta abre embaixo dele. É o que fazem a barra dos
            aplicativos no Android e o título grande no iPhone.
          </p>
        </div>
        <div ref={(element) => (partRefs.current[3] = element)} className={styles.partText}>
          <h3 ref={leanRef} className={`${shared.h3} ${styles.lean}`}>
            Com que pressa
          </h3>
          <p className={shared.body}>
            Role rápido: o título acima inclina com a velocidade e endireita quando você para. É
            enfeite puro, e o primeiro a cortar.
          </p>
        </div>
      </div>
    </section>
  )
}
