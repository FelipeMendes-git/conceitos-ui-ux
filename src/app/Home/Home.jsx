import { useEffect, useRef, useState } from 'react'
import { createCamera } from './camera/createCamera.js'
import './theme.css'
import styles from './Home.module.css'

/*
 * Página inicial: a capa do guia. Uma janela só, com pouco texto: diz o que
 * é o guia e manda para as páginas, que são o assunto. Ela não lista telas;
 * o menu ao lado já faz isso.
 *
 * A peça da capa é uma câmera que olha para quem chega ("Design se aprende
 * olhando"). O desenho dela está na pasta camera/.
 */

const REPOSITORY_URL = 'https://github.com/FelipeMendes-git/conceitos-ui-ux'

// Só ao rodar o projeto na própria máquina: "?camera=tempo,lado,cima,diafragma,anel"
// congela a câmera numa pose, para conferir o desenho quadro a quadro.
function readDebugPose() {
  if (!import.meta.env.DEV) return null
  const value = new URLSearchParams(window.location.search).get('camera')
  if (!value) return null
  const [time = 0, yaw = 0, pitch = 0, iris = 0.4, ring = 0] = value.split(',').map(Number)
  return { time, yaw, pitch, iris, ring }
}

// O botão de pausa e o link já fazem outra coisa quando clicados.
function isControl(target) {
  return Boolean(target.closest('a, button'))
}

export default function Home() {
  const canvasRef = useRef(null)
  const lensRef = useRef(null)
  const cameraRef = useRef(null)
  const lastPointerRef = useRef('mouse')
  const [paused, setPaused] = useState(false)
  // Sem a câmera (navegador sem WebGL 2), a capa fica só com o texto.
  const [hasCamera, setHasCamera] = useState(true)
  // Quem pediu menos movimento ao sistema recebe a câmera parada. Sem
  // movimento não há o que pausar, então o botão de pausa nem aparece.
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    let camera = null
    try {
      camera = createCamera(canvasRef.current, lensRef.current, { still, pose: readDebugPose() })
    } catch (error) {
      // Placa de vídeo que não dá conta do desenho: a capa segue sem a câmera.
      if (import.meta.env.DEV) console.error(error)
      camera = null
    }
    if (!camera) {
      setHasCamera(false)
      return undefined
    }
    cameraRef.current = camera
    if (import.meta.env.DEV) window.conceitosCamera = camera // para conferir pelo console
    return () => {
      cameraRef.current = null
      camera.dispose()
    }
  }, [still])

  useEffect(() => {
    cameraRef.current?.setPaused(paused)
  }, [paused])

  // Um clique dispara a câmera em qualquer ponto da capa. O menu fica de
  // fora, porque não faz parte desta página. Com o mouse, o disparo sai ao
  // apertar, como num botão de câmera; com o dedo, só no toque completo, para
  // que arrastar a página não dispare.
  function handlePointerDown(event) {
    lastPointerRef.current = event.pointerType
    if (event.pointerType === 'mouse' && event.button === 0 && !isControl(event.target)) {
      cameraRef.current?.fire()
    }
  }

  function handleClick(event) {
    if (lastPointerRef.current !== 'mouse' && !isControl(event.target)) {
      cameraRef.current?.fire()
    }
  }

  // A rodinha do mouse gira o anel da frente da lente. A maioria dos
  // navegadores conta a rolagem em pontos; alguns, em linhas ou em páginas.
  function handleWheel(event) {
    if (event.ctrlKey) return // com Ctrl, a rodinha é o zoom do navegador
    const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX
    const pixelsPerUnit = event.deltaMode === 1 ? 33 : event.deltaMode === 2 ? 400 : 1
    cameraRef.current?.turnRing(delta * pixelsPerUnit)
  }

  return (
    // Os cliques e a rolagem aqui só mexem na câmera, que é enfeite: quem
    // navega pelo teclado ou por leitor de tela não perde nada.
    <div
      className={styles.page}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      onWheel={handleWheel}
    >
      {hasCamera && (
        <>
          {/* A câmera é desenho: fica fora do leitor de tela. */}
          <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
          {/* O espaço reservado para a câmera e, dentro dele, um círculo
              invisível que marca onde fica a boca da lente e de que tamanho
              ela é. A câmera se desenha em volta desse círculo. */}
          <div className={styles.stage} aria-hidden="true">
            <div ref={lensRef} className={styles.lens} />
          </div>
          {!still && (
            <button
              type="button"
              className={styles.pause}
              aria-pressed={paused}
              onClick={() => setPaused((value) => !value)}
            >
              {paused ? 'Retomar o movimento' : 'Pausar o movimento'}
            </button>
          )}
        </>
      )}

      {/* Três linhas certas em janela deitada; em janela em pé o título corre
          solto, numa ou duas linhas. */}
      <h1 className={styles.title}>
        <span>Design se</span> <span>aprende</span> <span>olhando.</span>
      </h1>
      <div className={styles.rest}>
        <p className={styles.lede}>
          Um guia sobre o que faz um site ser bonito e fácil de usar. Cada
          página explica uma ideia e é feita com ela.
        </p>
        <div className={styles.footer}>
          <p className={styles.invite}>Escolha uma página no menu.</p>
          <p>
            O código de cada página está{' '}
            <a href={REPOSITORY_URL} target="_blank" rel="noreferrer">
              no GitHub
              <span className="sr-only"> (abre em outra aba)</span>
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  )
}
