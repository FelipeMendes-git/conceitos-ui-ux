import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

/*
 * A cena da página e a câmera que a rolagem empurra, feitas com Three.js.
 *
 * Um canvas só, do tamanho da janela, atrás do texto e do menu. Nele há um
 * chão quadriculado, colunas espalhadas (para o olho perceber o movimento) e
 * sete peças, uma por "quadro": a abertura e as seis seções. A peça de cada
 * quadro fica numa estação ao longo do caminho.
 *
 * A rolagem vira um número de 0 a 6, a posição no trajeto (progress). Com as
 * "paradas" ligadas, ele fica inteiro enquanto a seção é lida e só anda na
 * passagem para a próxima; sem elas, anda junto com a barra de rolagem.
 * Desse número saem a posição da câmera e o ponto para onde ela olha, de
 * acordo com o trajeto escolhido (em frente, em volta, do alto).
 *
 * Em telas largas, o texto fica à esquerda e a câmera centraliza o quadro na
 * sobra da direita (setViewOffset).
 *
 * Parada (stop), a câmera não viaja: a cada troca de seção, ela corta direto
 * para o quadro dela. É a versão para quem pede menos movimento.
 */

const STATIONS = 7
const GAP = 26 // distância entre duas estações
const BASE_FOV = 42

/* As peças: o formato, a cor e de que lado do caminho ficam. */
const PIECES = [
  { kind: 'knot', color: '#ff7a59', x: 0 },
  { kind: 'ico', color: '#ffc85c', x: 7 },
  { kind: 'ring', color: '#5ee6c4', x: -7 },
  { kind: 'stack', color: '#8b97ff', x: 6 },
  { kind: 'cone', color: '#ff6fae', x: -6 },
  { kind: 'sphere', color: '#f4eaff', x: 7 },
  { kind: 'octa', color: '#ffa65c', x: 0 },
]

/* O céu ao longo do trajeto: horizonte e alto, do pôr do sol à noite. */
const SKY = [
  { at: 0, horizon: '#ff9f73', top: '#3d2c6e' },
  { at: 3, horizon: '#c9587e', top: '#1f1b52' },
  { at: 6, horizon: '#3c3f92', top: '#080b24' },
]

function pieceGeometry(kind) {
  switch (kind) {
    case 'knot':
      return new THREE.TorusKnotGeometry(1.5, 0.48, 180, 24)
    case 'ico':
      return new THREE.IcosahedronGeometry(2.1, 0)
    case 'ring':
      return new THREE.TorusGeometry(1.9, 0.55, 32, 80)
    case 'stack':
      return new RoundedBoxGeometry(2.6, 2.6, 2.6, 4, 0.3)
    case 'cone':
      return new THREE.ConeGeometry(1.8, 3.6, 6)
    case 'sphere':
      return new THREE.SphereGeometry(2, 48, 32)
    default:
      return new THREE.OctahedronGeometry(2.2, 0)
  }
}

const smooth = (x) => x * x * (3 - 2 * x)
const clamp01 = (x) => Math.min(1, Math.max(0, x))

