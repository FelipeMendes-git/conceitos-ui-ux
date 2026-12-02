import { useEffect, useRef, useState } from 'react'
import { concepts } from '../catalog.js'
import { isReady } from '../pages.js'
import { Link } from '../router.jsx'
import { createCamera } from './camera/createCamera.js'
import { createFlatLens } from './camera/createFlatLens.js'
import stillCamera from './camera/still.webp'
import './theme.css'
import styles from './Home.module.css'

/*
 * Página inicial: a capa do guia. Uma janela só, com pouco texto: diz o que
 * é o guia e manda para as páginas, que são o assunto. Ela não lista telas;
 * o menu ao lado já faz isso.
 *
 * A peça da capa é uma câmera que olha para quem chega ("Design se aprende
 * olhando"). O desenho dela está na pasta camera/. Enquanto ele se prepara,
 * a capa mostra uma foto da mesma câmera. Em aparelho que não dá conta do
 * desenho 3D, a foto fica, e só o miolo da lente é desenhado e se mexe.
 */

const REPOSITORY_URL = 'https://github.com/FelipeMendes-git/conceitos-ui-ux'
const PAUSE_KEY = 'conceitos:capa-pausada'
const LAST_SUGGESTION_KEY = 'conceitos:capa-sugestao'

// Só ao rodar o projeto na própria máquina: "?camera=tempo,lado,cima,diafragma,anel"
// congela a câmera numa pose, para conferir o desenho quadro a quadro.
function readDebugPose() {
  if (!import.meta.env.DEV) return null
  const value = new URLSearchParams(window.location.search).get('camera')
  if (!value) return null
  const [time = 0, yaw = 0, pitch = 0, iris = 0.4, ring = 0] = value.split(',').map(Number)
  return { time, yaw, pitch, iris, ring }
}

// O armazenamento do navegador pode estar bloqueado (aba anônima, por
// exemplo). Sem ele, a capa só não lembra das escolhas.
function readStored(storage, key) {
  try {
    return storage.getItem(key)
  } catch {
    return null
  }
}

function writeStored(storage, key, value) {
  try {
    if (value === null) storage.removeItem(key)
    else storage.setItem(key, value)
  } catch {
    // Sem armazenamento: a escolha vale só até fechar a página.
  }
}

// A página que o botão da capa abre: uma das prontas, sorteada a cada vez que a
// capa abre, sem repetir a última sugerida nesta aba.
function pickSuggestion() {
  const ready = concepts.filter((concept) => !concept.category.devOnly && isReady(concept.key))
  if (ready.length === 0) return null
  const last = readStored(sessionStorage, LAST_SUGGESTION_KEY)
  const options = ready.length > 1 ? ready.filter((concept) => concept.key !== last) : ready
  return options[Math.floor(Math.random() * options.length)]
}

// O botão de pausa e os links já fazem outra coisa quando clicados.
function isControl(target) {
  return Boolean(target.closest('a, button'))
}

