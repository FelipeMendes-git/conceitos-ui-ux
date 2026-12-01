/*
 * O motor de partículas desta tela, escrito à mão sobre o canvas 2D do
 * navegador, sem biblioteca.
 *
 * Dois motores dividem o mesmo jeito de desenhar:
 *
 *   Field  o céu da página: preenche a janela inteira, atrás do texto e do
 *          menu. Cada partícula segue o movimento escolhido (poeira, neve,
 *          fagulhas ou redemoinho) e as peças ligadas (ligações, rastro,
 *          brilho, vida, profundidade e reação ao toque).
 *   Word   o nome da abertura: cada partícula tem um lugar numa letra e volta
 *          para ele como se estivesse presa a uma mola.
 *
 * Os dois recebem as mesmas escolhas do laboratório por set(). Parados
 * (stop), desenham um quadro só: é a versão para quem prefere menos movimento.
 */

const TAU = Math.PI * 2
const MAX_DPR = 1.5
const LINK_DIST = 110
const LINK_LIMIT = 260

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

/** A velocidade do laboratório (0 a 20) vira um multiplicador. 8 = 1. */
export const speedFactor = (speed) => Math.min(2.5, speed / 8)

/** '#rrggbb' com transparência. */
function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, ${a})`
}

/* Cada cor vira um desenho pronto, para não recalcular o círculo a cada
   quadro: um ponto liso e um ponto com halo. */
function makeSprite(color, glow) {
  const size = glow ? 64 : 16
  const c = document.createElement('canvas')
  c.width = c.height = size
  const g = c.getContext('2d')
  const r = size / 2
  if (glow) {
    const grad = g.createRadialGradient(r, r, 0, r, r, r)
    grad.addColorStop(0, rgba(color, 1))
    grad.addColorStop(0.12, rgba(color, 1))
    grad.addColorStop(0.3, rgba(color, 0.35))
    grad.addColorStop(1, rgba(color, 0))
    g.fillStyle = grad
    g.fillRect(0, 0, size, size)
  } else {
    g.beginPath()
    g.arc(r, r, r - 1, 0, TAU)
    g.fillStyle = color
    g.fill()
  }
  return c
}

function makeSprites(colors) {
  return {
    flat: colors.map((c) => makeSprite(c, false)),
    glow: colors.map((c) => makeSprite(c, true)),
  }
}

/* O que cada peça desligada muda no desenho. */
const on = (s, piece) => !s.off.includes(piece)

/* O tamanho de um ponto na tela, em pixels, e quanto ele aparece. */
function look(s, p, vidaAlpha) {
  const depth = on(s, 'profundidade')
  const z = depth ? p.r : 0.7
  const base = depth ? 1 + z * z * 2.8 : 2
  const size = on(s, 'brilho') ? base * 3.6 : base
  let alpha = depth ? 0.5 + z * 0.5 : 0.95
  if (on(s, 'vida')) alpha *= vidaAlpha
  return { size, alpha }
}

/* Nasce devagar, vive e se apaga devagar. */
const fade = (t) => (t < 0.15 ? t / 0.15 : t > 0.75 ? Math.max(0, (1 - t) / 0.25) : 1)

/* ====================================================================== */

export class Field {
  constructor(canvas, { overlay, onStats, onDegrade } = {}) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    // O confete passa por cima de tudo, num segundo canvas, na frente.
    this.overlay = overlay
    this.octx = overlay?.getContext('2d')
    this.onStats = onStats
    this.onDegrade = onDegrade
    this.ps = []
    this.confetti = []
    this.pointer = { x: 0, y: 0, active: false }
    this.running = false
    this.budget = 1
    this.time = 0
    this.frame = this.frame.bind(this)

    this.onResize = () => this.resize()
    this.onMove = (e) => {
      this.pointer.x = e.clientX
      this.pointer.y = e.clientY
      this.pointer.active = true
    }
    this.onLeave = (e) => {
      if (e.type === 'pointerout' && e.relatedTarget) return
      this.pointer.active = false
    }
    this.onUp = (e) => {
      if (e.pointerType !== 'mouse') this.pointer.active = false
    }
    this.onVisible = () => {
      // Ao voltar para a aba, a medida de quadros recomeça do zero.
      this.statStart = performance.now()
      this.frames = 0
      this.last = performance.now()
      this.warmup = 2
    }
    window.addEventListener('resize', this.onResize)
    window.addEventListener('pointermove', this.onMove, { passive: true })
    window.addEventListener('pointerdown', this.onMove, { passive: true })
    window.addEventListener('pointerup', this.onUp, { passive: true })
    document.addEventListener('pointerout', this.onLeave)
    document.addEventListener('visibilitychange', this.onVisible)
  }

  destroy() {
    this.stop(false)
    window.removeEventListener('resize', this.onResize)
    window.removeEventListener('pointermove', this.onMove)
    window.removeEventListener('pointerdown', this.onMove)
    window.removeEventListener('pointerup', this.onUp)
    document.removeEventListener('pointerout', this.onLeave)
    document.removeEventListener('visibilitychange', this.onVisible)
  }

  /** Quantas partículas a escolha pede, conforme o tamanho da janela. */
  target() {
    const area = clamp((this.w * this.h) / (1440 * 900), 0.35, 1.6)
    const a = this.s.amount
    return Math.round((12 + a * a * 7.5) * area * this.budget)
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
    this.w = window.innerWidth
    this.h = window.innerHeight
    this.canvas.width = Math.round(this.w * dpr)
    this.canvas.height = Math.round(this.h * dpr)
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    if (this.overlay) {
      this.overlay.width = this.canvas.width
      this.overlay.height = this.canvas.height
    }
    if (this.s) {
      this.sync()
      if (!this.running) this.draw()
    }
  }

  set(s) {
    const prev = this.s
    this.s = s
    if (!prev || prev.palette.id !== s.palette.id) this.sprites = makeSprites(s.palette.colors)
    if (this.w === undefined) this.resize()
    if (prev && prev.amount !== s.amount) this.budget = 1
    this.sync()
    if (prev && prev.mode !== s.mode) {
      // Troca de movimento: as partículas ficam onde estão e mudam de rumo.
      for (const p of this.ps) p.age = Math.random() * p.life * 0.6
    }
    if (!this.running) this.draw()
  }

  sync() {
    const n = this.target()
    while (this.ps.length < n) this.ps.push(this.spawn({}, true))
    if (this.ps.length > n) this.ps.length = n
  }

  spawn(p, anywhere) {
    const { mode } = this.s
    p.r = p.r ?? Math.random()
    p.c = p.c ?? Math.floor(Math.random() * 3)
    p.seed = p.seed ?? Math.random() * 1000
    p.vx = p.vx ?? 0
    p.vy = p.vy ?? 0
    // Uma em cada oito é um meteoro, na chuva de meteoros.
    p.meteor = p.seed % 8 < 1
    p.life = 5 + Math.random() * 6
    p.age = anywhere ? Math.random() * p.life : 0
    p.x = Math.random() * this.w
    p.y = Math.random() * this.h
    if (!anywhere && mode === 'hiperespaco') {
      // Na dobra, tudo nasce perto do centro e corre para fora.
      const a = Math.random() * TAU
      const d = 10 + Math.random() * Math.min(this.w, this.h) * 0.25
      p.x = this.w / 2 + Math.cos(a) * d
      p.y = this.h / 2 + Math.sin(a) * d
      p.vx = p.vy = 0
    }
    return p
  }

  /** Uma comemoração: confete saindo de um ponto da janela. */
  burst(x, y) {
    const colors = this.s.palette.confetti
    for (let i = 0; i < 140; i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2
      const v = 280 + Math.random() * 520
      this.confetti.push({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        rot: Math.random() * TAU,
        spin: (Math.random() - 0.5) * 14,
        w: 5 + Math.random() * 6,
        h: 3 + Math.random() * 4,
        color: colors[i % colors.length],
        age: 0,
        life: 2.4 + Math.random() * 1.2,
      })
    }
  }

  update(dt) {
    const s = this.s
    const sp = speedFactor(s.speed)
    const depth = on(s, 'profundidade')
    const vida = on(s, 'vida')
    const react = on(s, 'reacao') && this.pointer.active
    const { w, h, pointer } = this
    const cx = w / 2
    const cy = h / 2
    const t = (this.time += dt)
    const steer = Math.min(1, dt * 2.5)

    for (const p of this.ps) {
      const z = depth ? 0.35 + p.r * 0.65 : 0.7
      let dvx = 0
      let dvy = 0
      switch (s.mode) {
        case 'meteoros':
          if (p.meteor) {
            dvx = -380 * z
            dvy = 230 * z
          } else {
            dvx = Math.cos(p.seed + t * 0.2) * 4 * z
            dvy = Math.sin(p.seed * 1.7 + t * 0.17) * 4 * z
          }
          break
        case 'hiperespaco': {
          const dx = p.x - cx
          const dy = p.y - cy
          const d = Math.hypot(dx, dy) || 1
          const v = (40 + d * 1.4) * z
          dvx = (dx / d) * v
          dvy = (dy / d) * v
          break
        }
        case 'galaxia': {
          const dx = p.x - cx
          const dy = p.y - cy
          const d = Math.hypot(dx, dy) || 1
          const spin = 60 * z * (0.35 + Math.min(1, 240 / d))
          dvx = (-dy / d) * spin - (dx / d) * 7
          dvy = (dx / d) * spin - (dy / d) * 7
          if (d < 24) this.spawn(p, true)
          break
        }
        default: // estrelas: quase paradas, só cintilam
          dvx = Math.cos(p.seed + t * 0.2) * 6 * z
          dvy = Math.sin(p.seed * 1.7 + t * 0.17) * 6 * z
      }
      p.vx += (dvx * sp - p.vx) * steer
      p.vy += (dvy * sp - p.vy) * steer

      if (react) {
        const dx = p.x - pointer.x
        const dy = p.y - pointer.y
        const d2 = dx * dx + dy * dy
        if (d2 < 130 * 130) {
          const d = Math.sqrt(d2) || 1
          const f = (1 - d / 130) * 1600 * dt
          p.vx += (dx / d) * f
          p.vy += (dy / d) * f
        }
      }

      p.x += p.vx * dt
      p.y += p.vy * dt
      p.age += dt * Math.max(sp, 0.15)

      if (vida && p.age > p.life) this.spawn(p, s.mode !== 'hiperespaco')
      else if (!vida && p.age > p.life) p.age = p.life * 0.5

      const out = p.x < -20 || p.x > w + 20 || p.y < -20 || p.y > h + 20
      if (out && s.mode === 'hiperespaco') this.spawn(p, false)
      else {
        if (p.x < -20) p.x = w + 20
        else if (p.x > w + 20) p.x = -20
        if (p.y < -20) p.y = h + 20
        else if (p.y > h + 20) p.y = -20
      }
    }

    for (const c of this.confetti) {
      c.vx *= 1 - Math.min(1, dt * 1.6)
      c.vy = c.vy * (1 - Math.min(1, dt * 1.2)) + 520 * dt
      c.x += c.vx * dt
      c.y += c.vy * dt
      c.rot += c.spin * dt
      c.age += dt
    }
    this.confetti = this.confetti.filter((c) => c.age < c.life && c.y < h + 40)
  }

  draw() {
    const { ctx, s, w, h } = this
    if (!s) return
    ctx.globalCompositeOperation = 'source-over'
    ctx.globalAlpha = 1
    if (on(s, 'rastro') && this.running) {
      // Apaga só um pouco do quadro anterior: o resto vira a cauda. O canvas
      // continua transparente, e as nebulosas do fundo seguem à vista.
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = 'rgba(0, 0, 0, 0.2)'
      ctx.fillRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'source-over'
    } else {
      ctx.clearRect(0, 0, w, h)
    }

    if (on(s, 'ligacoes')) this.drawLinks()

    const glow = on(s, 'brilho')
    ctx.globalCompositeOperation = glow && s.palette.dark ? 'lighter' : 'source-over'
    const sprites = glow ? this.sprites.glow : this.sprites.flat
    const vida = on(s, 'vida')
    const t = this.time
    const streaks = new Path2D()
    for (const p of this.ps) {
      // A cintilação: cada estrela pulsa no seu próprio ritmo.
      const twinkle = vida ? fade(p.age / p.life) * (0.6 + 0.4 * Math.sin(t * (1.2 + p.r * 2.5) + p.seed)) : 1
      const { size, alpha } = look(s, p, twinkle)
      if (alpha <= 0.01) continue
      ctx.globalAlpha = alpha
      ctx.drawImage(sprites[p.c], p.x - size / 2, p.y - size / 2, size, size)
      // Quem corre deixa um risco: meteoros e a dobra espacial.
      const speed2 = p.vx * p.vx + p.vy * p.vy
      if (this.running && speed2 > 140 * 140) {
        streaks.moveTo(p.x, p.y)
        streaks.lineTo(p.x - p.vx * 0.07, p.y - p.vy * 0.07)
      }
    }
    ctx.globalAlpha = 0.55
    ctx.strokeStyle = s.palette.colors[0]
    ctx.lineWidth = 1.2
    ctx.stroke(streaks)

    ctx.globalCompositeOperation = 'source-over'
    ctx.globalAlpha = 1
    this.drawConfetti()
  }

  drawConfetti() {
    const o = this.octx
    if (!o || (!this.confetti.length && !this.dirty)) return
    o.setTransform(1, 0, 0, 1, 0, 0)
    o.clearRect(0, 0, this.overlay.width, this.overlay.height)
    this.dirty = this.confetti.length > 0
    const dpr = this.canvas.width / this.w
    for (const c of this.confetti) {
      const cos = Math.cos(c.rot)
      const sin = Math.sin(c.rot)
      o.globalAlpha = Math.min(1, (c.life - c.age) * 2)
      o.setTransform(dpr * cos, dpr * sin, -dpr * sin, dpr * cos, c.x * dpr, c.y * dpr)
      o.fillStyle = c.color
      o.fillRect(-c.w / 2, -c.h / 2, c.w, c.h * Math.abs(Math.cos(c.rot * 1.7)) + 1)
    }
    o.setTransform(1, 0, 0, 1, 0, 0)
    o.globalAlpha = 1
  }

  /* As linhas entre vizinhas: uma grade de casas evita comparar todas com
     todas. Só as primeiras partículas se ligam, para o custo não explodir. */
  drawLinks() {
    const { ctx, s } = this
    const n = Math.min(this.ps.length, LINK_LIMIT)
    const cells = new Map()
    for (let i = 0; i < n; i++) {
      const p = this.ps[i]
      const k = `${Math.floor(p.x / LINK_DIST)},${Math.floor(p.y / LINK_DIST)}`
      if (!cells.has(k)) cells.set(k, [])
      cells.get(k).push(i)
    }
    const levels = [new Path2D(), new Path2D(), new Path2D()]
    const vida = on(s, 'vida')
    for (let i = 0; i < n; i++) {
      const a = this.ps[i]
      const gx = Math.floor(a.x / LINK_DIST)
      const gy = Math.floor(a.y / LINK_DIST)
      for (let ox = -1; ox <= 1; ox++) {
        for (let oy = -1; oy <= 1; oy++) {
          const list = cells.get(`${gx + ox},${gy + oy}`)
          if (!list) continue
          for (const j of list) {
            if (j <= i) continue
            const b = this.ps[j]
            const d = Math.hypot(a.x - b.x, a.y - b.y)
            if (d >= LINK_DIST) continue
            let k = 1 - d / LINK_DIST
            if (vida) k *= Math.min(fade(a.age / a.life), fade(b.age / b.life))
            if (k < 0.08) continue
            const level = k > 0.6 ? 2 : k > 0.3 ? 1 : 0
            levels[level].moveTo(a.x, a.y)
            levels[level].lineTo(b.x, b.y)
          }
        }
      }
    }
    ctx.lineWidth = 1
    ctx.strokeStyle = s.palette.line
    levels.forEach((path, i) => {
      ctx.globalAlpha = [0.12, 0.24, 0.42][i] * (s.palette.linkAlpha ?? 1)
      ctx.stroke(path)
    })
    ctx.globalAlpha = 1
  }

  start() {
    if (this.running) return
    this.running = true
    this.last = performance.now()
    this.statStart = this.last
    this.frames = 0
    this.low = 0
    this.warmup = 2
    this.raf = requestAnimationFrame(this.frame)
  }

  stop(redraw = true) {
    this.running = false
    cancelAnimationFrame(this.raf)
    this.confetti = []
    this.dirty = true
    if (redraw) this.draw()
  }

  frame(now) {
    if (!this.running) return
    const dt = Math.min(0.05, (now - this.last) / 1000)
    this.last = now
    this.update(dt)
    this.draw()
    this.measure(now)
    this.raf = requestAnimationFrame(this.frame)
  }

  /* A cada segundo, conta os quadros. Se o aparelho não dá conta por dois
     segundos seguidos, a página corta as partículas pela metade. */
  measure(now) {
    this.frames++
    const elapsed = now - this.statStart
    if (elapsed < 1000) return
    const fps = Math.round((this.frames * 1000) / elapsed)
    this.frames = 0
    this.statStart = now
    this.onStats?.({ count: this.ps.length + this.confetti.length, fps })
    if (this.warmup > 0) {
      this.warmup--
      return
    }
    this.low = fps < 40 ? this.low + 1 : 0
    if (this.low >= 2 && this.budget > 0.25 && !document.hidden) {
      this.budget /= 2
      this.low = 0
      this.warmup = 1
      this.sync()
      this.onDegrade?.(this.ps.length)
    }
  }
}

/* ====================================================================== */

export class Word {
  constructor(canvas, text) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.text = text
    this.ps = []
    this.pointer = { x: 0, y: 0, active: false }
    this.running = false
    this.visible = true
    this.time = 0
    this.frame = this.frame.bind(this)

    const local = (e) => {
      const r = canvas.getBoundingClientRect()
      this.pointer.x = e.clientX - r.left
      this.pointer.y = e.clientY - r.top
      this.pointer.active = true
    }
    this.onMove = local
    this.onLeave = () => (this.pointer.active = false)
    canvas.addEventListener('pointermove', this.onMove, { passive: true })
    canvas.addEventListener('pointerdown', this.onMove, { passive: true })
    canvas.addEventListener('pointerleave', this.onLeave)
    canvas.addEventListener('pointerup', (e) => e.pointerType !== 'mouse' && this.onLeave())

    // Fora da tela, o nome para de se mexer: não gasta à toa.
    this.io = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting
      if (this.visible && this.running) this.loop()
    })
    this.io.observe(canvas)
    this.ro = new ResizeObserver(() => this.layout())
    this.ro.observe(canvas)
  }

  destroy() {
    this.running = false
    cancelAnimationFrame(this.raf)
    this.io.disconnect()
    this.ro.disconnect()
    this.canvas.removeEventListener('pointermove', this.onMove)
    this.canvas.removeEventListener('pointerdown', this.onMove)
    this.canvas.removeEventListener('pointerleave', this.onLeave)
  }

  set(s) {
    const prev = this.s
    this.s = s
    if (!prev || prev.palette.id !== s.palette.id) this.sprites = makeSprites(s.palette.colors)
    if (!prev) this.layout()
    else if (!this.running) this.draw()
  }

  /* Escreve o nome escondido, lê onde há tinta e dá a cada partícula um
     lugar. Poucas partículas = letras de pontos largos; muitas = letras
     finas. */
  layout() {
    if (!this.s) return
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
    const w = this.canvas.clientWidth
    const h = this.canvas.clientHeight
    if (!w || !h) return
    this.w = w
    this.h = h
    this.canvas.width = Math.round(w * dpr)
    this.canvas.height = Math.round(h * dpr)
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const off = document.createElement('canvas')
    off.width = Math.ceil(w)
    off.height = Math.ceil(h)
    const g = off.getContext('2d', { willReadFrequently: true })
    const font = (size) => `800 ${size}px "Bricolage Grotesque", "IBM Plex Sans", sans-serif`
    g.font = font(100)
    const measured = g.measureText(this.text).width
    const size = Math.min((100 * w * 0.96) / measured, h * 0.92)
    g.font = font(size)
    g.textBaseline = 'middle'
    g.fillStyle = '#000'
    g.fillText(this.text, (w - g.measureText(this.text).width) / 2, h / 2)
    const data = g.getImageData(0, 0, off.width, off.height).data

    // Pontos bem juntos: o nome tem de ser lido de primeira.
    const step = Math.max(2, Math.round(size / 42))
    const targets = []
    for (let y = 0; y < off.height; y += step) {
      for (let x = 0; x < off.width; x += step) {
        if (data[(y * off.width + x) * 4 + 3] > 140) targets.push([x, y])
      }
    }
    for (let i = targets.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[targets[i], targets[j]] = [targets[j], targets[i]]
    }
    if (targets.length > 6000) targets.length = 6000
    this.step = step

    const fresh = this.ps.length === 0
    targets.forEach(([tx, ty], i) => {
      // Quase todas brancas; algumas com a cor da paleta.
      const c = Math.random() < 0.72 ? 0 : 1 + Math.floor(Math.random() * 2)
      const p = this.ps[i] ?? { r: Math.random(), c, seed: Math.random() * 1000, vx: 0, vy: 0 }
      if (!this.ps[i]) {
        p.x = Math.random() * w
        p.y = fresh ? h + Math.random() * h : Math.random() * h
        this.ps[i] = p
      }
      p.tx = tx
      p.ty = ty
    })
    this.ps.length = targets.length
    if (this.snap) this.settle()
    if (!this.running) this.draw()
  }

  /** Todas as partículas no seu lugar: o nome já formado, sem animação. */
  settle() {
    for (const p of this.ps) {
      p.x = p.tx
      p.y = p.ty
      p.vx = p.vy = 0
    }
  }

  update(dt) {
    const s = this.s
    const sp = speedFactor(s.speed)
    const stiff = sp > 0 ? 18 + sp * 30 : 0
    const damp = Math.pow(0.86, dt * 60)
    const react = on(s, 'reacao') && this.pointer.active
    const { pointer } = this
    const t = (this.time += dt)
    const wobble = on(s, 'vida') ? 1.4 * Math.min(sp, 1.5) : 0

    for (const p of this.ps) {
      const tx = p.tx + Math.sin(t * 1.3 + p.seed) * wobble
      const ty = p.ty + Math.cos(t * 1.1 + p.seed) * wobble
      p.vx += (tx - p.x) * stiff * dt
      p.vy += (ty - p.y) * stiff * dt
      if (react) {
        const dx = p.x - pointer.x
        const dy = p.y - pointer.y
        const d2 = dx * dx + dy * dy
        if (d2 < 80 * 80) {
          const d = Math.sqrt(d2) || 1
          const f = (1 - d / 80) * 2600 * dt
          p.vx += (dx / d) * f
          p.vy += (dy / d) * f
        }
      }
      p.vx *= damp
      p.vy *= damp
      p.x += p.vx * dt
      p.y += p.vy * dt
    }
  }

  draw() {
    const { ctx, s } = this
    if (!s || !this.w) return
    ctx.globalCompositeOperation = 'source-over'
    ctx.globalAlpha = 1
    ctx.clearRect(0, 0, this.w, this.h)
    const sprites = this.sprites.flat
    const t = this.time
    const vida = on(s, 'vida')
    const depth = on(s, 'profundidade')
    for (const p of this.ps) {
      // Pontos firmes, do tamanho do espaço entre eles: as letras ficam
      // cheias. O halo, quando ligado, vem do canvas inteiro (name.module.css).
      const z = depth ? 0.8 + p.r * 0.35 : 1
      const size = this.step * 1.3 * z
      ctx.globalAlpha = vida ? 0.82 + 0.18 * Math.sin(t * 2.2 + p.seed) : 1
      ctx.drawImage(sprites[p.c], p.x - size / 2, p.y - size / 2, size, size)
    }
    ctx.globalCompositeOperation = 'source-over'
    ctx.globalAlpha = 1
  }

  start() {
    this.running = true
    this.loop()
  }

  stop() {
    this.running = false
    cancelAnimationFrame(this.raf)
    this.draw()
  }

  loop() {
    cancelAnimationFrame(this.raf)
    this.last = performance.now()
    this.raf = requestAnimationFrame(this.frame)
  }

  frame(now) {
    if (!this.running || !this.visible) return
    const dt = Math.min(0.05, (now - this.last) / 1000)
    this.last = now
    this.update(dt)
    this.draw()
    this.raf = requestAnimationFrame(this.frame)
  }
}
