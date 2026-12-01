import { useEffect, useRef } from 'react'
import { Stage } from '../stage.js'
import styles from './scene.module.css'

/*
 * O palco: um fundo pintado em CSS e, por cima dele, o canvas 3D do tamanho
 * da janela, atrás do texto e do menu. O canvas não recebe cliques; quem
 * recebe o arrasto é a âncora do título, na abertura.
 */
export default function Scene({ lab }) {
  const ref = useRef(null)
  const { stageRef, anchorRef, stats, onDegrade, setNoWebGL, settings, paused } = lab

  useEffect(() => {
    let stage
    try {
      stage = new Stage(ref.current, { anchor: anchorRef.current, onStats: stats.set, onDegrade })
    } catch {
      setNoWebGL(true)
      return undefined
    }
    stageRef.current = stage
    return () => {
      stage.destroy()
      stageRef.current = null
    }
  }, [stageRef, anchorRef, stats, onDegrade, setNoWebGL])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    stage.set(settings)
    if (!stage.running) stats.set({ triangles: stage.triangleCount, fps: 0 })
  }, [stageRef, settings, stats])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    if (paused) {
      stage.stop()
      stats.set({ triangles: stage.triangleCount, fps: 0 })
    } else stage.start()
  }, [stageRef, paused, stats])

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />
      <canvas ref={ref} className={styles.canvas} aria-hidden="true" />
    </>
  )
}