/* Um pseudoacaso com semente, para as colunas ficarem sempre no mesmo lugar. */
function random(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export class Stage {
  constructor(canvas, { getStations, rail, onFrame, onStats, onDegrade }) {
    this.canvas = canvas
    this.getStations = getStations
    this.rail = rail
    this.onFrame = onFrame
    this.onStats = onStats
    this.onDegrade = onDegrade
    this.running = false
    this.degraded = false
    this.settings = null
    this.progress = 0 // onde a câmera está agora (0 a 6)
    this.lastFrame = -1
    this.lastPercent = -1
    this.clock = new THREE.Clock()
    this.tmpColor = new THREE.Color()

    // Sem WebGL, o construtor falha e a página mostra um fundo pintado.
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    this.renderer.toneMapping = THREE.NeutralToneMapping

    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(BASE_FOV, 1, 0.1, 600)
    this.fog = new THREE.Fog('#ff9f73', 20, 90)

    this.hemi = new THREE.HemisphereLight('#ffd9c2', '#2a1f55', 1.4)
    this.sun = new THREE.DirectionalLight('#ffc39a', 2.4)
    this.sun.position.set(-30, 18, 20)
    this.scene.add(this.hemi, this.sun)

    this.buildSky()
    this.buildGround()
    this.buildPieces()
    this.buildColumns()

    this.look = new THREE.Vector3()
    this.tmp = new THREE.Vector3()
    this.tmp2 = new THREE.Vector3()

    this.onResize = () => {
      this.resize()
      this.requestRender()
    }
    this.onScroll = () => this.requestRender()
    window.addEventListener('resize', this.onResize)
    window.addEventListener('scroll', this.onScroll, { passive: true })

    this.resize()
  }

  /* ---------- Montagem ---------- */

  /* O céu: uma esfera grande pintada de dentro, do horizonte ao alto. */
  buildSky() {
    this.skyUniforms = {
      horizon: { value: new THREE.Color(SKY[0].horizon) },
      top: { value: new THREE.Color(SKY[0].top) },
    }
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(500, 32, 16),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: this.skyUniforms,
        vertexShader: `
          varying float vHeight;
          void main() {
            vHeight = normalize(position).y;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }`,
        fragmentShader: `
          uniform vec3 horizon;
          uniform vec3 top;
          varying float vHeight;
          void main() {
            float t = smoothstep(-0.05, 0.55, vHeight);
            gl_FragColor = vec4(mix(horizon, top, t), 1.0);
          }`,
      }),
    )
    sky.renderOrder = -1
    this.sky = sky
    this.scene.add(sky)
  }

  /* O chão: um plano escuro com uma grade, que mostra o quanto se andou.
     Ele acaba de propósito: sem névoa, a borda aparece. */
  buildGround() {
    const size = 260
    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(size, size),
      new THREE.MeshStandardMaterial({ color: '#251c4d', roughness: 1 }),
    )
    ground.rotation.x = -Math.PI / 2
    ground.position.set(0, 0, -GAP * 3)
    const grid = new THREE.GridHelper(size, size / 4, '#8f7dff', '#8f7dff')
    grid.material.transparent = true
    grid.material.opacity = 0.32
    grid.position.set(0, 0.01, -GAP * 3)
    this.scene.add(ground, grid)
    this.groundParts = [ground, grid]
  }

  /* As sete peças, cada uma sobre um anel no chão que marca a estação. */
  buildPieces() {
    this.pieces = PIECES.map((p, i) => {
      const mesh = new THREE.Mesh(
        pieceGeometry(p.kind),
        new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.35, metalness: 0.1, flatShading: p.kind === 'ico' || p.kind === 'octa' || p.kind === 'cone' }),
      )
      const at = new THREE.Vector3(p.x, 3.2, -i * GAP)
      mesh.position.copy(at)
      mesh.rotation.set(i * 0.6, i * 1.1, 0)
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(3.4, 3.6, 64),
        new THREE.MeshBasicMaterial({ color: p.color, transparent: true, opacity: 0.7, side: THREE.DoubleSide }),
      )
      ring.rotation.x = -Math.PI / 2
      ring.position.set(p.x, 0.03, at.z)
      this.scene.add(mesh, ring)
      return { mesh, at }
    })
    this.centers = new THREE.CatmullRomCurve3(this.pieces.map((p) => p.at.clone()))
  }

  /* As colunas: dezenas de pilares em volta do caminho. Elas não dizem
     nada; servem para o olho sentir a câmera andando. */
  buildColumns() {
    const rand = random(7)
    const count = 180
    const geometry = new THREE.BoxGeometry(1, 1, 1)
    geometry.translate(0, 0.5, 0)
    const mesh = new THREE.InstancedMesh(
      geometry,
      new THREE.MeshStandardMaterial({ color: '#4a3d8f', roughness: 0.8 }),
      count,
    )
    const m = new THREE.Matrix4()
    let placed = 0
    while (placed < count) {
      const z = 30 - rand() * (GAP * 6 + 90)
      const x = (rand() * 2 - 1) * 70
      const near = this.centers.getPoint(clamp01(-z / (GAP * 6)))
      if (Math.abs(x - near.x) < 9 && z < 18 && z > -GAP * 6 - 10) continue
      const h = 1 + rand() * rand() * 14
      const w = 0.5 + rand() * 1.1
      m.makeScale(w, h, w).setPosition(x, 0, z)
      mesh.setMatrixAt(placed++, m)
    }
    this.columns = mesh
    this.scene.add(mesh)
  }

  /* ---------- Ajustes do laboratório ---------- */

  isOff(id) {
    return this.settings?.off.includes(id)
  }

  set(settings) {
    this.settings = settings
    this.scene.fog = this.isOff('nevoa') ? null : this.fog
    // A lente: de 70° (grande angular) a 14° (teleobjetiva).
    const fov = 70 - (settings.lens / 100) * 56
    this.camera.fov = fov
    // A câmera se afasta na mesma medida em que a lente fecha: o objeto
    // continua do mesmo tamanho e só o fundo muda.
    this.dolly = Math.tan(THREE.MathUtils.degToRad(BASE_FOV / 2)) / Math.tan(THREE.MathUtils.degToRad(fov / 2))
    this.fog.near = 18 * this.dolly
    this.fog.far = 85 * this.dolly
    this.camera.updateProjectionMatrix()
    this.requestRender(true)
  }

  /* ---------- Tamanho ---------- */

  resize() {
    const w = window.innerWidth
    const h = window.innerHeight
    this.w = w
    this.h = h
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    // Em telas largas, o quadro se centraliza na sobra à direita do texto.
    const { free } = this.getStations()
    const shift = free ? Math.max(0, (free.left + free.right) / 2 - w / 2) : 0
    if (shift > 0) this.camera.setViewOffset(w, h, -shift, 0, w, h)
    else this.camera.clearViewOffset()
    this.camera.updateProjectionMatrix()
  }

  /* ---------- Da rolagem ao trajeto ---------- */

  /* Onde a rolagem está, de 0 a 6. "reading" é a seção que está sendo lida
     (a que tem o topo acima do meio da janela). */
  target() {
    const { tops } = this.getStations()
    const y = window.scrollY + this.h * 0.45
    let i = 0
    while (i < tops.length - 1 && y >= tops[i + 1]) i++
    const reading = i
    if (this.isOff('trilho')) return { goal: 0, reading }

    if (this.isOff('paradas')) {
      // Sem paradas: o trajeto inteiro, esticado ao longo da página.
      const max = document.documentElement.scrollHeight - this.h
      return { goal: max > 0 ? clamp01(window.scrollY / max) * (STATIONS - 1) : 0, reading }
    }

    // Com paradas: a câmera fica no quadro da seção e só anda no último
    // terço dela, para chegar à próxima junto com o título.
    if (i >= tops.length - 1) return { goal: STATIONS - 1, reading }
    const f = clamp01((y - tops[i]) / (tops[i + 1] - tops[i]))
    return { goal: i + smooth(clamp01((f - 0.62) / 0.38)), reading }
  }

  /* A câmera num ponto do trajeto: onde fica e para onde olha. */
  pose(p, outPos, outLook) {
    const path = this.settings.path
    const c = this.centers.getPoint(clamp01(p / (STATIONS - 1)))
    if (path === 'volta') {
      const a = 0.7 + p * 2.1
      outPos.set(Math.sin(a) * 13, 2.8 + Math.sin(p * 1.3) * 1.2, Math.cos(a) * 13)
    } else if (path === 'alto') {
      outPos.set(-2, 20, 9)
    } else {
      outPos.set(-c.x * 0.6, -0.8, 17)
    }
    outPos.multiplyScalar(this.dolly).add(c)
    outPos.y = Math.max(outPos.y, 1)
    outLook.copy(c)
    if (path !== 'alto') outLook.y -= 0.6
  }

  place(t) {
    const pos = this.camera.position
    this.pose(this.progress, pos, this.look)

    if (this.isOff('alvo')) {
      // Sem alvo: olha para onde está indo, não para a peça.
      this.pose(this.progress + 0.05, this.tmp, this.tmp2)
      this.tmp.sub(pos)
      if (this.tmp.lengthSq() < 1e-6) this.tmp.set(0, 0, -1)
      this.tmp.y = Math.min(this.tmp.y, 0)
      this.tmp.normalize()
      this.look.copy(pos).addScaledVector(this.tmp, 10)
      this.look.y = pos.y - (this.settings.path === 'alto' ? 3 : 0.4)
    }

    // Um leve balanço, como câmera na mão, só quando está viajando.
    if (this.running) {
      pos.x += Math.sin(t * 0.5) * 0.08 * this.dolly
      pos.y += Math.sin(t * 0.7) * 0.06 * this.dolly
    }
    this.camera.lookAt(this.look)

    // O céu vai escurecendo ao longo do trajeto.
    const k = this.progress / 3
    const a = SKY[Math.min(1, Math.floor(k))]
    const b = SKY[Math.min(2, Math.floor(k) + 1)]
    const f = clamp01(k - Math.floor(k))
    this.skyUniforms.horizon.value.set(a.horizon).lerp(this.tmpColor.set(b.horizon), f)
    this.skyUniforms.top.value.set(a.top).lerp(this.tmpColor.set(b.top), f)
    this.fog.color.copy(this.skyUniforms.horizon.value)
    this.sky.position.copy(pos)
  }

  /* O marcador e o quadro atual. */
  report(reading) {
    const share = this.progress / (STATIONS - 1)
    this.rail?.style.setProperty('--progress', share.toFixed(4))
    const percent = Math.round(share * 100)
    if (reading !== this.lastFrame || percent !== this.lastPercent) {
      this.lastFrame = reading
      this.lastPercent = percent
      this.onFrame?.({ frame: reading, percent })
    }
  }

  /* ---------- Movimento ---------- */

  animate(dt, t) {
    const { goal, reading } = this.target()
    if (this.isOff('amortecimento')) this.progress = goal
    else this.progress += (goal - this.progress) * (1 - Math.exp(-dt * 3.2))
    if (Math.abs(goal - this.progress) < 1e-4) this.progress = goal
    for (const [i, p] of this.pieces.entries()) {
      p.mesh.rotation.y += dt * (0.25 + i * 0.03)
      p.mesh.rotation.x += dt * 0.12
      p.mesh.position.y = p.at.y + Math.sin(t * 0.8 + i) * 0.25
    }
    this.report(reading)
  }

  render(t = this.clock.elapsedTime) {
    this.place(t)
    this.renderer.render(this.scene, this.camera)
  }

  /* Parada, a câmera corta para o quadro da seção lida. */
  still() {
    const { reading } = this.target()
    this.progress = this.isOff('trilho') ? 0 : reading
    this.report(reading)
    this.render(this.stillTime ?? 0)
  }

  requestRender(force = false) {
    if (this.running || this.pending || !this.settings) return
    this.pending = requestAnimationFrame(() => {
      this.pending = 0
      const before = this.progress
      const { reading } = this.target()
      const next = this.isOff('trilho') ? 0 : reading
      // Na rolagem, só redesenha quando a seção muda: é um corte.
      if (force || next !== before) this.still()
      else this.report(reading)
    })
  }

  start() {
    if (this.running) return
    this.running = true
    this.clock.start()
    this.clock.elapsedTime = this.stillTime ?? 0
    this.fps = { frames: 0, since: performance.now(), history: [] }
    const loop = () => {
      if (!this.running) return
      this.frame = requestAnimationFrame(loop)
      const dt = Math.min(this.clock.getDelta(), 0.05)
      const t = this.clock.elapsedTime
      this.animate(dt, t)
      this.render(t)
      this.count()
    }
    this.frame = requestAnimationFrame(loop)
  }

  stop() {
    this.running = false
    cancelAnimationFrame(this.frame)
    this.stillTime = this.clock.elapsedTime
    this.requestRender(true)
  }

  /* Quadros por segundo, uma vez por segundo. Se o aparelho não acompanha
     por alguns segundos, a página baixa a nitidez. */
  count() {
    const f = this.fps
    f.frames++
    const now = performance.now()
    if (now - f.since < 1000) return
    const fps = Math.round((f.frames * 1000) / (now - f.since))
    f.frames = 0
    f.since = now
    f.history.push(fps)
    this.onStats?.(fps)
    const last = f.history.slice(-3)
    if (!this.degraded && f.history.length > 3 && last.every((v) => v < 30)) {
      this.degraded = true
      this.renderer.setPixelRatio(1)
      this.resize()
      this.onDegrade?.()
    }
  }

  destroy() {
    this.running = false
    cancelAnimationFrame(this.frame)
    cancelAnimationFrame(this.pending)
    window.removeEventListener('resize', this.onResize)
    window.removeEventListener('scroll', this.onScroll)
    this.scene.traverse((o) => {
      if (o.isMesh) {
        o.geometry.dispose()
        o.material?.dispose()
      }
    })
    this.renderer.dispose()
  }
}
