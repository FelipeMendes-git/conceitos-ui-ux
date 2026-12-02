import { useLayoutEffect, useRef } from 'react'
import styles from './styles.module.css'

/*
 * O chão da página: uma faixa de cor por janela, com o vinco onde cada uma
 * acaba e o número da janela na margem. Passa por trás do menu também, para a
 * dobra atravessar a tela de ponta a ponta.
 */
export default function Ground({ total }) {
  const ref = useRef(null)

  // Em tela estreita há uma barra acima do conteúdo. As faixas contam a partir
  // do alto da janela, então sobem o tanto que ela ocupa.
  useLayoutEffect(() => {
    const main = ref.current.closest('main')
    const read = () => main.style.setProperty('--pd-top', `${main.offsetTop}px`)
    read()
    window.addEventListener('resize', read)
    document.fonts?.ready.then(read)
    return () => {
      window.removeEventListener('resize', read)
      main.style.removeProperty('--pd-top')
    }
  }, [])

  return (
    <div ref={ref} className={styles.ground} aria-hidden="true">
      {Array.from({ length: Math.max(0, total - 1) }, (_, i) => (
        <span key={i} className={styles.windowNumber} style={{ '--i': i + 1 }}>
          {i + 2}
        </span>
      ))}
    </div>
  )
}
