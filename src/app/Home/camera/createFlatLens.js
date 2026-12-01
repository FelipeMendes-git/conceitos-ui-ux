/*
 * A lente em duas dimensões, para quem fica com a foto parada: aparelho sem
 * placa de vídeo, ou lento demais para o desenho 3D. Por cima da foto, ela
 * redesenha só o miolo da lente, o diafragma de nove lâminas e a luz atrás
 * dele, e põe por cima os reflexos do vidro, tirados do próprio desenho 3D
 * (reflections.webp). O movimento é o mesmo do 3D (motion.js): abre e fecha,
 * troca de cor, dispara no clique e fecha um pouco com o ponteiro perto. A
 * câmera não vira nem gira o anel: o corpo é uma foto.
 *
 * As cores repetem as contas do desenho 3D (bladesColor em shaders.js), feitas
 * aqui uma vez por lâmina em vez de ponto a ponto. Pesa pouco para o
 * processador: o círculo do diafragma tem uns 200 pontos de lado.
 */
import {
  IDLE_AFTER_SECONDS,
  LIGHTS,
  SHOT_SECONDS,
  START_SECONDS,
  breathsUntil,
  cycleIris,
  shotIris,
  toLight,
  withPupil,
} from './motion.js'
import reflectionsUrl from './reflections.webp'

const BLADE_COUNT = 9
const BLADE_RADIUS = 0.42
// A placa do diafragma fica atrás da boca da lente; vista de frente, encolhe
// nesta proporção (distância do olho até a boca, 8, sobre a distância até a
// placa, 8,95).
const DEPTH = 8 / 8.95
// O círculo em que se vê o diafragma, em raios da lente: o furo da lente
// esconde o resto da placa. Medido no desenho 3D.
const VISIBLE = 0.4375
// O desenho cobre um quadrado de 0,46 raio para cada lado do centro: o mesmo
// recorte da imagem dos reflexos.
const CROP = 0.46
const GLASS = [0.86, 0.9, 0.93] // o vidro da frente tinge um pouco o que está atrás dele
const KEY = normalize([-0.5, 0.62, 0.6]) // a luz principal do estúdio
const HALFWAY = normalize([KEY[0], KEY[1], KEY[2] + 1]) // entre a luz e o olho

// Quadros por segundo: o diafragma anda devagar, então bastam poucos. Sem
// placa de vídeo, cada quadro custa uns 2,5 ms do processador numa tela de
// 1440 pontos; a 15 por segundo, menos de 4% de um núcleo.
const ACTIVE_FPS = 30
const IDLE_FPS = 15

function normalize(v) {
  const length = Math.hypot(...v)
  return v.map((x) => x / length)
}

function smoothstep(edge0, edge1, x) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

// Luz (como o desenho 3D conta) para a cor da tela, de 0 a 255: o vidro
// tinge, os brilhos são comprimidos e vem a mesma curva do fim do desenho 3D.
function onScreen(light) {
  return light.map((c, i) => {
    const tinted = Math.max(0, c * GLASS[i])
    return 255 * Math.pow(tinted / (1 + 0.6 * tinted), 1 / 2.2)
  })
}

function css(rgb, alpha = 1) {
  const [r, g, b] = rgb.map((c) => Math.round(Math.min(255, Math.max(0, c))))
  return `rgb(${r} ${g} ${b} / ${alpha})`
}

function toScreen(light, alpha = 1) {
  return css(onScreen(light), alpha)
}

// Quanto somar na tela para que uma cor "light" ganhe "added" de luz: a página
// soma cores já convertidas, e o 3D soma a luz antes de converter.
function increment(light, added) {
  const before = onScreen(light)
  const after = onScreen(light.map((c, i) => c + added[i]))
  return after.map((value, i) => value - before[i])
}

// A cor da luz lambe a beira de cada lâmina e some em 0,1 unidade, como no
// 3D (a mesma curva suave). Nos primeiros 0,012, um fio de luz branca.
const SPILL_STOPS = [0, 0.12, 0.3, 0.5, 0.75, 1].map((f) => [f, 1 - f * f * (3 - 2 * f)])

// A cor de cada lâmina: cada uma está um pouco inclinada e pega a luz do
// estúdio de um jeito.
const BLADE_TONES = Array.from({ length: BLADE_COUNT }, (_, i) => {
  const a = (i * 2 * Math.PI) / BLADE_COUNT + 1.2
  const tilt = normalize([0.22 * Math.cos(a), 0.22 * Math.sin(a), 1])
  const dot = (u, v) => u[0] * v[0] + u[1] * v[1] + u[2] * v[2]
  const sheen = Math.pow(Math.max(dot(tilt, HALFWAY), 0), 18)
  const diffuse = Math.max(dot(tilt, KEY), 0)
  return [0.11, 0.115, 0.125].map((k) => 0.018 + k * sheen + 0.03 * diffuse)
})

