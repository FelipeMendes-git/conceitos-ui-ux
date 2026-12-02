/*
 * O motor das fotos que se distorcem.
 *
 * Cada foto da página continua sendo uma imagem comum (com texto
 * alternativo, no lugar certo do layout). Por cima dela fica um quadro de
 * desenho do mesmo tamanho, onde a placa de vídeo redesenha a foto a cada
 * quadro, buscando cada pixel um pouco fora do lugar. A imagem de baixo só
 * some quando o desenho de cima está pronto; sem placa de vídeo, ela fica.
 *
 * Um quadro por foto, e não um só para a página inteira: assim o desenho
 * rola junto com a página, sem atraso de um quadro, e cada foto só trabalha
 * quando está na janela.
 *
 * As escolhas do laboratório (efeito, força, parado) valem para todas as
 * fotos ao mesmo tempo e ficam aqui, fora do React, porque o laço de
 * desenho lê esses valores 60 vezes por segundo.
 */

export const EFFECT_INDEX = { liquido: 0, lente: 1, rolagem: 2, cores: 3, mosaico: 4 }

const VERTEX = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`

/* O desenho de cada pixel. vUv é a posição dele na foto (0 a 1); o que muda
   de um efeito para outro é de onde ele busca a cor. */
const FRAGMENT = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTexA;
uniform sampler2D uTexB;
uniform vec2 uBox;
uniform vec2 uSizeA;
uniform vec2 uSizeB;
uniform vec2 uMouse;
uniform vec2 uDrift;
uniform float uHover;
uniform float uTime;
uniform float uVel;
uniform float uAmt;
uniform float uPulse;
uniform float uSwap;
uniform int uMode;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

/* Como "cobrir" a caixa: a foto preenche tudo e corta as sobras. */
vec2 cover(vec2 uv, vec2 img) {
  float rb = uBox.x / uBox.y;
  float ri = img.x / img.y;
  vec2 s = rb > ri ? vec2(1.0, ri / rb) : vec2(rb / ri, 1.0);
  return (uv - 0.5) * s + 0.5;
}

/* A foto; durante a troca, a de saída derrete na de entrada. */
vec4 photo(vec2 uv) {
  vec4 a = texture2D(uTexA, cover(uv, uSizeA));
  if (uSwap <= 0.0) return a;
  float n = noise(uv * 3.5 + 2.0);
  vec2 dir = vec2(n - 0.5, noise(uv * 3.5 + 9.0) - 0.5);
  a = texture2D(uTexA, cover(uv + dir * uSwap * 0.7, uSizeA));
  vec4 b = texture2D(uTexB, cover(uv - dir * (1.0 - uSwap) * 0.7, uSizeB));
  float t = clamp(uSwap * 1.6 - n * 0.6, 0.0, 1.0);
  return mix(a, b, smoothstep(0.0, 1.0, t));
}

void main() {
  vec2 uv = vUv;
  vec2 asp = vec2(uBox.x / uBox.y, 1.0);
  vec2 toM = (uv - uMouse) * asp;
  float d = length(toM);
  vec2 dirM = d > 0.0001 ? toM / d : vec2(0.0);

  /* O pulso: quando o efeito muda, uma onda sai do meio de cada foto. */
  vec2 c = (uv - 0.5) * asp;
  float dc = length(c);
  vec2 dirC = dc > 0.0001 ? c / dc : vec2(0.0);
  float ring = uPulse * exp(-pow((dc - (1.0 - uPulse) * 1.3) * 5.0, 2.0));

  float a = uAmt;
  vec2 off = vec2(0.0);
  vec4 col;

  if (uMode == 0) {
    /* Líquido: ondas em círculo a partir do mouse, e um correr leve de água
       na foto toda. */
    float fall = exp(-d * d * 8.0) * uHover;
    off += dirM / asp * sin(d * 30.0 - uTime * 5.0) * 0.032 * a * fall;
    off += (vec2(noise(uv * 3.0 + uTime * 0.22), noise(uv * 3.0 + 7.0 - uTime * 0.18)) - 0.5) * 0.016 * a;
    off += dirC / asp * ring * 0.07 * (0.4 + a);
    col = photo(uv + off);
  } else if (uMode == 1) {
    /* Lente: o que está sob o mouse incha, como debaixo de uma lupa. */
    float r = mix(0.2, 0.42, a);
    float k = (1.0 - smoothstep(0.0, r, d)) * uHover;
    off -= (uv - uMouse) * k * k * mix(0.35, 0.7, a);
    float kc = ring * 0.6;
    off -= (uv - 0.5) * kc;
    col = photo(uv + off);
    /* A borda da lente pega um pouco de luz, como vidro. */
    col.rgb += k * (1.0 - k) * 0.35;
  } else if (uMode == 2) {
    /* Rolagem: a foto entorta conforme a velocidade da página e volta
       quando ela para. O meio anda mais que as pontas. */
    float v = uVel * (0.35 + a * 1.3) + ring * 0.25;
    off.y += sin(uv.x * 3.14159) * v * 0.14;
    off += (uv - 0.5) * -abs(v) * 0.1;
    float split = v * 0.012;
    col.r = photo(uv + off + vec2(0.0, split)).r;
    col.ga = photo(uv + off).ga;
    col.b = photo(uv + off - vec2(0.0, split)).b;
  } else if (uMode == 3) {
    /* Cores: vermelho, verde e azul se separam no rumo do movimento. */
    vec2 s = uDrift * 0.05 * a + vec2(0.0, uVel * 0.035 * a);
    s += vec2(0.006 + 0.01 * a, 0.0) * uHover * exp(-d * d * 3.0);
    s += dirC / asp * ring * 0.05;
    s += vec2(sin(uTime * 0.9), cos(uTime * 0.7)) * 0.0015 * a;
    col.r = photo(uv + s).r;
    col.ga = photo(uv).ga;
    col.b = photo(uv - s).b;
  } else {
    /* Mosaico: perto do mouse, a foto vira quadradinhos. O tamanho do
       quadradinho é decidido por uma grade grossa, para os degraus ficarem
       limpos. */
    float base = mix(24.0, 72.0, a);
    vec2 px = uv * uBox;
    vec2 coarse = (floor(px / base) + 0.5) * base / uBox;
    float dk = length((coarse - uMouse) * asp);
    float dck = length((coarse - 0.5) * asp);
    float ringK = uPulse * exp(-pow((dck - (1.0 - uPulse) * 1.3) * 3.0, 2.0));
    float f = max(exp(-dk * dk * 6.0) * uHover, ringK);
    if (f > 0.08) {
      float cell = base / pow(2.0, floor((1.0 - f) * 4.0));
      uv = (floor(px / cell) + 0.5) * cell / uBox;
    }
    col = photo(uv);
  }

  gl_FragColor = vec4(col.rgb, 1.0);
}`

