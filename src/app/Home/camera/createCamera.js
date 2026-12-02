/*
 * Liga o desenho da câmera (shaders.js) à página: onde ela fica, o que ela
 * faz sozinha e como responde a quem está olhando.
 *
 * Sozinha: o diafragma abre e fecha num ciclo de 9 segundos, a luz de trás
 * troca de cor a cada fechada e a câmera passeia o olhar devagar.
 * Com o ponteiro: ela vira para onde ele está e fecha um pouco o diafragma
 * quando ele chega perto da lente. Um clique dispara; a rodinha do mouse
 * gira o anel da frente da lente.
 *
 * Cada aparelho recebe o que dá conta de desenhar. A página mostra primeiro
 * uma foto parada da câmera; enquanto isso, o navegador prepara o desenho em
 * segundo plano, sem travar a página. Pronto o desenho, mede-se quanto o
 * aparelho leva para fazer um quadro, e ele recebe o desenho completo, o
 * desenho com menos pontos (um pouco mais suave) ou continua com a foto.
 */
import {
  IDLE_AFTER_SECONDS,
  LIGHTS,
  SHOT_SECONDS,
  START_SECONDS,
  breathsUntil,
  clamp,
  cycleIris,
  shotButton,
  shotIris,
  toLight,
  withPupil,
} from './motion.js'
import { FRAGMENT_SHADER, VERTEX_SHADER } from './shaders.js'

const MAX_YAW = 0.25 // até onde ela vira para os lados, em radianos (uns 14 graus)
const MAX_PITCH = 0.16 // e para cima e para baixo
const RING_TURN = 0.0022 // quanto o anel gira por ponto rolado: um passo da rodinha dá uns 12 graus
const FULL_TURN = 2 * Math.PI

// Quanto um quadro pode levar, em milissegundos. Acima disso o desenho passa
// a ter menos pontos, até um mínimo; se nem assim couber no dobro, fica a foto.
const FRAME_BUDGET_MS = 10
const MIN_QUALITY = 0.42
// Quadros por segundo: 60 com alguém mexendo, 30 com a câmera sozinha. O
// movimento é lento; mais que isso só gastaria placa de vídeo e bateria (num
// monitor de 144 Hz, o navegador oferece 144 quadros por segundo).
const ACTIVE_FPS = 60
const IDLE_FPS = 30

// Quanto dura a troca da foto pelo desenho, na página (Home.module.css).
const HANDOVER_MS = 650

// As inscrições são escritas numa imagem de duas faixas. A de cima é uma tira
// comprida, que o desenho enrola em volta da lente; ela tem a mesma proporção
// do anel, para as letras não saírem esticadas. A de baixo guarda, no começo,
// o nome que vai gravado na corcova do visor. O que está em vermelho na imagem
// (o "UI" do nome) sai em vermelho na câmera; o resto sai em branco.
function drawEngraving(gl, texture) {
  const strip = document.createElement('canvas')
  strip.width = 4096
  strip.height = 96
  const ctx = strip.getContext('2d')
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, strip.width, strip.height)
  ctx.fillStyle = '#fff'
  ctx.font = '500 32px "Host Grotesk", system-ui, sans-serif'
  ctx.letterSpacing = '6px'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  // Escreve o nome do guia centrado em x, com o "UI" em vermelho.
  const writeName = (x, y) => {
    const start = x - ctx.measureText('conceitosUI').width / 2
    ctx.textAlign = 'left'
    ctx.fillText('conceitos', start, y)
    ctx.fillStyle = '#f00'
    ctx.fillText('UI', start + ctx.measureText('conceitos').width, y)
    ctx.fillStyle = '#fff'
    ctx.textAlign = 'center'
  }

  // Posição de cada trecho em volta do anel: 0 é o alto, 0,5 é embaixo.
  const pieces = [
    ['GUIA VISUAL', 0.12],
    ['1:1.4/50', 0.4],
    ['Ø67', 0.6],
  ]
  for (const [text, turn] of pieces) {
    const x = turn * strip.width
    for (const wrap of [-strip.width, 0, strip.width]) ctx.fillText(text, x + wrap, 26)
  }
  writeName(0.89 * strip.width, 26)

  // O nome cabe nos primeiros 192 pontos, a mesma proporção da plaquinha.
  ctx.font = '500 30px "Host Grotesk", system-ui, sans-serif'
  ctx.letterSpacing = '0.5px'
  writeName(96, 73)

  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, strip)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
}

