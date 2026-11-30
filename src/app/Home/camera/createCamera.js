/*
 * Liga o desenho da câmera (shaders.js) à página: onde ela fica, o que ela
 * faz sozinha e como responde a quem está olhando.
 *
 * Sozinha: o diafragma abre e fecha num ciclo de 9 segundos, a luz de trás
 * troca de cor a cada fechada e a câmera passeia o olhar devagar.
 * Com o ponteiro: ela vira para onde ele está e fecha um pouco o diafragma
 * quando ele chega perto da lente. Um clique dispara; a rodinha do mouse
 * gira o anel da frente da lente.
 */
import { FRAGMENT_SHADER, VERTEX_SHADER } from './shaders.js'

// As cores da luz atrás do diafragma, na ordem em que aparecem.
const LIGHTS = ['#2447d8', '#e5432d', '#1f8f5f', '#f1eee7']

const BREATH_SECONDS = 9 // um ciclo de abrir e fechar
const SHOT_SECONDS = 0.46 // quanto dura um disparo
const IDLE_AFTER_SECONDS = 2.6 // ponteiro parado por esse tempo: a câmera volta a passear
const MAX_YAW = 0.25 // até onde ela vira para os lados, em radianos (uns 14 graus)
const MAX_PITCH = 0.16 // e para cima e para baixo
const RING_TURN = 0.0022 // quanto o anel gira por ponto rolado: um passo da rodinha dá uns 12 graus
const FULL_TURN = 2 * Math.PI

// A cor em hexadecimal vira luz: o desenho trabalha com luz e só no fim
// converte para a tela, então a conta é desfeita aqui.
function toLight(hex) {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  return channels.map((value) => Math.pow(value, 2.2) * 1.25)
}

function ease(x) {
  return x * x * (3 - 2 * x)
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function buildProgram(gl) {
  const compile = (type, source) => {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader))
    }
    return shader
  }
  const program = gl.createProgram()
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX_SHADER))
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER))
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program))
  }
  return program
}

// As inscrições são escritas numa imagem de duas faixas. A de cima é uma tira
// comprida, que o desenho enrola em volta da lente; ela tem a mesma proporção
// do anel, para as letras não saírem esticadas. A de baixo guarda, no começo,
// o nome que vai gravado na corcova do visor.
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

  // Posição de cada trecho em volta do anel: 0 é o alto, 0,5 é embaixo.
  const pieces = [
    ['CONCEITOS UI/UX', 0.89],
    ['GUIA VISUAL', 0.12],
    ['1:1.4/50', 0.4],
    ['Ø67', 0.6],
  ]
  for (const [text, turn] of pieces) {
    const x = turn * strip.width
    for (const wrap of [-strip.width, 0, strip.width]) ctx.fillText(text, x + wrap, 26)
  }

  // O nome cabe nos primeiros 192 pontos, a mesma proporção da plaquinha.
  ctx.font = '500 30px "Host Grotesk", system-ui, sans-serif'
  ctx.letterSpacing = '0.5px'
  ctx.fillText('Conceitos', 96, 73)

  gl.bindTexture(gl.TEXTURE_2D, texture)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, strip)
  gl.generateMipmap(gl.TEXTURE_2D)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
}

/**
 * Começa a desenhar a câmera em "canvas". "lens" é um elemento da página que
 * marca onde fica a boca da lente e de que tamanho ela é: assim a posição da
 * câmera em cada largura de janela é decidida no CSS, não aqui.
 *
 * Devolve os comandos da câmera, ou null se o navegador não tem WebGL 2.
 */
