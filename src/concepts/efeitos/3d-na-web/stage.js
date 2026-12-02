import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js'
import { FontLoader } from 'three/addons/loaders/FontLoader.js'
import fontData from './parts/unbounded-3d.json'

/*
 * O palco 3D da página, feito com Three.js.
 *
 * Um canvas só, do tamanho da janela, atrás do texto e do menu. Nele há duas
 * coisas:
 *
 *   o título  "3D na web" em letras de volume, com uma parede invisível atrás
 *             que só recebe a sombra. Ele acompanha um elemento da página
 *             (a "âncora", na abertura): rola junto com ela e tem a largura
 *             dela, como se fosse um bloco de texto comum.
 *   as formas sete sólidos flutuando a distâncias diferentes, presos à
 *             janela. Os de longe ficam pequenos pela perspectiva.
 *
 * Tudo o que o laboratório muda chega por set(settings): o material, a luz,
 * a profundidade das letras e as peças desligadas.
 *
 * Parada (stop), a cena não anima: é desenhada de novo só quando a página
 * rola ou muda de tamanho, para o título continuar no lugar.
 */

const FOV = 30
const DIST = 24 // distância da câmera até o plano do título
const BASE_DEPTH = 0.5 // profundidade das letras antes da escala do laboratório
const BEVEL = 0.045

/* As formas: posição na janela (-1 a 1), distância (z, negativo é longe),
   tamanho, cor (índice da paleta da luz) e ritmo de giro. */
// Todas ficam atrás do plano do título, para nunca cobrir as letras.
const SHAPES = [
  { kind: 'torus', nx: 0.86, ny: 0.66, z: -3, size: 1, color: 0, spin: 0.35 },
  { kind: 'ico', nx: -0.2, ny: -0.78, z: -6, size: 1.2, color: 1, spin: 0.25 },
  { kind: 'box', nx: 0.92, ny: -0.35, z: -4, size: 1.1, color: 2, spin: 0.3 },
  { kind: 'sphere', nx: 0.45, ny: 0.88, z: -30, size: 2.6, color: 3, spin: 0.1 },
  { kind: 'knot', nx: -0.62, ny: 0.7, z: -16, size: 1.8, color: 4, spin: 0.2 },
  { kind: 'cone', nx: 0.55, ny: -0.86, z: -12, size: 1.5, color: 0, spin: 0.28 },
  { kind: 'cylinder', nx: -0.92, ny: -0.2, z: -36, size: 3, color: 1, spin: 0.15 },
]

function shapeGeometry(kind) {
  switch (kind) {
    case 'torus':
      return new THREE.TorusGeometry(0.62, 0.26, 32, 72)
    case 'ico':
      return new THREE.IcosahedronGeometry(0.85, 0)
    case 'box':
      return new RoundedBoxGeometry(1.1, 1.1, 1.1, 4, 0.14)
    case 'sphere':
      return new THREE.SphereGeometry(0.8, 48, 32)
    case 'knot':
      return new THREE.TorusKnotGeometry(0.5, 0.17, 160, 20)
    case 'cone':
      return new THREE.ConeGeometry(0.7, 1.3, 48)
    default:
      return new THREE.CylinderGeometry(0.6, 0.6, 0.55, 48)
  }
}

function triangles(geometry) {
  return Math.round((geometry.index ? geometry.index.count : geometry.attributes.position.count) / 3)
}

/* O material escolhido no laboratório. "lit" e "surface" são as peças Luz e
   Superfície: sem luz, a cor é chapada; sem superfície, sobra a malha. */
function makeMaterial(kind, color, { lit, surface }) {
  const glass = kind === 'vidro'
  const base = {
    color,
    wireframe: !surface,
    transparent: glass,
    // O vidro grava a profundidade: só a face mais perto aparece, e a letra
    // continua legível em vez de virar um emaranhado de faces transparentes.
    opacity: glass ? 0.58 : 1,
  }
  if (!lit) return new THREE.MeshBasicMaterial(base)
  switch (kind) {
    case 'brilhante':
      return new THREE.MeshPhysicalMaterial({ ...base, roughness: 0.28, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06 })
    case 'metal':
      return new THREE.MeshStandardMaterial({ ...base, roughness: 0.2, metalness: 1 })
    case 'vidro':
      return new THREE.MeshPhysicalMaterial({ ...base, roughness: 0.04, metalness: 0, clearcoat: 1, specularIntensity: 1 })
    default:
      return new THREE.MeshStandardMaterial({ ...base, roughness: 0.92, metalness: 0 })
  }
}

