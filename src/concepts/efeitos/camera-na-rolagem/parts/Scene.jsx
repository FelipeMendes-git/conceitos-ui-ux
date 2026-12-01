import { useEffect, useRef } from 'react'
import { Stage } from '../stage.js'
import styles from './scene.module.css'

/*
 * A cena: um fundo pintado em CSS (o que fica quando não há placa de vídeo)
 * e, por cima dele, o canvas 3D do tamanho da janela, atrás do texto e do
 * menu. Na borda direita, o marcador de progresso do trajeto.
 */
export default function Scene({ lab }) {
  const ref = useRef(null)
  const { stageRef, railRef, getStations, stats, onDegrade, setNoWebGL, settings, paused, off } = lab

  useEffect(() => {
    let stage
    try {
      stage = new Stage(ref.current, {
        getStations,
        rail: railRef.current,
        onFrame: stats.set,
        onStats: (fps) => stats.set({ fps }),
        onDegrade,
      })
    } catch {
      setNoWebGL(true)
      return undefined
    }
    stageRef.current = stage
    // O texto pode mudar de altura (letras chegando, peças ligadas): a
    // câmera mede de novo as seções e a sobra da direita.
    const observer = new ResizeObserver(() => stage.onResize())
    observer.observe(document.body)
    return () => {
      observer.disconnect()
      stage.destroy()
      stageRef.current = null
    }
  }, [stageRef, railRef, getStations, stats, onDegrade, setNoWebGL])

  useEffect(() => {
    stageRef.current?.set(settings)
  }, [stageRef, settings])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    if (paused) {
      stage.stop()
      stats.set({ fps: 0 })
    } else stage.start()
  }, [stageRef, paused, stats])

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />
      <canvas ref={ref} className={styles.canvas} aria-hidden="true" />
      <div ref={railRef} className={styles.rail} hidden={off.includes('marcador')} aria-hidden="true">
        {Array.from({ length: 7 }, (_, i) => (
          <span key={i} className={styles.tick} style={{ '--at': i / 6 }} />
        ))}
        <span className={styles.dot} />
      </div>
    </>
  )
}