export function createCamera(canvas, lens, { still = false, pose = null } = {}) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    powerPreference: 'high-performance',
  })
  if (!gl) return null

  const program = buildProgram(gl)
  gl.useProgram(program)
  const uniform = (name) => gl.getUniformLocation(program, name)
  const uResolution = uniform('uResolution')
  const uCenter = uniform('uCenter')
  const uScale = uniform('uScale')
  const uAim = uniform('uAim')
  const uIris = uniform('uIris')
  const uLight = uniform('uLight')
  const uButton = uniform('uButton')
  const uFocus = uniform('uFocus')
  const uRing = uniform('uRing')

  const engraving = gl.createTexture()
  drawEngraving(gl, engraving)
  gl.uniform1i(uniform('uEngraving'), 0)
  // A letra da casa pode chegar depois: a inscrição é reescrita quando chegar.
  document.fonts?.load('500 32px "Host Grotesk"').then(() => {
    if (!disposed) {
      drawEngraving(gl, engraving)
      if (!running) draw()
    }
  })

  /* ---------- Onde a câmera fica ---------- */

  // Quantos pontos desenhar por ponto da tela. Em tela comum desenha-se uma
  // vez e meia e o navegador reduz: é o que tira o serrilhado das bordas. Se a
  // máquina não der conta, "quality" cai sozinho (ver "frame").
  let quality = 1
  let sharpness = 1.5
  let center = [0, 0] // centro da lente, em pontos do desenho, a partir do canto de baixo
  let scale = 1 // raio da lente, em pontos do desenho
  let lensInViewport = { x: 0, y: 0, radius: 1 } // o mesmo, medido na janela, para o ponteiro

  function place() {
    const area = canvas.getBoundingClientRect()
    const mouth = lens.getBoundingClientRect()
    sharpness = clamp((window.devicePixelRatio || 1) * 1.5, 1.5, 2) * quality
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

  let time = pose ? pose.time : 0
  let aim = pose ? [pose.yaw, pose.pitch] : [0, 0]
  let ring = pose ? pose.ring : 0 // giro do anel da frente, em radianos
  let ringTarget = ring // aonde a rodinha mandou o anel ir
  let lightIndex = 0
  let light = toLight(LIGHTS[0])
  let breathsSeen = 0 // quantas fechadas do ciclo já trocaram a luz
  let shot = -1 // segundos desde o último disparo; negativo = nenhum em curso
  let shotSwapped = true
  let pointer = null // { x, y, at }: última posição do mouse e quando foi
  let running = false
  let paused = false
  let disposed = false
  let frameId = 0
  let last = null
  let slowFrames = 0 // quadros lentos seguidos
  let slowTime = 0 // e quanto tempo eles somam

  function nextLight() {
    lightIndex = (lightIndex + 1) % LIGHTS.length
    light = toLight(LIGHTS[lightIndex])
  }

  // Quanto o diafragma está fechado no ciclo sozinho: 0 aberto, 1 fechado.
  function breath(seconds) {
    return ease(0.5 - 0.5 * Math.cos((2 * Math.PI * seconds) / BREATH_SECONDS))
  }

  function draw() {
    const pointerActive = pointer && performance.now() - pointer.at < IDLE_AFTER_SECONDS * 1000

    // O diafragma: o ciclo próprio, mais a "pupila" quando o ponteiro chega
    // perto, mais o disparo, que fecha tudo por um instante.
    let iris = pose ? pose.iris : 0.06 + 0.82 * breath(time)
    if (pointerActive && !pose) {
      const distance = Math.hypot(pointer.x - lensInViewport.x, pointer.y - lensInViewport.y)
      const near = 1 - clamp((distance / lensInViewport.radius - 0.8) / 1.6, 0, 1)
      iris = Math.min(0.94, iris + 0.3 * ease(near))
    }
    let button = 0
    if (shot >= 0) {
      const closing = clamp(shot / 0.09, 0, 1)
      const opening = clamp((shot - 0.2) / (SHOT_SECONDS - 0.2), 0, 1)
      iris = iris + (1.18 - iris) * ease(closing) * (1 - ease(opening))
      button = ease(clamp(shot / 0.06, 0, 1)) * (1 - ease(clamp((shot - 0.16) / 0.2, 0, 1)))
    }

    gl.uniform2f(uResolution, canvas.width, canvas.height)
    gl.uniform2f(uCenter, center[0], center[1])
    gl.uniform1f(uScale, scale)
    gl.uniform2f(uAim, aim[0], aim[1])
    gl.uniform1f(uIris, iris)
    gl.uniform3f(uLight, light[0], light[1], light[2])
    gl.uniform1f(uButton, button)
    gl.uniform1f(uFocus, 0.2 * Math.sin(time * 0.37) + (shot >= 0 ? 0.06 * Math.sin(shot * 30) : 0))
    gl.uniform1f(uRing, ring)
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  function step(dt) {
    time += dt

    // A luz troca no meio de cada fechada do ciclo, quando não dá para ver.
    const breaths = Math.floor(time / BREATH_SECONDS + 0.5)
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
    if (pointer && performance.now() - pointer.at < IDLE_AFTER_SECONDS * 1000) {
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

  function frame(now) {
    if (!running) return
    if (last !== null) {
      const dt = Math.min((now - last) / 1000, 0.1)
      step(dt)
      // Máquina sem fôlego: depois de seis quadros lentos seguidos, o desenho
      // passa a ter menos pontos, na medida do atraso, em vez de engasgar.
      // Um quadro lento isolado (a aba voltando do fundo) não conta.
      if (dt > 0.028) {
        slowFrames += 1
        slowTime += dt
      } else {
        slowFrames = 0
        slowTime = 0
      }
      if (slowFrames >= 6 && quality > 0.42) {
        quality = Math.max(0.42, quality * Math.sqrt(0.018 / (slowTime / slowFrames)))
        slowFrames = 0
        slowTime = 0
        place()
      }
    }
    last = now
    draw()
    frameId = requestAnimationFrame(frame)
  }

  function start() {
    if (running || paused || still || pose || disposed) return
    running = true
    last = null
    frameId = requestAnimationFrame(frame)
  }

  function stop() {
    running = false
    cancelAnimationFrame(frameId)
  }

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
    draw()
  })

  // Parada (pausa ou menos movimento), a câmera fica de frente, a meio caminho.
  function settle() {
    aim = [0, 0]
    time = BREATH_SECONDS * 0.22
  }

  place()
  if (still && !pose) settle()
  draw()
  start()
  observer.observe(canvas)
  observer.observe(lens.parentElement)
  window.addEventListener('pointermove', onPointerMove, { passive: true })

  return {
    /** Dispara: o diafragma fecha num estalo e a luz troca de cor. */
    fire() {
      if (!running) {
        // Sem movimento, o disparo só troca a luz.
        nextLight()
        draw()
        return
      }
      shot = 0
      shotSwapped = false
    },
    /** Gira o anel da frente da lente. "pixels" é quanto a rodinha rolou. */
    turnRing(pixels) {
      ringTarget += clamp(pixels, -600, 600) * RING_TURN
      if (!running) {
        // Sem movimento, o anel vai direto para o lugar.
        ring = ringTarget
        draw()
      }
    },
    setPaused(value) {
      paused = value
      if (paused) {
        stop()
        draw()
      } else {
        start()
      }
    },
    /** Só para conferir: quantos milissegundos a placa de vídeo leva por quadro. */
    timeFrames(frames = 30) {
      const pixel = new Uint8Array(4)
      const began = performance.now()
      for (let i = 0; i < frames; i++) {
        draw()
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel)
      }
      return { ms: (performance.now() - began) / frames, size: `${canvas.width}x${canvas.height}` }
    },
    dispose() {
      disposed = true
      stop()
      observer.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      // Solta o que foi criado na placa de vídeo, mas não encerra a ligação
      // com ela: o mesmo desenho pode ser retomado em seguida (o React monta
      // a página duas vezes no modo de desenvolvimento).
      gl.deleteTexture(engraving)
      gl.deleteProgram(program)
    },
  }
}