export class Stage {
  constructor(canvas, { anchor, onStats, onDegrade }) {
    this.canvas = canvas
    this.anchor = anchor
    this.onStats = onStats
    this.onDegrade = onDegrade
    this.running = false
    this.degraded = false
    this.settings = null
    this.pointer = { x: 0, y: 0 }
    this.tilt = { x: 0, y: 0 }
    this.spin = { x: 0, y: 0 }
    this.drag = null
    this.frame = 0
    this.clock = new THREE.Clock()

    // Sem WebGL, o construtor falha e a página mostra o título em texto.
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    this.renderer.setClearColor(0x000000, 0)
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.toneMapping = THREE.NeutralToneMapping

    this.scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(this.renderer)
    this.envMap = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    pmrem.dispose()

    // Duas câmeras: com perspectiva e sem (a peça Perspectiva troca uma pela outra).
    this.persp = new THREE.PerspectiveCamera(FOV, 1, 0.1, 200)
    this.ortho = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200)
    this.persp.position.set(0, 0, DIST)
    this.ortho.position.set(0, 0, DIST)

    // A luz: céu e chão, a principal (com sombra) e a de contorno, por trás.
    this.hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1)
    this.key = new THREE.DirectionalLight(0xffffff, 3)
    this.key.castShadow = true
    this.key.shadow.mapSize.set(2048, 2048)
    this.key.shadow.bias = -0.0004
    this.key.shadow.normalBias = 0.02
    this.key.shadow.radius = 4
    this.rim = new THREE.DirectionalLight(0xffffff, 1)
    this.scene.add(this.hemi, this.key, this.key.target, this.rim)

    this.buildTitle()
    this.buildShapes()

    this.onResize = () => {
      this.resize()
      this.requestRender()
    }
    this.onScroll = () => this.requestRender()
    this.onPointerMove = (e) => {
      this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      this.pointer.y = (e.clientY / window.innerHeight) * 2 - 1
      if (this.drag) {
        this.spin.y = this.drag.spinY + (e.clientX - this.drag.x) * 0.012
        this.spin.x = THREE.MathUtils.clamp(this.drag.spinX + (e.clientY - this.drag.y) * 0.006, -0.7, 0.7)
      }
    }
    this.onPointerDown = (e) => {
      if (!this.running || this.isOff('toque')) return
      this.drag = { x: e.clientX, y: e.clientY, spinY: this.spin.y, spinX: this.spin.x }
    }
    this.onPointerUp = () => {
      this.drag = null
    }
    window.addEventListener('resize', this.onResize)
    window.addEventListener('scroll', this.onScroll, { passive: true })
    window.addEventListener('pointermove', this.onPointerMove, { passive: true })
    window.addEventListener('pointerup', this.onPointerUp)
    window.addEventListener('pointercancel', this.onPointerUp)
    anchor.addEventListener('pointerdown', this.onPointerDown)

    this.resize()
  }

  /* ---------- Montagem ---------- */

  buildTitle() {
    const font = new FontLoader().parse(fontData)
    const make = (text, size) => {
      const g = new TextGeometry(text, {
        font,
        size,
        depth: BASE_DEPTH,
        curveSegments: 8,
        bevelEnabled: true,
        bevelThickness: BEVEL,
        bevelSize: BEVEL * 0.6,
        bevelSegments: 3,
      })
      // A face da frente fica no plano z = 0; o volume cresce para trás.
      g.translate(0, 0, -(BASE_DEPTH + BEVEL))
      g.computeBoundingBox()
      return g
    }

    const big = make('3D', 2)
    const small = make('na web', 0.86)
    const bb = big.boundingBox
    const sb = small.boundingBox
    // Alinhadas à esquerda, "na web" logo abaixo do "3D".
    small.translate(bb.min.x - sb.min.x, bb.min.y - sb.max.y - 0.32, 0)
    small.computeBoundingBox()

    const box = new THREE.Box3().union(big.boundingBox).union(small.boundingBox)
    const cx = (box.min.x + box.max.x) / 2
    const cy = (box.min.y + box.max.y) / 2
    big.translate(-cx, -cy, 0)
    small.translate(-cx, -cy, 0)
    this.titleW = box.max.x - box.min.x
    this.titleH = box.max.y - box.min.y

    this.title = new THREE.Group()
    this.letters = new THREE.Group()
    this.letterMeshes = [big, small].map((g) => {
      const m = new THREE.Mesh(g)
      m.castShadow = true
      this.letters.add(m)
      return m
    })

    // Os oito cantos do bloco de letras: placeWall() mede com eles até onde o
    // título vai para trás quando gira.
    const halfW = this.titleW / 2
    const halfH = this.titleH / 2
    this.titleCorners = [-halfW, halfW].flatMap((x) =>
      [-halfH, halfH].flatMap((y) => [0, -(BASE_DEPTH + BEVEL * 2)].map((z) => new THREE.Vector3(x, y, z))),
    )
    this.corner = new THREE.Vector3()

    // A parede invisível: só a sombra aparece nela. Ela não grava a
    // profundidade, para nunca recortar um vidro desenhado depois dela.
    this.wallMaterial = new THREE.ShadowMaterial({ opacity: 0.3, depthWrite: false })
    this.wall = new THREE.Mesh(new THREE.PlaneGeometry(this.titleW * 4, this.titleH * 5), this.wallMaterial)
    this.wall.receiveShadow = true
    this.title.add(this.letters, this.wall)
    this.scene.add(this.title)

    // A âncora na página ganha a proporção do título, com folga para a sombra.
    this.anchor.style.aspectRatio = `${(this.titleW * 1.04).toFixed(3)} / ${(this.titleH * 1.12).toFixed(3)}`
  }

  buildShapes() {
    this.shapes = SHAPES.map((s, i) => {
      const mesh = new THREE.Mesh(shapeGeometry(s.kind))
      mesh.scale.setScalar(s.size)
      mesh.rotation.set(i * 0.7, i * 1.3, 0)
      this.scene.add(mesh)
      return { ...s, mesh, phase: i * 1.7 }
    })
    this.triangleCount = [...this.letterMeshes, ...this.shapes.map((s) => s.mesh)].reduce(
      (n, m) => n + triangles(m.geometry),
      0,
    )
  }

  /* ---------- Ajustes do laboratório ---------- */

  isOff(id) {
    return this.settings?.off.includes(id)
  }

  set(settings) {
    const prev = this.settings
    this.settings = settings
    const { light, material, depth } = settings
    const lit = !this.isOff('luz')
    const surface = !this.isOff('superficie')

    const needMaterials =
      !prev ||
      prev.material !== material ||
      prev.light !== light ||
      prev.off.includes('luz') !== !lit ||
      prev.off.includes('superficie') !== !surface
    if (needMaterials) {
      const opts = { lit, surface }
      for (const m of this.letterMeshes) {
        m.material?.dispose()
        m.material = makeMaterial(material, light.title, opts)
      }
      for (const s of this.shapes) {
        s.mesh.material?.dispose()
        s.mesh.material = makeMaterial(material, light.shapes[s.color % light.shapes.length], opts)
      }
    }

    // Luz
    this.hemi.color.set(light.sky)
    this.hemi.groundColor.set(light.floor)
    this.hemi.intensity = lit ? light.ambient : 0
    this.key.color.set(light.key.color)
    this.key.intensity = lit ? light.key.intensity : 0
    this.rim.color.set(light.rim.color)
    this.rim.intensity = lit ? light.rim.intensity : 0
    this.keyFrom = new THREE.Vector3(...light.key.from).normalize()

    // Sombra
    const shadow = lit && !this.isOff('sombra')
    this.key.castShadow = shadow
    this.wall.visible = shadow
    this.wallMaterial.color.set(light.shadow)
    this.wallMaterial.opacity = light.shadowOpacity

    // Reflexo
    this.scene.environment = this.isOff('reflexo') ? null : this.envMap
    this.scene.environmentIntensity = 0.9

    // Profundidade: de quase nada a quase três vezes a base.
    this.depthScale = 0.06 + (depth / 20) * 2.6
    this.letters.scale.z = this.depthScale

    // Perspectiva
    this.camera = this.isOff('perspectiva') ? this.ortho : this.persp

    // Sem reação, o título volta de frente.
    if (this.isOff('toque')) this.drag = null

    this.requestRender()
  }

  /* ---------- Tamanho e posição ---------- */

  resize() {
    const w = window.innerWidth
    const h = window.innerHeight
    this.w = w
    this.h = h
    this.renderer.setSize(w, h, false)
    this.persp.aspect = w / h
    this.persp.updateProjectionMatrix()
    // A câmera sem perspectiva vê, em qualquer distância, o que a outra vê no plano do título.
    const half = DIST * Math.tan(THREE.MathUtils.degToRad(FOV / 2))
    this.halfH = half
    this.ortho.top = half
    this.ortho.bottom = -half
    this.ortho.left = -half * (w / h)
    this.ortho.right = half * (w / h)
    this.ortho.updateProjectionMatrix()
  }

  /* Encosta a parede no ponto mais fundo das letras. Inclinado, um lado do
     título recua bem mais do que a espessura dele: com a parede parada, as
     letras finas a atravessavam, o vidro sumia e a sombra se perdia. */
  placeWall() {
    this.letters.updateMatrix()
    let back = 0
    for (const c of this.titleCorners) {
      back = Math.min(back, this.corner.copy(c).applyMatrix4(this.letters.matrix).z)
    }
    this.wall.position.z = back - 0.06
  }

  /* Põe o título em cima da âncora e as formas nos seus lugares. */
  place(t) {
    const flat = this.camera === this.ortho
    const unit = (this.halfH * 2) / this.h // unidades do mundo por pixel, no plano do título
    const r = this.anchor.getBoundingClientRect()
    const scale = (r.width * unit) / (this.titleW * 1.04)
    this.title.position.set((r.left + r.width / 2 - this.w / 2) * unit, -(r.top + r.height / 2 - this.h / 2) * unit, 0)
    this.title.scale.setScalar(scale)
    this.placeWall()

    // A luz principal segue o título, e a sombra cobre só ele.
    const reach = this.titleW * scale
    this.key.target.position.copy(this.title.position)
    this.key.position.copy(this.title.position).addScaledVector(this.keyFrom, reach * 2.5)
    const cam = this.key.shadow.camera
    if (cam.right !== reach * 1.3) {
      cam.left = -reach * 1.3
      cam.right = reach * 1.3
      cam.top = reach * 1.3
      cam.bottom = -reach * 1.3
      cam.near = 0.1
      cam.far = reach * 6
      cam.updateProjectionMatrix()
    }
    this.rim.position.copy(this.title.position).add(new THREE.Vector3(reach, reach, -reach * 1.5))
    this.rim.target = this.key.target

    const aspect = this.w / this.h
    for (const s of this.shapes) {
      const half = flat ? this.halfH : (DIST - s.z) * Math.tan(THREE.MathUtils.degToRad(FOV / 2))
      const bob = Math.sin(t * 0.6 + s.phase) * 0.25 * s.size
      s.mesh.position.set(s.nx * half * aspect, s.ny * half + bob, s.z)
    }
  }

  /* ---------- Movimento ---------- */

  animate(dt, t) {
    const react = !this.isOff('toque')
    // O título se inclina para o ponteiro; arrastado, gira; solto, volta de frente.
    const goal = react ? { x: this.pointer.y * 0.22, y: this.pointer.x * 0.32 } : { x: 0, y: 0 }
    const k = 1 - Math.exp(-dt * 4)
    this.tilt.x += (goal.x - this.tilt.x) * k
    this.tilt.y += (goal.y - this.tilt.y) * k
    if (!this.drag) {
      // Volta pelo caminho mais curto para a frente.
      this.spin.y = Math.atan2(Math.sin(this.spin.y), Math.cos(this.spin.y))
      this.spin.y *= 1 - k * 0.6
      this.spin.x *= 1 - k * 0.6
    }
    this.letters.rotation.set(this.tilt.x + this.spin.x, this.tilt.y + this.spin.y, 0)
    this.letters.position.y = Math.sin(t * 0.9) * 0.06

    for (const s of this.shapes) {
      s.mesh.rotation.x += dt * s.spin * 0.7
      s.mesh.rotation.y += dt * s.spin
    }
  }

  render(t = this.clock.elapsedTime) {
    this.place(t)
    this.renderer.render(this.scene, this.camera)
  }

  requestRender() {
    if (this.running || this.pending || !this.settings) return
    this.pending = requestAnimationFrame(() => {
      this.pending = 0
      this.render(this.stillTime ?? 0)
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
    this.drag = null
    this.requestRender()
  }

  /* Quadros por segundo, uma vez por segundo. Se o aparelho não acompanha
     por alguns segundos, a página baixa a nitidez e a sombra. */
  count() {
    const f = this.fps
    f.frames++
    const now = performance.now()
    if (now - f.since < 1000) return
    const fps = Math.round((f.frames * 1000) / (now - f.since))
    f.frames = 0
    f.since = now
    f.history.push(fps)
    this.onStats?.({ triangles: this.triangleCount, fps })
    const last = f.history.slice(-3)
    if (!this.degraded && f.history.length > 3 && last.every((v) => v < 30)) {
      this.degraded = true
      this.renderer.setPixelRatio(1)
      this.key.shadow.mapSize.set(1024, 1024)
      this.key.shadow.map?.dispose()
      this.key.shadow.map = null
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
    window.removeEventListener('pointermove', this.onPointerMove)
    window.removeEventListener('pointerup', this.onPointerUp)
    window.removeEventListener('pointercancel', this.onPointerUp)
    this.anchor.removeEventListener('pointerdown', this.onPointerDown)
    this.scene.traverse((o) => {
      if (o.isMesh) {
        o.geometry.dispose()
        o.material?.dispose()
      }
    })
    this.envMap.dispose()
    this.renderer.dispose()
  }
}
