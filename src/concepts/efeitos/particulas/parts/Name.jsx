import { useEffect, useRef } from 'react'
import { Word } from '../engine.js'
import styles from './name.module.css'

/*
 * O nome da tela escrito só com partículas. Cada uma tem um lugar numa letra
 * e volta para ele depois de fugir do mouse ou do dedo. O texto de verdade
 * (para leitores de tela) é o título escondido da moldura.
 */
export default function Name({ lab }) {
  const ref = useRef(null)
  const wordRef = useRef(null)
  const { settings, paused } = lab

  useEffect(() => {
    const word = new Word(ref.current, 'Partículas')
    word.snap = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    wordRef.current = word
    let alive = true
    // A letra chega da internet; quando chegar, o nome é refeito com ela.
    document.fonts?.load('800 100px "Bricolage Grotesque"').then(() => alive && word.layout())
    return () => {
      alive = false
      word.destroy()
    }
  }, [])

  useEffect(() => {
    wordRef.current.set(settings)
  }, [settings])

  useEffect(() => {
    if (paused) wordRef.current.stop()
    else wordRef.current.start()
  }, [paused])

  const glow = !settings.off.includes('brilho')
  return <canvas ref={ref} className={`${styles.name} ${glow ? styles.glow : ''}`} aria-hidden="true" />
}
