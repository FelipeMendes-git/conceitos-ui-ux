/*
 * O palco da tela de Shaders: um canvas do tamanho da janela e um único
 * programa de placa de vídeo (o shader de fragmento) que calcula a cor de
 * cada pixel, muitas vezes por segundo.
 *
 * Nada de biblioteca: WebGL2 direto. A tela inteira é coberta por um
 * triângulo só, e o shader faz o resto.
 *
 * O que o shader recebe de fora (os "uniforms"):
 *   - tempo, tamanho da janela, posição do mouse;
 *   - a matéria atual e a anterior, e quanto da passagem já aconteceu;
 *   - o quanto cada uma das seis peças está ligada (de 0 a 1);
 *   - o retângulo do papel da abertura e o das letras do título, lidos da
 *     página a cada quadro, e as letras como máscara (um canvas 2D).
 */

const VERT = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`

const FRAG = `#version 300 es
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform float uScale;
uniform vec2 uMouse;
uniform float uTouch;

uniform int uMatterA;
uniform int uMatterB;
uniform float uMix;

// As seis peças, de 0 (desligada) a 1 (ligada).
uniform float uNoise;
uniform float uWarp;
uniform float uLight;
uniform float uPalette;
uniform float uGrain;
uniform float uReact;

uniform vec4 uHero;   // papel da abertura: x, y, largura, altura (pixels, origem embaixo)
uniform vec4 uTitle;  // letras do título
uniform float uHasTitle;
uniform sampler2D uMask;

out vec4 outColor;

