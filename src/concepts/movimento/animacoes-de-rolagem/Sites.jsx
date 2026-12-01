import { useEffect, useId, useRef, useState } from 'react'
import { SITES } from './data.js'
import { countTo, useCrossing } from './motion.js'
import shared from './parts/shared.module.css'
import Title from './parts/Title.jsx'
import styles from './sites.module.css'

/*
 * Seis sites, medidos: o conceito no mundo real.
 *
 * Uma galeria que rola de lado e encaixa cartão por cartão. A rolagem é a do
 * próprio navegador (arrasto, toque, setas do teclado ou os dois botões), e o
 * indicador embaixo acompanha a posição dela, também por conta do navegador.
 *
 * Em cada cartão, a barra desenha a altura da página, em janelas, e o trecho
 * escuro é quanto dela passa com uma cena presa. O último cartão é esta
 * página, medida do mesmo jeito.
 *
 * Três movimentos, três relógios: os números correm quando a galeria entra na
 * janela (disparados); as barras crescem com a rolagem da página (amarradas);
 * e cada cartão se inclina conforme a posição dele na galeria (amarrado à
 * rolagem de lado).
 */

// A página mais comprida das medidas: a barra dela ocupa a largura toda.
const LONGEST = 100

// As medidas desta página (1440 × 900 px, versão publicada): 13,5 janelas de
// altura, 1,75 delas com a cena presa.
const THIS_PAGE = { windows: 13, pinned: 1.75 }

function HeightBar({ windows, pinned }) {
  return (
    <span className={styles.bar} aria-hidden="true">
      <span className={styles.barPage} style={{ width: `${(windows / LONGEST) * 100}%` }}>
        {pinned > 0 && <span className={styles.barPinned} style={{ width: `${(pinned / windows) * 100}%` }} />}
      </span>
    </span>
  )
}

export default function Sites({ motion }) {
  const headingId = useId()
  const viewportRef = useRef(null)

  // Quando a galeria entra na janela, os números de altura correm até o
  // valor, uma vez. O valor final já está escrito desde o começo.
  useCrossing(
    viewportRef,
    0.86,
    () => {
      viewportRef.current.querySelectorAll('[data-count]').forEach((number) => {
        countTo(number, { from: 0, to: Number(number.dataset.count), duration: 900, format: String })
      })
    },
    motion.motionOn,
  )

  // Em que ponta a galeria está: o botão que não tem para onde ir se apaga.
  const [edge, setEdge] = useState('start')
  useEffect(() => {
    const viewport = viewportRef.current
    const read = () => {
      const max = viewport.scrollWidth - viewport.clientWidth
      setEdge(viewport.scrollLeft <= 2 ? 'start' : viewport.scrollLeft >= max - 2 ? 'end' : 'middle')
    }
    read()
    viewport.addEventListener('scroll', read, { passive: true })
    window.addEventListener('resize', read)
    return () => {
      viewport.removeEventListener('scroll', read)
      window.removeEventListener('resize', read)
    }
  }, [])

  // Os botões andam um cartão por vez; o encaixe faz o resto. Apagado, o
  // botão continua recebendo o foco do teclado (quem chegou à ponta apertando
  // "Próximo" não perde o lugar), só não faz nada.
  function step(direction) {
    if (edge === (direction < 0 ? 'start' : 'end')) return
    const viewport = viewportRef.current
    const card = viewport.querySelector('li')
    const gap = parseFloat(getComputedStyle(card.parentElement).columnGap) || 0
    viewport.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: motion.motionOn ? 'smooth' : 'auto',
    })
  }

  return (
    <section
      className={`${shared.tone} ${shared.block} ${styles.sites}`}
      data-hue={240}
      style={{ '--h': 240 }}
      aria-labelledby={headingId}
    >
      <div className={shared.wrap}>
        <Title id={headingId}>Seis sites, medidos</Title>
        <p className={shared.lead}>
          Abrimos cada página em 1º de dezembro de 2026, numa janela de 1440 por 900, e rolamos até
          o fim.
        </p>
        <p className={`${shared.body} ${styles.how}`}>
          Arraste para o lado: a galeria encaixa cartão por cartão. A barra é a altura da página;
          o trecho escuro, o que passa com uma cena presa.
        </p>
      </div>

      <div
        ref={viewportRef}
        className={styles.viewport}
        role="region"
        aria-label="Sites medidos, em galeria"
        tabIndex={0}
      >
        <ul className={styles.track}>
          {SITES.map((site) => (
            <li key={site.name} className={styles.card}>
              <h3 className={shared.h3}>
                <a href={site.href} target="_blank" rel="noreferrer">
                  {site.name}
                  <span className="sr-only"> (nova aba)</span>
                </a>
              </h3>
              <p className={styles.kind}>{site.by ? `${site.kind}, ${site.by}` : site.kind}</p>
              <p className={styles.height}>
                <b data-count={site.windows}>{site.windows}</b> janelas de altura
              </p>
              <HeightBar windows={site.windows} pinned={site.pinned} />
              <ul className={styles.facts}>
                {site.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </li>
          ))}

          <li className={`${styles.card} ${styles.self}`}>
            <h3 className={shared.h3}>Esta página</h3>
            <p className={styles.kind}>Tela do guia</p>
            <p className={styles.height}>
              <b data-count={THIS_PAGE.windows}>{THIS_PAGE.windows}</b> janelas de altura
            </p>
            <HeightBar windows={THIS_PAGE.windows} pinned={THIS_PAGE.pinned} />
            <ul className={styles.facts}>
              <li>Uma cena presa, de quase duas janelas</li>
              <li>Só as seis entradas esperam a rolagem</li>
              <li>Quem anima é o navegador</li>
            </ul>
          </li>
        </ul>
      </div>

      <div className={`${shared.wrap} ${styles.controls}`}>
        <button
          type="button"
          className={shared.button}
          aria-disabled={edge === 'start'}
          onClick={() => step(-1)}
        >
          Anterior
        </button>
        <button
          type="button"
          className={shared.button}
          aria-disabled={edge === 'end'}
          onClick={() => step(1)}
        >
          Próximo
        </button>
        <span className={styles.gauge} aria-hidden="true">
          <span className={styles.gaugeFill} />
        </span>
      </div>
    </section>
  )
}
