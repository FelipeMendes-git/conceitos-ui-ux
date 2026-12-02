import { useEffect, useRef, useState } from 'react'
import { TRICKS } from './data.js'
import { useMotion } from './motion.js'
import Block from './parts/Block.jsx'
import styles from './tricks.module.css'

/*
 * "Do desenho animado para a tela": os cinco princípios que servem a uma
 * interface. Cada um tem um palco pequeno, que é um botão: o princípio roda
 * quando o item chega à tela e de novo a cada clique.
 */

// O que vai em cada palco: só formas, desenhadas no CSS.
function Stage({ id }) {
  if (id === 'sequencia') {
    return (
      <>
        <span className={styles.bar} style={{ '--n': 0 }} />
        <span className={styles.bar} style={{ '--n': 1 }} />
        <span className={styles.bar} style={{ '--n': 2 }} />
      </>
    )
  }
  if (id === 'encenacao') {
    return (
      <>
        <span className={styles.spot} style={{ '--n': 0 }} />
        <span className={styles.spot} data-lead style={{ '--n': 1 }} />
        <span className={styles.spot} style={{ '--n': 2 }} />
      </>
    )
  }
  if (id === 'arcos') {
    return (
      <>
        {/* O caminho, marcado pelas posições por onde a bola passa. */}
        {[0.2, 0.4, 0.6, 0.8].map((t) => (
          <span key={t} className={styles.skin} style={{ '--t': t }} />
        ))}
        <span className={styles.ball} />
      </>
    )
  }
  return <span className={styles.ball} />
}

export default function Tricks({ index }) {
  const { report } = useMotion()
  const listRef = useRef(null)
  // Quantas vezes cada palco já rodou: mudar o número reinicia a animação.
  const [runs, setRuns] = useState({})
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const node = listRef.current
    if (!node || !('IntersectionObserver' in window)) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -20% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  function replay(trick) {
    setRuns((r) => ({ ...r, [trick.id]: (r[trick.id] ?? 0) + 1 }))
    report({ id: 'retorno', name: 'Retorno' }, `o palco de ${trick.name.toLowerCase()} rodou de novo porque você pediu.`)
  }

  return (
    <Block
      id="desenho-animado"
      index={index}
      title="Do desenho animado para a tela"
      lede="Em 1981, dois animadores da Disney reuniram doze princípios para dar vida a desenhos. Cinco servem a uma interface."
    >
      <ol ref={listRef} className={styles.list} data-seen={seen || undefined}>
        {TRICKS.map((trick, i) => (
          <li key={trick.id} className={styles.item} style={{ '--i': i }}>
            <button
              type="button"
              className={styles.stage}
              data-trick={trick.id}
              onClick={() => replay(trick)}
              aria-label={`Ver de novo: ${trick.name}`}
            >
              <span key={runs[trick.id] ?? 0} className={styles.run}>
                <Stage id={trick.id} />
              </span>
            </button>
            <h3 className={styles.name}>{trick.name}</h3>
            <p className={styles.text}>{trick.text}</p>
          </li>
        ))}
      </ol>
      <p className={styles.note}>
        Os outros sete, como exagero e desenho sólido, são do cinema. O designer Issara Willenskomer lembra que a
        Disney imitava o mundo físico, e uma tela é desenho no tempo: quem decide continua sendo a pergunta de quem usa.
      </p>
    </Block>
  )
}