/* ---------- O estado comum a todas as fotos ---------- */

const settings = { mode: 0, amount: 0.5, paused: false }
const photos = new Set()
let pulseStart = -1e9
let frame = 0
let lastTime = 0
let lastScroll = 0
let velocity = 0

/* Os números ao vivo de "Quanto custa": quantas fotos a placa de vídeo está
   redesenhando agora e quantos quadros por segundo. */
const listeners = new Set()
let stats = { drawing: 0, fps: 0 }
let frames = 0
let statsTime = 0

export const statsStore = {
  get: () => stats,
  subscribe: (l) => {
    listeners.add(l)
    return () => listeners.delete(l)
  },
}

export function setSettings(next) {
  const modeChanged = next.mode !== undefined && next.mode !== settings.mode
  Object.assign(settings, next)
  if (modeChanged) pulse()
  wake()
}

/** Uma onda em todas as fotos ao mesmo tempo. */
export function pulse() {
  pulseStart = performance.now()
  wake()
}

function wake() {
  if (!frame && photos.size) {
    lastTime = performance.now()
    lastScroll = window.scrollY
    frame = requestAnimationFrame(tick)
  }
}

function tick(now) {
  const dt = Math.min(0.1, (now - lastTime) / 1000) || 1 / 60
  lastTime = now

  // A velocidade da rolagem, de -1 a 1, suavizada para a foto voltar devagar.
  const scrolled = window.scrollY - lastScroll
  lastScroll = window.scrollY
  const target = settings.paused ? 0 : Math.max(-1, Math.min(1, scrolled / dt / 2600))
  velocity += (target - velocity) * Math.min(1, dt * 7)

  const pulseValue = settings.paused ? 0 : Math.max(0, 1 - (now - pulseStart) / 1300)
  let busy = pulseValue > 0 || Math.abs(velocity) > 0.002
  let drawing = 0

  for (const p of photos) {
    if (!p.visible || !p.ready) continue
    if (p.draw(now / 1000, dt, velocity, pulseValue)) busy = true
    drawing++
  }

  frames++
  if (now - statsTime > 600) {
    const fps = Math.round((frames * 1000) / (now - statsTime))
    statsTime = now
    frames = 0
    if (fps !== stats.fps || drawing !== stats.drawing) {
      stats = { drawing, fps: settings.paused || !busy ? 0 : fps }
      listeners.forEach((l) => l())
    }
  }

  // Sem nada mexendo, o laço dorme até o próximo mouse, rolagem ou escolha.
  if (busy && !settings.paused) {
    frame = requestAnimationFrame(tick)
  } else {
    frame = 0
    if (stats.fps !== 0) {
      stats = { drawing, fps: 0 }
      listeners.forEach((l) => l())
    }
  }
}