// ---------- Ruído: uma aleatoriedade suave ----------
vec2 hash2(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return -1.0 + 2.0 * fract(sin(p) * 43758.5453123);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(dot(hash2(i), f), dot(hash2(i + vec2(1, 0)), f - vec2(1, 0)), u.x),
    mix(dot(hash2(i + vec2(0, 1)), f - vec2(0, 1)), dot(hash2(i + vec2(1, 1)), f - vec2(1, 1)), u.x),
    u.y);
}
// Várias camadas de ruído, cada uma menor e mais fraca: o detalhe natural.
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 r = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = r * p * 2.03; a *= 0.42; }
  return v;
}
float grain(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

// ---------- O cálculo: um número para cada ponto ----------
float field(vec2 p, float t) {
  // Deformação: o ponto é empurrado por outro ruído antes de ser lido.
  vec2 qn = vec2(fbm(p + vec2(0.0, t * 0.11)), fbm(p + vec2(5.2, 1.3) - t * 0.09));
  vec2 qw = 0.45 * vec2(sin(p.y * 1.3 + t * 0.3), cos(p.x * 1.1 - t * 0.25));
  vec2 pw = p + uWarp * 2.0 * mix(qw, qn, uNoise);
  // Ruído desligado: uma onda reta, o degradê comum.
  float wave = 0.42 * sin(pw.x * 0.9 + pw.y * 0.55 + t * 0.35);
  float n = fbm(pw * 1.1 + vec2(t * 0.04, -t * 0.03)) * 1.25;
  return mix(wave, n, uNoise);
}

// ---------- As matérias: regras de cor sobre o número ----------
vec3 paper(int m) {
  if (m == 0) return vec3(0.976, 0.957, 0.929);
  if (m == 1) return vec3(0.957, 0.961, 0.945);
  if (m == 2) return vec3(0.953, 0.953, 0.969);
  return vec3(0.078, 0.047, 0.051);
}
vec3 ink(int m) {
  if (m == 0) return vec3(0.18, 0.09, 0.17);
  if (m == 1) return vec3(0.09, 0.17, 0.15);
  if (m == 2) return vec3(0.13, 0.13, 0.22);
  return vec3(1.0, 0.86, 0.72);
}

vec3 matter(int m, float v, float f, vec2 p, vec3 n, float diff, float spec) {
  float shade = mix(1.0, 0.5 + 0.62 * diff, uLight);
  vec3 col;
  float sheen;
  if (m == 0) {          // Seda: cor de pele, coral e ameixa, com brilho forte
    col = v < 0.55 ? mix(vec3(0.24, 0.10, 0.22), vec3(0.91, 0.45, 0.35), v / 0.55)
                   : mix(vec3(0.91, 0.45, 0.35), vec3(0.97, 0.91, 0.84), (v - 0.55) / 0.45);
    sheen = 0.55;
  } else if (m == 1) {   // Mármore: pedra clara e veios finos e escuros
    float vein = 1.0 - smoothstep(0.0, 0.07, abs(sin(f * 8.5 + p.x * 0.7 + p.y * 0.2)));
    float vein2 = 1.0 - smoothstep(0.0, 0.03, abs(sin(f * 21.0 - p.y * 0.8)));
    col = mix(vec3(0.95, 0.955, 0.94), vec3(0.78, 0.84, 0.81), smoothstep(0.2, 0.9, v));
    col = mix(col, vec3(0.11, 0.21, 0.18), vein * 0.85 + vein2 * 0.35);
    sheen = 0.3;
  } else if (m == 2) {   // Holográfico: a cor muda com a inclinação, como película
    float h = v * 1.3 + n.x * 0.9 + n.y * 0.6;
    vec3 irid = 0.8 + 0.17 * cos(6.2832 * (h + vec3(0.0, 0.33, 0.67)));
    col = mix(vec3(0.85, 0.86, 0.9), irid, 0.72);
    sheen = 0.8;
  } else {               // Magma: rocha escura com o calor saindo pelas fendas
    float h = pow(clamp(v, 0.0, 1.0), 1.7);
    col = h < 0.35 ? mix(vec3(0.05, 0.02, 0.025), vec3(0.42, 0.05, 0.04), h / 0.35)
        : h < 0.7 ? mix(vec3(0.42, 0.05, 0.04), vec3(0.97, 0.38, 0.09), (h - 0.35) / 0.35)
        : mix(vec3(0.97, 0.38, 0.09), vec3(1.0, 0.86, 0.58), (h - 0.7) / 0.3);
    // A rocha ganha relevo; o que está quente brilha sozinho.
    shade = mix(shade, 1.0, smoothstep(0.35, 0.75, h));
    sheen = 0.12;
  }
  // Sem paleta: o número puro, em cinza.
  vec3 gray = m == 3 ? vec3(v * 0.85) : vec3(0.08 + 0.9 * v);
  col = mix(gray, col, uPalette);
  return col * shade + vec3(spec * sheen * uLight);
}

float boxMask(vec2 frag, vec4 r) {
  vec2 q = step(r.xy, frag) * step(frag, r.xy + r.zw);
  return q.x * q.y;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 p = (frag - 0.5 * uRes) / uRes.y * uScale;
  vec2 pm = (uMouse - 0.5 * uRes) / uRes.y * uScale;
  float t = uTime;

  // Reação ao toque: a textura se afasta do mouse e acende em volta dele.
  vec2 d = p - pm;
  float near = exp(-dot(d, d) * 5.0 / (uScale * 0.35)) * uTouch * uReact;
  p += normalize(d + 1e-4) * near * 0.35 * uScale * 0.3;

  float f = field(p, t);
  float v = clamp(f * 1.25 + 0.5, 0.0, 1.0);

  // Luz: a inclinação vem da diferença entre um pixel e os vizinhos.
  float k = uRes.y / uScale * 0.075;
  vec3 n = normalize(vec3(-dFdx(f) * k, -dFdy(f) * k, 1.0));
  vec3 L = normalize(vec3(-0.45, 0.6, 0.75));
  float diff = max(dot(n, L), 0.0);
  float spec = pow(max(dot(reflect(-L, n), vec3(0.0, 0.0, 1.0)), 0.0), 28.0);

  // A passagem de uma matéria para outra: dissolve por um ruído largo.
  float dn = fbm(p * 0.7 + 3.1) * 0.9 + 0.5;
  float w = clamp((uMix * 1.5 - 0.25 - dn) / 0.18 + 0.5, 0.0, 1.0);
  vec3 colA = matter(uMatterA, v, f, p, n, diff, spec);
  vec3 col = colA;
  // O papel e a tinta trocam na hora, junto com o texto da página; só a
  // textura passa devagar.
  vec3 pap = paper(uMatterB);
  vec3 ik = ink(uMatterB);
  if (w > 0.0) {
    vec3 colB = matter(uMatterB, v, f, p, n, diff, spec);
    float edge = 1.0 - abs(w * 2.0 - 1.0);
    col = mix(colA, colB, w) + edge * edge * vec3(0.35);
  }

  col += near * 0.16 * (uMatterB == 3 ? vec3(1.0, 0.55, 0.2) : vec3(1.0));

  // Grão: um chuvisco fino que muda a cada quadro.
  col += (grain(frag + fract(t * 7.0) * 113.0) - 0.5) * 0.07 * uGrain;

  // O papel da abertura, pintado pelo próprio shader, com fio fino em volta.
  float inHero = boxMask(frag, uHero);
  if (inHero > 0.0) {
    vec2 e = min(frag - uHero.xy, uHero.xy + uHero.zw - frag);
    float line = 1.0 - step(1.5, min(e.x, e.y));
    vec3 onPaper = mix(col, pap, 0.95);
    // As letras do título: janelas para a textura, com contraste a mais.
    if (uHasTitle > 0.5 && boxMask(frag, uTitle) > 0.0) {
      vec2 uv = (frag - uTitle.xy) / uTitle.zw;
      float a = texture(uMask, vec2(uv.x, 1.0 - uv.y)).a;
      // Onde a textura é quase da cor do papel (o mármore claro), as letras
      // puxam para a tinta, para o título nunca sumir.
      float lc = dot(col, vec3(0.299, 0.587, 0.114));
      float lp = dot(pap, vec3(0.299, 0.587, 0.114));
      float same = 1.0 - smoothstep(0.0, 0.5, abs(lc - lp));
      vec3 deep = mix(clamp((col - 0.5) * 1.2 + 0.5, 0.0, 1.0), ik, 0.62 * same);
      onPaper = mix(onPaper, deep, a);
    }
    col = mix(onPaper, ik, line);
  }

  outColor = vec4(col, 1.0);
}`

const PIECE_UNIFORMS = {
  ruido: 'uNoise',
  deformacao: 'uWarp',
  luz: 'uLight',
  paleta: 'uPalette',
  grao: 'uGrain',
  toque: 'uReact',
}

/* As nitidezes possíveis, da melhor para a mais leve, em pixels de
   aparelho por pixel da página. */
const qualityLevels = () => {
  const dpr = window.devicePixelRatio || 1
  return [Math.min(dpr, 1.5), Math.min(dpr, 1) * 0.75, 0.5]
}

function compile(gl, type, source) {
  const s = gl.createShader(type)
  gl.shaderSource(s, source)
  gl.compileShader(s)
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(s)
    gl.deleteShader(s)
    throw new Error(log)
  }
  return s
}

export class Stage {
  /**
   * canvas    o canvas fixo do tamanho da janela
   * onStats   recebe { pixels, fps } uma vez por segundo
   * onDegrade avisa quando a nitidez cai
   * onLost    avisa quando a placa de vídeo deixa de responder
   */
  constructor(canvas, { onStats, onDegrade, onLost } = {}) {
    this.canvas = canvas
    this.onStats = onStats
    this.onDegrade = onDegrade
    this.onLost = onLost

    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'default' })
    if (!gl) throw new Error('sem WebGL2')
    this.gl = gl

    const prog = gl.createProgram()
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog))
    gl.useProgram(prog)
    this.prog = prog

    // Um triângulo que cobre a tela inteira.
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'aPos')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    this.u = {}
    for (const name of [
      'uRes', 'uTime', 'uScale', 'uMouse', 'uTouch', 'uMatterA', 'uMatterB', 'uMix',
      'uNoise', 'uWarp', 'uLight', 'uPalette', 'uGrain', 'uReact',
      'uHero', 'uTitle', 'uHasTitle', 'uMask',
    ]) this.u[name] = gl.getUniformLocation(prog, name)

    // A máscara das letras do título.
    this.maskTex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, this.maskTex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.uniform1i(this.u.uMask, 0)
    this.hasMask = false

    // Estado
    this.time = 7.3 // começa num momento bonito, não no zero
    this.speed = 1
    this.scale = 3
    this.matterA = 0
    this.matterB = 0
    this.mix = 1
    this.pieces = { uNoise: 1, uWarp: 1, uLight: 1, uPalette: 1, uGrain: 1, uReact: 1 }
    this.targets = { ...this.pieces }
    this.mouse = [-9999, -9999]
    this.mouseTarget = [-9999, -9999]
    this.touch = 0
    this.lastMove = 0
    this.heroEl = null
    this.titleEl = null
    this.running = false
    this.quality = 0
    this.levels = qualityLevels()
    this.slow = 0
    this.frames = 0
    this.statsAt = performance.now()

    this.frame = this.frame.bind(this)
    this.resize = this.resize.bind(this)
    this.onMove = this.onMove.bind(this)
    this.requestDraw = this.requestDraw.bind(this)
    this.onContextLost = (e) => {
      e.preventDefault()
      this.stop()
      this.onLost?.()
    }

    window.addEventListener('resize', this.resize)
    window.addEventListener('scroll', this.requestDraw, { passive: true })
    window.addEventListener('pointermove', this.onMove, { passive: true })
    canvas.addEventListener('webglcontextlost', this.onContextLost)
    this.resize()
  }

  /* O retângulo de um elemento, em pixels do canvas, com a origem embaixo
     (como a placa de vídeo conta). */
  rectOf(el) {
    const r = el.getBoundingClientRect()
    const s = this.ratio
    return [r.left * s, (window.innerHeight - r.bottom) * s, r.width * s, r.height * s]
  }

  resize() {
    this.levels = qualityLevels()
    this.ratio = this.levels[this.quality]
    const w = Math.round(window.innerWidth * this.ratio)
    const h = Math.round(window.innerHeight * this.ratio)
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w
      this.canvas.height = h
    }
    this.drawMask()
    this.requestDraw()
  }

  /* As letras do título num canvas 2D, na mesma letra, tamanho e posição
     que o texto da página: viram a máscara por onde a textura aparece. */
  drawMask() {
    const el = this.titleEl
    if (!el) return
    const r = el.getBoundingClientRect()
    if (!r.width) return
    const s = this.ratio
    const cs = getComputedStyle(el)
    const c = document.createElement('canvas')
    c.width = Math.max(1, Math.round(r.width * s))
    c.height = Math.max(1, Math.round(r.height * s))
    const ctx = c.getContext('2d')
    const size = parseFloat(cs.fontSize) * s
    ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${size}px ${cs.fontFamily}`
    if ('letterSpacing' in ctx && cs.letterSpacing !== 'normal') {
      ctx.letterSpacing = `${parseFloat(cs.letterSpacing) * s}px`
    }
    ctx.textBaseline = 'alphabetic'
    ctx.fillStyle = '#fff'
    const m = ctx.measureText(el.textContent)
    const asc = m.fontBoundingBoxAscent ?? size * 0.9
    const desc = m.fontBoundingBoxDescent ?? size * 0.25
    // Uma linha: a linha de base fica onde o navegador a poria.
    const lineH = cs.lineHeight === 'normal' ? asc + desc : parseFloat(cs.lineHeight) * s
    const y = (c.height - lineH) / 2 + (lineH - (asc + desc)) / 2 + asc
    ctx.fillText(el.textContent, 0, y)

    const gl = this.gl
    gl.bindTexture(gl.TEXTURE_2D, this.maskTex)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c)
    this.hasMask = true
  }

  setTargets({ hero, title }) {
    this.heroEl = hero
    this.titleEl = title
    this.drawMask()
    this.requestDraw()
  }

  set({ matter, scale, speed, off }) {
    if (matter !== this.matterB) {
      // A matéria que está mais à vista vira a "anterior" e a passagem
      // recomeça. Parada, a troca é imediata.
      this.matterA = this.running ? (this.mix > 0.5 ? this.matterB : this.matterA) : matter
      this.matterB = matter
      this.mix = this.running ? 0 : 1
    }
    this.scale = scale
    this.speed = speed
    for (const [id, name] of Object.entries(PIECE_UNIFORMS)) {
      this.targets[name] = off.includes(id) ? 0 : 1
      if (!this.running) this.pieces[name] = this.targets[name]
    }
    this.requestDraw()
  }

  onMove(e) {
    this.mouseTarget = [e.clientX * this.ratio, (window.innerHeight - e.clientY) * this.ratio]
    if (this.mouse[0] < -999) this.mouse = [...this.mouseTarget]
    this.lastMove = performance.now()
  }

  start() {
    if (this.running) return
    this.running = true
    this.last = performance.now()
    this.statsAt = this.last
    this.frames = 0
    this.raf = requestAnimationFrame(this.frame)
  }

  stop() {
    this.running = false
    cancelAnimationFrame(this.raf)
    // Tudo chega ao fim na hora: a passagem, as peças, o toque.
    this.mix = 1
    this.matterA = this.matterB
    Object.assign(this.pieces, this.targets)
    this.touch = 0
    this.requestDraw()
  }

  /* Parada, a página ainda desenha um quadro quando algo muda (rolagem,
     troca no laboratório): é imagem nova, não movimento. */
  requestDraw() {
    if (this.running || this.pending) return
    this.pending = requestAnimationFrame(() => {
      this.pending = 0
      this.draw()
    })
  }

  frame(now) {
    if (!this.running) return
    const dt = Math.min(0.05, (now - this.last) / 1000)
    this.last = now
    this.time += dt * this.speed

    // As peças e a passagem chegam devagar ao alvo, em vez de pular.
    for (const k in this.pieces) this.pieces[k] += (this.targets[k] - this.pieces[k]) * Math.min(1, dt * 6)
    if (this.mix < 1) this.mix = Math.min(1, this.mix + dt / 1.1)
    else this.matterA = this.matterB

    // O toque acende ao mexer e apaga sozinho depois de um tempo parado.
    const idle = now - this.lastMove
    const want = idle < 900 ? 1 : 0
    this.touch += (want - this.touch) * Math.min(1, dt * (want ? 5 : 1.5))
    this.mouse[0] += (this.mouseTarget[0] - this.mouse[0]) * Math.min(1, dt * 8)
    this.mouse[1] += (this.mouseTarget[1] - this.mouse[1]) * Math.min(1, dt * 8)

    this.draw()
    this.measure(now)
    this.raf = requestAnimationFrame(this.frame)
  }

  /* Uma vez por segundo: quantos quadros saíram. Se o aparelho não acompanha
     por dois segundos seguidos, a nitidez cai um degrau. */
  measure(now) {
    this.frames++
    const span = now - this.statsAt
    if (span < 1000) return
    const fps = Math.round((this.frames * 1000) / span)
    this.frames = 0
    this.statsAt = now
    this.slow = fps < 40 && !document.hidden ? this.slow + 1 : 0
    if (this.slow >= 2 && this.quality < this.levels.length - 1) {
      this.quality++
      this.slow = 0
      this.resize()
      this.onDegrade?.(this.quality)
    }
    this.onStats?.({ pixels: this.canvas.width * this.canvas.height * fps, fps })
  }

  draw() {
    const gl = this.gl
    const { u } = this
    gl.viewport(0, 0, this.canvas.width, this.canvas.height)
    gl.uniform2f(u.uRes, this.canvas.width, this.canvas.height)
    gl.uniform1f(u.uTime, this.time)
    gl.uniform1f(u.uScale, this.scale)
    gl.uniform2f(u.uMouse, this.mouse[0], this.mouse[1])
    gl.uniform1f(u.uTouch, this.running ? this.touch : 0)
    gl.uniform1i(u.uMatterA, this.matterA)
    gl.uniform1i(u.uMatterB, this.matterB)
    gl.uniform1f(u.uMix, this.mix)
    for (const k in this.pieces) gl.uniform1f(u[k], this.pieces[k])

    if (this.heroEl) gl.uniform4f(u.uHero, ...this.rectOf(this.heroEl))
    else gl.uniform4f(u.uHero, -1, -1, 0, 0)
    if (this.titleEl && this.hasMask) {
      gl.uniform4f(u.uTitle, ...this.rectOf(this.titleEl))
      gl.uniform1f(u.uHasTitle, 1)
    } else gl.uniform1f(u.uHasTitle, 0)

    gl.activeTexture(gl.TEXTURE0)
    gl.bindTexture(gl.TEXTURE_2D, this.maskTex)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  destroy() {
    this.stop()
    cancelAnimationFrame(this.pending)
    window.removeEventListener('resize', this.resize)
    window.removeEventListener('scroll', this.requestDraw)
    window.removeEventListener('pointermove', this.onMove)
    this.canvas.removeEventListener('webglcontextlost', this.onContextLost)
    // O contexto do canvas não é destruído: o React pode montar a tela de
    // novo no mesmo canvas. Só o programa e a máscara são apagados.
    this.gl.deleteProgram(this.prog)
    this.gl.deleteTexture(this.maskTex)
  }
}
