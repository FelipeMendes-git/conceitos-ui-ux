import { useLayoutEffect, useRef } from 'react'
import MotionSwitch from './parts/MotionSwitch.jsx'
import shared from './parts/shared.module.css'
import styles from './opening.module.css'

/*
 * Abertura.
 *
 * O título é dividido em dois: "Animações de" e, enorme, "rolagem", que fica
 * cortada pela borda de baixo da janela. Conteúdo cortado pela dobra é o
 * convite mais antigo para rolar: avisa que há mais.
 *
 * Ao chegar, nada se mexe. No primeiro gesto, a palavra sobe e se completa,
 * um campo de cor sobe por trás dela e as letras giram uma depois da outra,
 * tudo amarrado à rolagem (ver o arquivo de estilo). Voltando ao topo, tudo
 * se desfaz.
 *
 * Cada letra é um rolo de quatro faces, com a mesma letra em todas: enquanto
 * gira, sempre há uma letra de frente. Uma letra chata, girando, viraria um
 * risco no meio da volta.
 *
 * O título de verdade, inteiro, é o da moldura comum, que só os leitores de
 * tela recebem; por isso as duas partes desenhadas aqui ficam escondidas deles.
 */

const WORD = 'rolagem'
const FACES = [0, 1, 2, 3]

/*
 * Ajusta o tamanho da palavra gigante para ela ocupar a coluna de ponta a
 * ponta, da primeira à última letra. O arquivo de estilo já dá um tamanho
 * bem próximo; aqui ele é acertado com a letra de verdade, depois que ela
 * carrega e sempre que a largura muda.
 */
function useFitToColumn(ref) {
  useLayoutEffect(() => {
    const word = ref.current
    if (!word) return undefined

    const fit = () => {
      word.style.fontSize = ''
      const size = parseFloat(getComputedStyle(word).fontSize)
      const first = word.firstElementChild.getBoundingClientRect()
      const last = word.lastElementChild.getBoundingClientRect()
      const natural = last.right - first.left
      if (natural > 0) word.style.fontSize = `${(size * word.clientWidth) / natural}px`
    }

    fit()
    document.fonts?.ready.then(fit)
    const observer = new ResizeObserver(fit)
    observer.observe(word)
    return () => observer.disconnect()
  }, [ref])
}

export default function Opening({ motion }) {
  const wordRef = useRef(null)
  useFitToColumn(wordRef)

  return (
    <div className={`${shared.tone} ${styles.opening}`} data-hue={28} style={{ '--h': 28 }}>
      <div className={`${shared.wrap} ${styles.head}`}>
        <p className={styles.first} aria-hidden="true">
          Animações de
        </p>
        <MotionSwitch motion={motion} />
      </div>

      <div className={`${shared.wrap} ${styles.intro}`}>
        <p className={`${shared.lead} ${styles.lede}`}>
          Elementos que aparecem, ficam presos e mudam de forma conforme a página rola.
        </p>
        <p className={`${shared.body} ${styles.wait}`}>
          Nada aqui se mexeu até agora: a página espera a sua mão.
        </p>
        <p className={styles.cue}>Role para começar</p>
      </div>

      <div className={styles.ground}>
        <span className={styles.field} aria-hidden="true" />
        <p ref={wordRef} className={`${shared.wrap} ${styles.word}`} aria-hidden="true">
          {WORD.split('').map((letter, index) => (
            <span key={index} className={styles.letter} style={{ '--i': index }}>
              <span className={styles.drum}>
                {FACES.map((face) => (
                  <span key={face} style={{ '--f': face }}>
                    {letter}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </p>
      </div>
    </div>
  )
}