/**
 * Começa a desenhar a lente 2D em "canvas", que a página põe sobre a foto,
 * centrado na boca da lente ("lens") e com 0,92 raio de lado.
 */
export function createFlatLens(canvas, lens, { still = false } = {}) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  const reflections = new Image()
  reflections.decoding = 'async'
  reflections.src = reflectionsUrl

  let time = START_SECONDS
  let lightIndex = 0
  let breathsSeen = 0
  let shot = -1
  let shotSwapped = true
  let lastStillShot = -Infinity
  let pointer = null
  let running = false
  let paused = false
  let disposed = false
  let frameId = 0
  let lastTick = null
  let lastDrawn = null
  let owed = 0

  function size() {
    const box = canvas.getBoundingClientRect()
    const ratio = window.devicePixelRatio || 1
    canvas.width = Math.max(2, Math.round(box.width * ratio))
    canvas.height = Math.max(2, Math.round(box.height * ratio))
  }

  function pointerActive() {
    return pointer !== null && performance.now() - pointer.at < IDLE_AFTER_SECONDS * 1000
  }

  function currentIris() {
    let iris = cycleIris(time)
    if (pointerActive()) {
      const box = lens.getBoundingClientRect()
      const radius = box.width / 2
      const distance = Math.hypot(pointer.x - (box.left + radius), pointer.y - (box.top + radius))
      iris = withPupil(iris, distance / radius, shot)
    }
    return shot >= 0 ? shotIris(shot, iris) : iris
  }

  function draw() {
    const w = canvas.width
    const unit = w / (2 * CROP) // pontos do desenho por raio da lente
    const k = DEPTH * unit // pontos do desenho por unidade da placa do diafragma
    const e = (0.02 + 0.365 * currentIris()) * k // quanto as lâminas saem do centro
    const r = BLADE_RADIUS * k
    const light = toLight(LIGHTS[lightIndex])
    // No 3D o eixo vertical sobe; aqui ele desce. Os ângulos são espelhados.
    const center = (i) => {
      const a = (i * 2 * Math.PI) / BLADE_COUNT
      return [e * Math.cos(a), -e * Math.sin(a)]
    }
    const disc = (i) => {
      const [x, y] = center(i)
      ctx.beginPath()
      ctx.arc(x, y, r, 0, 2 * Math.PI)
    }

    ctx.setTransform(1, 0, 0, 1, w / 2, w / 2)
    ctx.clearRect(-w, -w, 2 * w, 2 * w)
    ctx.save()
    ctx.beginPath()
    ctx.arc(0, 0, VISIBLE * unit, 0, 2 * Math.PI)
    ctx.clip()

    // Longe do centro, com o diafragma bem aberto, nenhuma lâmina está por
    // cima da outra: o 3D pinta essa borda pela fatia de cada lâmina, escura.
    for (let i = 0; i < BLADE_COUNT; i++) {
      const a0 = -((i + 1) * 2 * Math.PI) / BLADE_COUNT
      const a1 = -(i * 2 * Math.PI) / BLADE_COUNT
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.arc(0, 0, w, a0, a1)
      ctx.closePath()
      ctx.fillStyle = toScreen(BLADE_TONES[i].map((c) => c * 0.25))
      ctx.fill()
    }

    // Cada lâmina aparece onde está fora do seu círculo e dentro do círculo
    // da lâmina anterior, que fica por cima dela.
    for (let i = 0; i < BLADE_COUNT; i++) {
      const tone = BLADE_TONES[i]
      const [px, py] = center(i - 1)
      const [ox, oy] = center(i)
      ctx.save()
      disc(i - 1)
      ctx.clip()
      ctx.beginPath()
      ctx.rect(-w, -w, 2 * w, 2 * w)
      ctx.arc(ox, oy, r, 0, 2 * Math.PI)
      ctx.clip('evenodd')
      ctx.fillStyle = toScreen(tone)
      ctx.fillRect(-w, -w, 2 * w, 2 * w)

      // A sombra que a lâmina de cima faz, junto da beira dela.
      const shadow = ctx.createRadialGradient(px, py, Math.max(0, r - 0.07 * k), px, py, r)
      shadow.addColorStop(0, 'rgb(0 0 0 / 0)')
      shadow.addColorStop(1, 'rgb(0 0 0 / 0.47)')
      ctx.fillStyle = shadow
      ctx.fillRect(-w, -w, 2 * w, 2 * w)

      // O fio de luz na beira da própria lâmina e a cor da luz lambendo a
      // beira, somados por cima (por isso a sombra continua por baixo).
      const edge = ctx.createRadialGradient(ox, oy, r, ox, oy, r + 0.1 * k)
      for (const [f, amount] of SPILL_STOPS) {
        const highlight = f === 0 ? 0.16 : 0
        edge.addColorStop(f, css(increment(tone, light.map((c) => 0.1 * c * amount + highlight))))
      }
      ctx.globalCompositeOperation = 'lighter'
      ctx.fillStyle = edge
      ctx.fillRect(-w, -w, 2 * w, 2 * w)
      ctx.globalCompositeOperation = 'source-over'
      ctx.restore()
    }

    // A luz, na abertura que sobra entre as nove lâminas: um pouco mais forte
    // no meio.
    ctx.save()
    for (let i = 0; i < BLADE_COUNT; i++) {
      disc(i)
      ctx.clip()
    }
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, VISIBLE * unit)
    glow.addColorStop(0, toScreen(light.map((c) => c * 1.06)))
    glow.addColorStop(1, toScreen(light.map((c) => c * 0.91)))
    ctx.fillStyle = glow
    ctx.fillRect(-w, -w, 2 * w, 2 * w)
    ctx.restore()

    // Os reflexos do vidro da frente, somados por cima. A imagem guarda quanto
    // cada reflexo acrescenta a uma lâmina, já na conta da tela.
    if (reflections.complete && reflections.naturalWidth > 0) {
      ctx.globalCompositeOperation = 'lighter'
      ctx.drawImage(reflections, -w / 2, -w / 2, w, w)
      ctx.globalCompositeOperation = 'source-over'
    }
    ctx.restore()
  }

  function step(dt) {
    time += dt
    const breaths = breathsUntil(time)
    if (breaths > breathsSeen) {
      breathsSeen = breaths
      lightIndex = (lightIndex + 1) % LIGHTS.length
    }
    if (shot >= 0) {
      shot += dt
      if (!shotSwapped && shot > 0.12) {
        shotSwapped = true
        lightIndex = (lightIndex + 1) % LIGHTS.length
      }
      if (shot > SHOT_SECONDS) shot = -1
    }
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
    const interval = 1000 / (pointerActive() || shot >= 0 ? ACTIVE_FPS : IDLE_FPS)
    if (owed < interval - 0.5) return
    owed = Math.min(owed - interval, interval)
    step(Math.min((now - lastDrawn) / 1000, 0.1))
    lastDrawn = now
    draw()
  }

  function start() {
    if (running || paused || still || disposed) return
    running = true
    lastTick = null
    owed = 0
    frameId = requestAnimationFrame(frame)
  }

  function stop() {
    running = false
    cancelAnimationFrame(frameId)
  }

  function onPointerMove(event) {
    if (event.pointerType !== 'mouse') return
    pointer = { x: event.clientX, y: event.clientY, at: performance.now() }
  }

  const observer = new ResizeObserver(() => {
    size()
    draw()
  })

  // Os reflexos chegam depois do primeiro quadro: redesenha com eles.
  reflections.addEventListener('load', () => {
    if (!disposed && !running) draw()
  })

  size()
  draw()
  observer.observe(canvas)
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  start()

  return {
    fire() {
      if (!running) {
        if (performance.now() - lastStillShot < 500) return
        lastStillShot = performance.now()
        lightIndex = (lightIndex + 1) % LIGHTS.length
        draw()
        return
      }
      if (shot >= 0 && shot < 0.5) return
      shot = 0
      shotSwapped = false
    },
    // O anel da frente faz parte da foto: aqui ele não gira.
    turnRing() {},
    setPaused(value) {
      paused = value
      if (paused) stop()
      else start()
    },
    /** Só para conferir: quantos milissegundos leva desenhar um quadro. */
    timeFrames(frames = 30) {
      const began = performance.now()
      for (let i = 0; i < frames; i++) {
        draw()
        ctx.getImageData(0, 0, 1, 1) // espera o desenho terminar de verdade
      }
      return { ms: (performance.now() - began) / frames, size: `${canvas.width}x${canvas.height}` }
    },
    dispose() {
      disposed = true
      stop()
      observer.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
    },
  }
}