export default function Home() {
  const canvasRef = useRef(null)
  const lensRef = useRef(null)
  const cameraRef = useRef(null)
  const flatCanvasRef = useRef(null)
  const flatRef = useRef(null)
  const lastPointerRef = useRef('mouse')
  const [paused, setPaused] = useState(() => readStored(localStorage, PAUSE_KEY) === '1')
  const pausedRef = useRef(paused)
  // Quem pediu menos movimento ao sistema recebe a câmera parada. Sem
  // movimento não há o que pausar, então o botão de pausa nem aparece.
  const [still, setStill] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  // "photo": a foto, enquanto o desenho se prepara. "live": o desenho na tela.
  // "photo-only": a foto de vez, com a lente em 2D, num aparelho que não dá
  // conta do desenho 3D.
  const [view, setView] = useState('photo')
  const [suggestion] = useState(pickSuggestion)

  useEffect(() => {
    if (suggestion) writeStored(sessionStorage, LAST_SUGGESTION_KEY, suggestion.key)
  }, [suggestion])

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setStill(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    setView('photo')
    let camera = null
    try {
      camera = createCamera(canvasRef.current, lensRef.current, {
        still,
        pose: readDebugPose(),
        onReady: () => setView('live'),
        onFallback: () => setView('photo-only'),
      })
    } catch (error) {
      // Placa de vídeo que não dá conta do desenho: fica a foto.
      if (import.meta.env.DEV) console.error(error)
      camera = null
    }
    if (!camera) {
      setView('photo-only')
      return undefined
    }
    camera.setPaused(pausedRef.current)
    cameraRef.current = camera
    if (import.meta.env.DEV) window.conceitosCamera = camera // para conferir pelo console
    return () => {
      cameraRef.current = null
      camera.dispose()
    }
  }, [still])

  // Só com a foto: o miolo da lente em 2D, por cima dela.
  useEffect(() => {
    if (view !== 'photo-only') return undefined
    const flat = createFlatLens(flatCanvasRef.current, lensRef.current, { still })
    if (!flat) return undefined
    flat.setPaused(pausedRef.current)
    flatRef.current = flat
    return () => {
      flatRef.current = null
      flat.dispose()
    }
  }, [view, still])

  useEffect(() => {
    pausedRef.current = paused
    cameraRef.current?.setPaused(paused)
    flatRef.current?.setPaused(paused)
    writeStored(localStorage, PAUSE_KEY, paused ? '1' : null)
  }, [paused])

  // Quem responde ao clique e à rodinha: a lente 2D, quando é ela que está na
  // tela; senão, a câmera 3D.
  function lensControls() {
    return flatRef.current ?? cameraRef.current
  }

  // Um clique dispara a câmera em qualquer ponto da capa. O menu fica de
  // fora, porque não faz parte desta página. Com o mouse, o disparo sai ao
  // apertar, como num botão de câmera; com o dedo, só no toque completo, para
  // que arrastar a página não dispare.
  function handlePointerDown(event) {
    lastPointerRef.current = event.pointerType
    if (event.pointerType === 'mouse' && event.button === 0 && !isControl(event.target)) {
      lensControls()?.fire()
    }
  }

  function handleClick(event) {
    if (lastPointerRef.current !== 'mouse' && !isControl(event.target)) {
      lensControls()?.fire()
    }
  }

  // A rodinha do mouse gira o anel da frente da lente. A maioria dos
  // navegadores conta a rolagem em pontos; alguns, em linhas ou em páginas.
  function handleWheel(event) {
    if (event.ctrlKey) return // com Ctrl, a rodinha é o zoom do navegador
    const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX
    const pixelsPerUnit = event.deltaMode === 1 ? 33 : event.deltaMode === 2 ? 400 : 1
    lensControls()?.turnRing(delta * pixelsPerUnit)
  }

  return (
    // Os cliques e a rolagem aqui só mexem na câmera, que é enfeite: quem
    // navega pelo teclado ou por leitor de tela não perde nada.
    <div
      className={styles.page}
      data-view={view}
      data-still={still}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      onWheel={handleWheel}
    >
      {/* O desenho da câmera. O espaço reservado a ela, logo abaixo, é quem
          a descreve para o leitor de tela. */}
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <div
        className={styles.stage}
        role="img"
        aria-label="Uma câmera fotográfica preta, com a lente voltada para quem chega."
      >
        {/* Este círculo marca onde fica a boca da lente e de que tamanho ela
            é; o desenho e a foto se ajustam a ele. */}
        <div ref={lensRef} className={styles.lens}>
          <img
            className={styles.photo}
            src={stillCamera}
            alt=""
            width="934"
            height="806"
            decoding="async"
            fetchPriority="high"
            draggable="false"
          />
          {view === 'photo-only' && (
            <canvas ref={flatCanvasRef} className={styles.flatLens} aria-hidden="true" />
          )}
        </div>
      </div>
      {(view === 'live' || view === 'photo-only') && !still && (
        <button type="button" className={styles.pause} onClick={() => setPaused((value) => !value)}>
          {paused ? 'Retomar o movimento' : 'Pausar o movimento'}
        </button>
      )}

      {/* Três linhas certas em janela deitada; em janela em pé o título corre
          solto, numa ou duas linhas. */}
      <h1 className={styles.title}>
        <span>Design se</span> <span>aprende</span> <span>olhando.</span>
      </h1>
      <div className={styles.rest}>
        <p className={styles.lede}>
          Um guia visual de web design. Cada página mostra um conceito
          aplicado nela mesma: é só olhar para entender.
        </p>
        <div className={styles.footer}>
          {suggestion ? (
            <p className={styles.invite}>
              <Link to={suggestion.path} className={styles.inviteLink}>
                Abrir uma página ao acaso
              </Link>
              <span>ou escolha no menu</span>
            </p>
          ) : (
            <p className={styles.invite}>Escolha uma página no menu.</p>
          )}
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
