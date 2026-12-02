import { useContext, useLayoutEffect, useRef } from 'react'
import { WayContext } from '../lab.js'
import styles from './picture.module.css'

/* Quanto da caixa a palavra ocupa. No "gigante" ela passa da caixa, e a borda
   corta as pontas; na "cena" sobra espaço para as letras tombarem. */
const FILL = { gigante: 1.06, cena: 0.94 }

/*
 * Uma palavra que é imagem. Ela mede a própria largura e cresce até ocupar a
 * caixa inteira (até o teto "max", em px). Sem "way", segue o jeito escolhido
 * no laboratório; com "way", fica fixa nele. Com "bleed", o
 * "gigante" vai até as bordas da janela.
 *
 * As letras vão separadas para a "cena" mexer em cada uma. Por isso o desenho
 * fica escondido dos leitores de tela: quem usa o componente dá o texto.
 */
export default function Picture({ text, way, max = 400, bleed = false }) {
  const pageWay = useContext(WayContext)
  const shown = way ?? pageWay
  const box = useRef(null)
  const word = useRef(null)

  useLayoutEffect(() => {
    let alive = true
    const fit = () => {
      if (!alive) return
      const size = parseFloat(getComputedStyle(word.current).fontSize)
      const ratio = word.current.offsetWidth / size
      if (!ratio) return
      const full = (box.current.clientWidth * (FILL[shown] ?? 0.99)) / ratio
      const top = shown === 'gigante' && bleed ? max * 2 : max
      const next = Math.min(full, top)
      // Só fica no meio a palavra que a borda corta dos dois lados.
      box.current.dataset.cut = full <= top
      box.current.style.setProperty('--fit', `${next.toFixed(2)}px`)
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(box.current)
    // A palavra muda de largura quando a fonte de verdade chega.
    document.fonts.ready.then(fit)
    document.fonts.addEventListener('loadingdone', fit)
    return () => {
      alive = false
      observer.disconnect()
      document.fonts.removeEventListener('loadingdone', fit)
    }
  }, [text, shown, max, bleed])

  return (
    <span ref={box} className={styles.box} data-way={shown} data-bleed={bleed} aria-hidden="true">
      <span ref={word} key={shown} className={styles.word}>
        {shown === 'cena'
          ? [...text].map((letter, i) => (
              <span key={i} className={styles.letter} style={{ '--i': i }}>
                {letter === ' ' ? ' ' : letter}
              </span>
            ))
          : text}
      </span>
    </span>
  )
}
