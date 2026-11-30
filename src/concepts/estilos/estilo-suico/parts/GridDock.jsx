import { useEffect, useState } from 'react'
import frame from '../styles.module.css'
import styles from './gridDock.module.css'

/*
 * Com a grade à mostra, um "Esconder a grade" preso ao pé da janela, na
 * primeira coluna. Quem rolou a página para ler com as linhas não precisa
 * voltar ao alto para desligá-las (no toque, não existe a tecla Esc).
 *
 * Ele só aparece quando nenhum dos dois botões da página (na abertura e na
 * regra "Uma grade para tudo") está à vista: nunca há dois iguais na tela.
 */
export default function GridDock({ grid }) {
  const [toggleInView, setToggleInView] = useState(true)

  useEffect(() => {
    if (!grid.shown) return undefined
    const inView = new Set()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) inView.add(entry.target)
        else inView.delete(entry.target)
      }
      setToggleInView(inView.size > 0)
    })
    document.querySelectorAll('[data-grid-toggle]').forEach((button) => observer.observe(button))
    return () => observer.disconnect()
  }, [grid.shown])

  if (!grid.shown || toggleInView) return null

  return (
    <div className={`${frame.grid} ${styles.dock}`}>
      <button type="button" className={styles.button} onClick={grid.toggle}>
        Esconder a grade
      </button>
    </div>
  )
}
