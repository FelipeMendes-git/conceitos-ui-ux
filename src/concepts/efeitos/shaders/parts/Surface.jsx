import { useEffect, useRef } from 'react'
import { Stage } from '../stage.js'
import styles from './surface.module.css'

/*
 * A superfície da página: o canvas do tamanho da janela onde o shader pinta,
 * atrás do texto e do menu. Não recebe cliques; o toque é lido na janela.
 *
 * Por baixo dele fica um degradê fixo (.ground), que é o que aparece se a
 * placa de vídeo não estiver disponível.
 */
export default function Surface({ lab }) {
  const ref = useRef(null)
  const { stageRef, heroRef, titleRef, stats, onDegrade, onLost, setGl, settings, paused } = lab

  useEffect(() => {
    let stage
    try {
      stage = new Stage(ref.current, { onStats: stats.set, onDegrade, onLost })
    } catch (err) {
      // Sem WebGL2, ou o shader não compilou: fica o degradê parado.
      if (import.meta.env.DEV) console.warn(err)
      setGl(false)
      return undefined
    }
    stageRef.current = stage
    stage.setTargets({ hero: heroRef.current, title: titleRef.current })

    // As letras do título só podem virar máscara depois que a letra chegou,
    // e precisam ser redesenhadas quando o título muda de tamanho.
    document.fonts?.ready.then(() => stage.drawMask())
    const ro = new ResizeObserver(() => {
      stage.drawMask()
      stage.requestDraw()
    })
    if (titleRef.current) ro.observe(titleRef.current)

    return () => {
      ro.disconnect()
      stage.destroy()
      stageRef.current = null
    }
  }, [stageRef, heroRef, titleRef, stats, onDegrade, onLost, setGl])

  useEffect(() => {
    stageRef.current?.set(settings)
  }, [stageRef, settings])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    if (paused) {
      stage.stop()
      stats.set({ pixels: 0, fps: 0 })
    } else stage.start()
  }, [stageRef, paused, stats])

  return (
    <>
      <div className={styles.ground} aria-hidden="true" />
      <canvas ref={ref} className={styles.surface} aria-hidden="true" />
    </>
  )
}
