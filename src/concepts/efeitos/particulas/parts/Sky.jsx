import { useEffect, useRef } from 'react'
import { Field } from '../engine.js'
import styles from './sky.module.css'

/*
 * O céu da página: um canvas do tamanho da janela, atrás do texto e do menu.
 * Ele não recebe cliques; a reação ao toque escuta a janela inteira.
 */
export default function Sky({ lab }) {
  const ref = useRef(null)
  const topRef = useRef(null)
  const { fieldRef, stats, onDegrade, settings, paused } = lab

  useEffect(() => {
    const field = new Field(ref.current, { overlay: topRef.current, onStats: stats.set, onDegrade })
    fieldRef.current = field
    return () => {
      field.destroy()
      fieldRef.current = null
    }
  }, [fieldRef, stats, onDegrade])

  useEffect(() => {
    const field = fieldRef.current
    field.set(settings)
    if (!field.running) stats.set({ count: field.ps.length, fps: 0 })
  }, [fieldRef, settings, stats])

  useEffect(() => {
    const field = fieldRef.current
    if (paused) {
      field.stop()
      stats.set({ count: field.ps.length, fps: 0 })
    } else field.start()
  }, [fieldRef, paused, stats])

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />
      <canvas ref={ref} className={styles.sky} aria-hidden="true" />
      <canvas ref={topRef} className={styles.top} aria-hidden="true" />
    </>
  )
}