/**
 * Começa a preparar a câmera em "canvas". "lens" é um elemento da página que
 * marca onde fica a boca da lente e de que tamanho ela é: assim a posição da
 * câmera em cada largura de janela é decidida no CSS, não aqui.
 *
 * Avisa por "onReady" quando o desenho estiver na tela e por "onFallback"
 * quando o aparelho não der conta dele. Devolve os comandos da câmera, ou
 * null se o navegador não pode desenhar com a placa de vídeo.
 */
export function createCamera(canvas, lens, { still = false, pose = null, onReady, onFallback } = {}) {
  // A última opção faz o navegador recusar quando o desenho seria feito pelo
  // processador, sem placa de vídeo de verdade. Nesse caso fica a foto.
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    failIfMajorPerformanceCaveat: true,
  })
  if (!gl) return null

  /* ---------- A preparação, em segundo plano ---------- */

  const compile = (type, source) => {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    return shader
  }
  const shaders = [compile(gl.VERTEX_SHADER, VERTEX_SHADER), compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER)]
  const program = gl.createProgram()
  for (const shader of shaders) gl.attachShader(program, shader)
  gl.linkProgram(program)
  // Com este recurso, o navegador prepara o desenho em outra linha de trabalho
  // e a página segue respondendo. Pergunta-se de tempos em tempos se acabou.
  const parallel = gl.getExtension('KHR_parallel_shader_compile')

  /* ---------- Onde a câmera fica ---------- */

  // Quantos pontos desenhar por ponto da tela. Em tela comum desenha-se uma
  // vez e meia e o navegador reduz: é o que tira o serrilhado das bordas.
  // "quality" diminui esse número em aparelho mais lento.
  let quality = 1
  let center = [0, 0] // centro da lente, em pontos do desenho, a partir do canto de baixo
  let scale = 1 // raio da lente, em pontos do desenho
  let lensInViewport = { x: 0, y: 0, radius: 1 } // o mesmo, medido na janela, para o ponteiro

  function place() {
    const area = canvas.getBoundingClientRect()
    const mouth = lens.getBoundingClientRect()
    const sharpness = clamp((window.devicePixelRatio || 1) * 1.5, 1.5, 2) * quality
    canvas.width = Math.max(2, Math.round(area.width * sharpness))
    canvas.height = Math.max(2, Math.round(area.height * sharpness))
    gl.viewport(0, 0, canvas.width, canvas.height)
    const x = mouth.left + mouth.width / 2
    const y = mouth.top + mouth.height / 2
    lensInViewport = { x, y, radius: mouth.width / 2 }
    center = [(x - area.left) * sharpness, (area.bottom - y) * sharpness]
    scale = Math.max(1, mouth.width / 2) * sharpness
  }

  /* ---------- O estado da câmera ---------- */

  let time = pose ? pose.time : START_SECONDS
  let aim = pose ? [pose.yaw, pose.pitch] : [0, 0]
  let ring = pose ? pose.ring : 0 // giro do anel da frente, em radianos
  let ringTarget = ring // aonde a rodinha mandou o anel ir
  let lightIndex = 0
  let light = toLight(LIGHTS[0])
  let breathsSeen = 0 // quantas fechadas do ciclo já trocaram a luz
  let shot = -1 // segundos desde o último disparo; negativo = nenhum em curso
  let shotSwapped = true
  let lastStillShot = -Infinity // quando foi o último disparo sem movimento
  let pointer = null // { x, y, at }: última posição do mouse e quando foi
  let ready = false
  let fellBack = false
  let running = false
  let paused = false
  let disposed = false
  let frameId = 0
  let pollId = 0
  let holdId = 0
  let lastTick = null // a última vez que o navegador ofereceu um quadro
  let lastDrawn = null // a última vez que um quadro foi desenhado
  let owed = 0 // tempo acumulado desde o último quadro desenhado
  let slowFrames = 0 // quadros atrasados seguidos
  let slowTime = 0 // e quanto tempo eles somam
  let engraving = null
  let u = null // os endereços das variáveis do desenho

  function nextLight() {
    lightIndex = (lightIndex + 1) % LIGHTS.length
    light = toLight(LIGHTS[lightIndex])
  }

  function pointerActive() {
    return pointer !== null && performance.now() - pointer.at < IDLE_AFTER_SECONDS * 1000
  }

  // Alguém está mexendo: o ponteiro andou há pouco, há um disparo em curso ou
  // o anel ainda está girando.
  function busy() {
    return pointerActive() || shot >= 0 || Math.abs(ringTarget - ring) > 0.0005
  }

  function draw() {
    let iris = pose ? pose.iris : cycleIris(time)
    if (pointerActive() && !pose) {
      const distance = Math.hypot(pointer.x - lensInViewport.x, pointer.y - lensInViewport.y)
      iris = withPupil(iris, distance / lensInViewport.radius, shot)
    }
    let button = 0
    if (shot >= 0) {
      iris = shotIris(shot, iris)
      button = shotButton(shot)
    }

    gl.uniform2f(u.resolution, canvas.width, canvas.height)
    gl.uniform2f(u.center, center[0], center[1])
    gl.uniform1f(u.scale, scale)
    gl.uniform2f(u.aim, aim[0], aim[1])
    gl.uniform1f(u.iris, iris)
    gl.uniform3f(u.light, light[0], light[1], light[2])
    gl.uniform1f(u.button, button)
    gl.uniform1f(u.focus, 0.2 * Math.sin(time * 0.37) + (shot >= 0 ? 0.06 * Math.sin(shot * 30) : 0))
    gl.uniform1f(u.ring, ring)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  // Desenha um quadro e espera a placa de vídeo terminar: devolve quanto levou.
  const probe = new Uint8Array(4)
  function timeFrame() {
    const began = performance.now()
    draw()
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, probe)
    return performance.now() - began
  }

  function step(dt) {
    time += dt

    // A luz troca no meio de cada fechada do ciclo, quando não dá para ver.
    const breaths = breathsUntil(time)
    if (breaths > breathsSeen) {
      breathsSeen = breaths
      nextLight()
    }

    if (shot >= 0) {
      shot += dt
      if (!shotSwapped && shot > 0.12) {
        shotSwapped = true
        nextLight()
      }
      if (shot > SHOT_SECONDS) shot = -1
    }

    // Para onde olhar: o ponteiro, se ele se mexeu há pouco; senão, o passeio.
    let target = [
      0.11 * Math.sin(0.21 * time) + 0.045 * Math.sin(0.53 * time + 1.3),
      0.045 * Math.sin(0.27 * time + 0.6),
    ]
    if (pointerActive()) {
      target = [
        clamp((pointer.x - lensInViewport.x) / (window.innerWidth * 0.6), -1, 1) * MAX_YAW,
        clamp((lensInViewport.y - pointer.y) / (window.innerHeight * 0.6), -1, 1) * MAX_PITCH,
      ]
    }
    // Ela chega lá com um pequeno atraso, como um objeto com peso.
    const follow = 1 - Math.exp(-dt * 3.4)
    aim = [aim[0] + (target[0] - aim[0]) * follow, aim[1] + (target[1] - aim[1]) * follow]

    // O anel também: ele alcança a rodinha macio, como uma peça engraxada.
    ring += (ringTarget - ring) * (1 - Math.exp(-dt * 9))
    // Depois de uma volta inteira o desenho é o mesmo: descontar a volta
    // mantém os números pequenos, por mais que se role.
    const turns = Math.trunc(Math.min(Math.abs(ring), Math.abs(ringTarget)) / FULL_TURN)
    if (turns > 0 && Math.sign(ring) === Math.sign(ringTarget)) {
      ring -= Math.sign(ring) * turns * FULL_TURN
      ringTarget -= Math.sign(ringTarget) * turns * FULL_TURN
    }
  }

  // Quadros atrasados seguidos: o aparelho não acompanha. Primeiro o desenho
  // passa a ter menos pontos; no mínimo de pontos, fica a foto.
  function watchSpeed(elapsed, interval) {
    if (elapsed > interval * 1.6) {
      slowFrames += 1
      slowTime += elapsed
    } else {
      slowFrames = 0
      slowTime = 0
    }
    if (slowFrames < 6) return
    if (quality <= MIN_QUALITY) {
      fallBack()
      return
    }
    quality = Math.max(MIN_QUALITY, quality * Math.sqrt(interval / (slowTime / slowFrames)))
    slowFrames = 0
    slowTime = 0
    place()
  }

  function frame(now) {
    if (!running) return
    frameId = requestAnimationFrame(frame)
    if (lastTick === null) {
      lastTick = now
      lastDrawn = now
      draw()
      return
    }
    owed += now - lastTick
    lastTick = now
    const interval = 1000 / (busy() ? ACTIVE_FPS : IDLE_FPS)
    if (owed < interval - 0.5) return
    owed = Math.min(owed - interval, interval)
    const elapsed = now - lastDrawn
    lastDrawn = now
    step(Math.min(elapsed / 1000, 0.1))
    watchSpeed(elapsed, interval)
    if (!fellBack) draw()
  }

  function start() {
    if (running || paused || still || pose || disposed || !ready || fellBack) return
    running = true
    lastTick = null
    owed = 0
    frameId = requestAnimationFrame(frame)
  }

  function stop() {
    running = false
    cancelAnimationFrame(frameId)
  }

  function fallBack() {
    if (fellBack || disposed) return
    fellBack = true
    stop()
    onFallback?.()
  }

  /* ---------- Desenho pronto: medir o aparelho e começar ---------- */

  function begin() {
    if (disposed) return
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      if (import.meta.env.DEV) console.error(gl.getShaderInfoLog(shaders[1]) || gl.getProgramInfoLog(program))
      fallBack()
      return
    }
    gl.useProgram(program)
    const uniform = (name) => gl.getUniformLocation(program, name)
    u = {
      resolution: uniform('uResolution'),
      center: uniform('uCenter'),
      scale: uniform('uScale'),
      aim: uniform('uAim'),
      iris: uniform('uIris'),
      light: uniform('uLight'),
      button: uniform('uButton'),
      focus: uniform('uFocus'),
      ring: uniform('uRing'),
    }
    gl.uniform1i(uniform('uZero'), 0)
    gl.uniform1i(uniform('uEngraving'), 0)
    engraving = gl.createTexture()
    drawEngraving(gl, engraving)
    // A letra da casa pode chegar depois: a inscrição é reescrita quando chegar.
    document.fonts?.load('500 32px "Host Grotesk"').then(() => {
      if (disposed || fellBack) return
      drawEngraving(gl, engraving)
      if (!running) draw()
    })

    place()
    if (!pose) {
      // O primeiro quadro só aquece a placa; os dois seguintes dizem quanto
      // este aparelho leva por quadro. Desenho pelo processador leva
      // centenas de milissegundos: aí fica a foto.
      if (timeFrame() > 400) {
        fallBack()
        return
      }
      const cost = Math.min(timeFrame(), timeFrame())
      if (cost > FRAME_BUDGET_MS) {
        if (cost * MIN_QUALITY * MIN_QUALITY > 2 * FRAME_BUDGET_MS) {
          fallBack()
          return
        }
        quality = Math.max(MIN_QUALITY, Math.sqrt(FRAME_BUDGET_MS / cost))
        place()
      }
    }
    draw()
    ready = true
    onReady?.()
    // O desenho começa no mesmo instante da foto e espera a troca entre os
    // dois terminar antes de se mexer: assim a troca não aparece.
    holdId = setTimeout(start, still || pose ? 0 : HANDOVER_MS)
  }

  function whenPrepared() {
    if (disposed) return
    if (!parallel || gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
      begin()
      return
    }
    pollId = setTimeout(whenPrepared, 50)
  }
  // Sem o recurso de segundo plano, a preparação trava a página: espera-se
  // ao menos o texto aparecer.
  pollId = setTimeout(whenPrepared, parallel ? 0 : 60)

  /* ---------- Quem está olhando ---------- */

  function onPointerMove(event) {
    if (event.pointerType !== 'mouse') return
    pointer = { x: event.clientX, y: event.clientY, at: performance.now() }
  }

  // A câmera se recoloca sempre que a área do desenho ou o espaço reservado
  // para ela mudam de tamanho: janela redimensionada, menu que vira gaveta,
  // letra que termina de carregar e muda a altura do texto. Redesenhar aqui
  // mesmo, antes de a tela ser pintada, evita um quadro com a câmera esticada.
  const observer = new ResizeObserver(() => {
    place()
    if (ready && !fellBack) draw()
  })

  // Celular pode tirar a placa de vídeo da página (pouca memória, aba em
  // segundo plano). Aí fica a foto.
  function onContextLost(event) {
    event.preventDefault()
    fallBack()
  }

  place()
  observer.observe(canvas)
  observer.observe(lens.parentElement)
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  canvas.addEventListener('webglcontextlost', onContextLost)

  return {
    /** Dispara: o diafragma fecha num estalo, reabre com a cor nova e volta. */
    fire() {
      if (!ready || fellBack) return
      if (!running) {
        // Sem movimento, o disparo só troca a luz, no máximo duas vezes por segundo.
        if (performance.now() - lastStillShot < 500) return
        lastStillShot = performance.now()
        nextLight()
        draw()
        return
      }
      // Um disparo por vez, para a luz não piscar mais de duas vezes por segundo.
      if (shot >= 0 && shot < 0.5) return
      shot = 0
      shotSwapped = false
    },
    /** Gira o anel da frente da lente. "pixels" é quanto a rodinha rolou. */
    turnRing(pixels) {
      ringTarget += clamp(pixels, -600, 600) * RING_TURN
      if (ready && !running && !fellBack) {
        // Sem movimento, o anel vai direto para o lugar.
        ring = ringTarget
        draw()
      }
    },
    setPaused(value) {
      paused = value
      if (paused) {
        stop()
        if (ready && !fellBack) draw()
      } else {
        start()
      }
    },
    /** Só para conferir: quantos milissegundos a placa de vídeo leva por quadro. */
    timeFrames(frames = 30) {
      if (!ready) return null
      let total = 0
      for (let i = 0; i < frames; i++) total += timeFrame()
      return { ms: total / frames, size: `${canvas.width}x${canvas.height}`, quality }
    },
    dispose() {
      disposed = true
      stop()
      clearTimeout(pollId)
      clearTimeout(holdId)
      observer.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      // Solta o que foi criado na placa de vídeo, mas não encerra a ligação
      // com ela: o mesmo desenho pode ser retomado em seguida (o React monta
      // a página duas vezes no modo de desenvolvimento).
      if (engraving) gl.deleteTexture(engraving)
      for (const shader of shaders) gl.deleteShader(shader)
      gl.deleteProgram(program)
    },
  }
}