// A rolagem acorda o laço: é ela que entorta as fotos no efeito "Rolagem".
if (typeof window !== 'undefined') window.addEventListener('scroll', wake, { passive: true })

/* ---------- Uma foto ---------- */

function loadImage(src) {
  const img = new Image()
  img.decoding = 'async'
  img.src = src
  return img.decode().then(() => img)
}

/**
 * Liga uma foto ao motor. "box" é o elemento que segura a imagem e o quadro
 * de desenho; "img" é a imagem comum, que fica de reserva.
 * Devolve { swapTo, destroy } ou null se o aparelho não desenha.
 */
export function attachPhoto(box, canvas, img, onReady) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: false })
  if (!gl) return null

  const program = buildProgram(gl)
  if (!program) return null
  gl.useProgram(program)

  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const aPos = gl.getAttribLocation(program, 'aPos')
  gl.enableVertexAttribArray(aPos)
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

  const u = {}
  for (const name of ['uTexA', 'uTexB', 'uBox', 'uSizeA', 'uSizeB', 'uMouse', 'uDrift', 'uHover', 'uTime', 'uVel', 'uAmt', 'uPulse', 'uSwap', 'uMode']) {
    u[name] = gl.getUniformLocation(program, name)
  }
  gl.uniform1i(u.uTexA, 0)
  gl.uniform1i(u.uTexB, 1)

  const texA = gl.createTexture()
  const texB = gl.createTexture()
  let sizeA = [1, 1]
  let sizeB = [1, 1]

  function upload(tex, unit, image) {
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    return [image.naturalWidth, image.naturalHeight]
  }

  // O mouse em coordenadas da foto (0 a 1, de baixo para cima), suavizado.
  const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, dx: 0, dy: 0 }
  let hover = 0
  let hoverTarget = 0
  let swap = 0
  let swapping = false
  let width = 0
  let height = 0
  let lost = false

  const photo = {
    visible: false,
    ready: false,
    draw(time, dt, vel, pulseValue) {
      if (lost) return false
      const still = settings.paused
      const k = Math.min(1, dt * 9)
      hover += ((still ? 0 : hoverTarget) - hover) * Math.min(1, dt * 5)
      const px = mouse.x
      const py = mouse.y
      mouse.x += (mouse.tx - mouse.x) * k
      mouse.y += (mouse.ty - mouse.y) * k
      // A deriva é a velocidade do mouse; ela some sozinha quando ele para.
      mouse.dx += ((mouse.x - px) / dt - mouse.dx) * k
      mouse.dy += ((mouse.y - py) / dt - mouse.dy) * k
      if (still) mouse.dx = mouse.dy = 0

      if (swapping) {
        swap = still ? 1 : Math.min(1, swap + dt / 1.4)
        if (swap >= 1) finishSwap()
      }

      resize()
      gl.uniform2f(u.uBox, width, height)
      gl.uniform2f(u.uSizeA, sizeA[0], sizeA[1])
      gl.uniform2f(u.uSizeB, sizeB[0], sizeB[1])
      gl.uniform2f(u.uMouse, mouse.x, mouse.y)
      gl.uniform2f(u.uDrift, Math.max(-3, Math.min(3, mouse.dx)), Math.max(-3, Math.min(3, mouse.dy)))
      gl.uniform1f(u.uHover, hover)
      gl.uniform1f(u.uTime, still ? 0 : time)
      gl.uniform1f(u.uVel, vel)
      gl.uniform1f(u.uAmt, still ? 0 : settings.amount)
      gl.uniform1f(u.uPulse, pulseValue)
      gl.uniform1f(u.uSwap, swapping ? swap : 0)
      gl.uniform1i(u.uMode, settings.mode)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)

      // Ainda há o que mexer? O efeito líquido corre sempre; os outros, só
      // enquanto o mouse, a deriva ou a troca estão em movimento.
      const moving =
        hover > 0.002 ||
        Math.abs(mouse.dx) + Math.abs(mouse.dy) > 0.002 ||
        Math.abs(mouse.tx - mouse.x) + Math.abs(mouse.ty - mouse.y) > 0.0005
      return !still && (settings.mode === EFFECT_INDEX.liquido || settings.mode === EFFECT_INDEX.cores || moving || swapping)
    },
  }

  function resize() {
    const rect = box.getBoundingClientRect()
    const ratio = Math.min(window.devicePixelRatio || 1, 1.75)
    const w = Math.max(1, Math.round(rect.width * ratio))
    const h = Math.max(1, Math.round(rect.height * ratio))
    width = rect.width || 1
    height = rect.height || 1
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
      gl.viewport(0, 0, w, h)
    }
  }

  function finishSwap() {
    swapping = false
    swap = 0
    // A foto que entrou vira a foto de base.
    const t = photo.texA
    photo.texA = photo.texB
    photo.texB = t
    sizeA = sizeB
    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, photo.texA)
    gl.activeTexture(gl.TEXTURE1)
    gl.bindTexture(gl.TEXTURE_2D, photo.texB)
  }
  photo.texA = texA
  photo.texB = texB

  // O mouse e o dedo.
  function point(e) {
    const rect = box.getBoundingClientRect()
    mouse.tx = (e.clientX - rect.left) / rect.width
    mouse.ty = 1 - (e.clientY - rect.top) / rect.height
  }
  function enter(e) {
    point(e)
    if (hover < 0.05) {
      mouse.x = mouse.tx
      mouse.y = mouse.ty
    }
    hoverTarget = 1
    wake()
  }
  function move(e) {
    point(e)
    hoverTarget = 1
    wake()
  }
  function leave() {
    hoverTarget = 0
    wake()
  }
  box.addEventListener('pointerenter', enter)
  box.addEventListener('pointerdown', enter)
  box.addEventListener('pointermove', move)
  box.addEventListener('pointerleave', leave)
  box.addEventListener('pointercancel', leave)

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    lost = true
    box.dataset.gl = 'off'
  })

  // A foto só é baixada e preparada quando chega perto da janela.
  let resolveReady
  const ready = new Promise((r) => (resolveReady = r))
  let started = false
  function start() {
    started = true
    const source = img.complete && img.naturalWidth ? Promise.resolve(img) : loadImage(img.currentSrc || img.src)
    source
      .then((image) => {
        if (lost) return
        sizeA = upload(photo.texA, 0, image)
        photo.ready = true
        photos.add(photo)
        drawOnce()
        box.dataset.gl = 'on'
        onReady?.()
        resolveReady()
        wake()
      })
      .catch(() => {})
  }

  // Só trabalha quem está na janela (com uma folga, para chegar pronto).
  const io = new IntersectionObserver(
    ([entry]) => {
      photo.visible = entry.isIntersecting
      if (!photo.visible) return
      if (!started) start()
      drawOnce()
      wake()
    },
    { rootMargin: '300px 0px' },
  )
  io.observe(box)

  function drawOnce() {
    if (photo.ready && !lost) photo.draw(performance.now() / 1000, 1 / 60, velocity, 0)
  }

  return {
    /** Troca a foto por outra, derretendo uma na outra. */
    swapTo(src) {
      ready.then(() =>
        loadImage(src).then((next) => {
          if (lost) return
          if (swapping) finishSwap()
          sizeB = upload(photo.texB, 1, next)
          gl.activeTexture(gl.TEXTURE0)
          gl.bindTexture(gl.TEXTURE_2D, photo.texA)
          swap = 0
          swapping = true
          wake()
          if (settings.paused) {
            finishSwap()
            drawOnce()
          }
        }),
      )
    },
    redraw: drawOnce,
    destroy() {
      io.disconnect()
      photos.delete(photo)
      box.removeEventListener('pointerenter', enter)
      box.removeEventListener('pointerdown', enter)
      box.removeEventListener('pointermove', move)
      box.removeEventListener('pointerleave', leave)
      box.removeEventListener('pointercancel', leave)
      // O contexto não é descartado à força: o React, em desenvolvimento,
      // desmonta e monta de novo no mesmo quadro de desenho. Ele some
      // sozinho quando o quadro sai da página.
      lost = true
    },
  }
}

/** Redesenha todas as fotos uma vez (depois de uma escolha com a cena parada). */
export function redrawAll() {
  for (const p of photos) if (p.visible && p.ready) p.draw(performance.now() / 1000, 1 / 60, 0, 0)
}

function buildProgram(gl) {
  const compile = (type, source) => {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(shader))
      return null
    }
    return shader
  }
  const vs = compile(gl.VERTEX_SHADER, VERTEX)
  const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT)
  if (!vs || !fs) return null
  const program = gl.createProgram()
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}
