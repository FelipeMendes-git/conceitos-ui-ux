import { useEffect, useRef } from 'react'
import { attachPhoto } from '../engine.js'
import styles from './photo.module.css'

/*
 * Uma foto da página. Por baixo, a imagem comum (com texto alternativo, e a
 * que aparece se o aparelho não desenha); por cima, o quadro onde o motor a
 * redesenha distorcida. "src" pode mudar: a foto nova derrete na antiga.
 */
export default function Photo({ src, alt, className = '', eager = false }) {
  const boxRef = useRef(null)
  const canvasRef = useRef(null)
  const imgRef = useRef(null)
  const engineRef = useRef(null)
  const firstSrc = useRef(src)

  useEffect(() => {
    const handle = attachPhoto(boxRef.current, canvasRef.current, imgRef.current)
    engineRef.current = handle
    return () => handle?.destroy()
  }, [])

  // A troca: a imagem comum muda na hora (para quem não vê o desenho); o
  // desenho de cima derrete uma foto na outra.
  useEffect(() => {
    if (src === firstSrc.current) return
    firstSrc.current = src
    engineRef.current?.swapTo(src)
  }, [src])

  return (
    <div ref={boxRef} className={`${styles.photo} ${className}`} data-gl="off">
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={styles.img}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable="false"
      />
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
    </div>
  )
}
