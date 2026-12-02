/*
 * O motor de física do título, escrito à mão, sem biblioteca.
 *
 * Cada letra é uma bola (um círculo): posição, velocidade, giro e um lugar
 * de origem no título. A cada quadro o motor soma as forças ligadas (mola até
 * o lugar de origem, gravidade, atrito), move as bolas e resolve as batidas
 * entre elas e contra as paredes da abertura. Círculos foram escolhidos de
 * propósito: a batida entre dois círculos é a mais simples de calcular e a
 * que fica mais convincente.
 *
 * O motor não desenha: ele move os elementos das bolas (que já são HTML)
 * escrevendo a posição e o giro de cada um. Quando tudo para, ele dorme e
 * deixa de pedir quadros ao navegador; qualquer toque ou mudança o acorda.
 */

const EARTH = 2200 // a gravidade da Terra, em pixels por segundo ao quadrado
const SPRING = 420 // firmeza da mola que segura cada letra no lugar
const SPRING_DAMP = 11 // o freio da mola: baixo o bastante para passar do ponto
const TURN_SPRING = 90 // a mola que desvira cada letra
const TURN_DAMP = 9
const SPIN_DRAG = 3 // o freio do giro: uma letra solta para de girar em um ou dois segundos
const MAX_SPIN = 9 // o giro mais rápido permitido, em radianos por segundo (cerca de 1,4 volta)
const AIR = 0.25 // o atrito do ar
const FLOOR_GRIP = 5 // o atrito do chão
const HONEY = 14 // o freio de quando a inércia está desligada
const SUBSTEPS = 4
const REST = 18 // abaixo desta velocidade, uma bola conta como parada

export function createWorld({ arena, onStats }) {
  let balls = []
  let width = 0
  let height = 0
  let radius = 30
  let settings = { g: 1, bounce: 0.5, off: [] }
  let paused = false
  let frame = 0
  let last = 0
  let quietFrames = 0
  let drag = null

  // Para os números ao vivo: quadros contados e bolas acordadas.
  let frames = 0
  let awake = 0
  let statsAt = 0

  const on = (id) => !settings.off.includes(id)

  /* Mede a abertura e calcula o lugar de cada letra, do maior tamanho que
     caiba: "Física na / interface" em caixa larga; "Física / na / inter /
     face" em caixa estreita, como num título de cartaz. */
  function layout() {
    const rect = arena.getBoundingClientRect()
    if (!rect.width) return
    const oldW = width || rect.width
    const oldH = height || rect.height
    width = rect.width
    height = rect.height

    const word = (w, from = 0, to = Infinity) => balls.filter((b) => b.word === w && b.index >= from && b.index < to)
    const lines =
      width >= 520
        ? [[...word(0), null, ...word(1)], word(2)]
        : [word(0), word(1), word(2, 0, 5), word(2, 5)]
    const widest = Math.max(...lines.map((l) => l.length))
    const d = Math.min(96, (width * 0.9) / (widest * 1.06), height / (lines.length * 1.1 + 1.2))
    radius = d / 2
    arena.style.setProperty('--ball', `${d}px`)

    const step = d * 1.06
    const rowStep = d * 1.1
    const top = height * 0.48 - (rowStep * (lines.length - 1)) / 2
    lines.forEach((line, row) => {
      let x = width / 2 - (line.length * step) / 2 + step / 2
      line.forEach((b) => {
        if (b) {
          b.hx = x
          b.hy = top + row * rowStep
        }
        x += step
      })
    })

    balls.forEach((b) => {
      b.r = radius
      if (b.placed) {
        b.x *= width / oldW
        b.y *= height / oldH
      } else {
        b.x = b.hx
        b.y = b.hy
        b.placed = true
      }
    })
    render()
  }

  function render() {
    for (const b of balls) {
      b.el.style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0) rotate(${b.angle}rad)`
    }
  }

  function step(h) {
    const g = on('gravidade') ? settings.g * EARTH : 0
    const e = on('quique') ? settings.bounce : 0
    const k = on('mola') ? SPRING : 0

    for (const b of balls) {
      if (b === drag?.ball) continue
      let ax = 0
      let ay = g
      if (k) {
        ax += k * (b.hx - b.x) - SPRING_DAMP * b.vx
        ay += k * (b.hy - b.y) - SPRING_DAMP * b.vy
        // A mola também desvira a letra, pelo caminho mais curto.
        b.angle = Math.atan2(Math.sin(b.angle), Math.cos(b.angle))
        b.spin += (-TURN_SPRING * b.angle - TURN_DAMP * b.spin) * h
      }
      b.vx += ax * h
      b.vy += ay * h
      if (!on('inercia')) {
        const keep = Math.exp(-HONEY * h)
        b.vx *= keep
        b.vy *= keep
      }
      if (on('atrito')) {
        const keep = Math.exp(-AIR * h)
        b.vx *= keep
        b.vy *= keep
        b.spin *= Math.exp(-SPIN_DRAG * h)
      }
      b.x += b.vx * h
      b.y += b.vy * h
    }

    if (on('colisao')) collide(e)

    for (const b of balls) {
      if (b === drag?.ball) continue
      const r = b.r
      if (b.x < r) {
        b.x = r
        if (b.vx < 0) b.vx = -b.vx * e
      } else if (b.x > width - r) {
        b.x = width - r
        if (b.vx > 0) b.vx = -b.vx * e
      }
      if (b.y < r) {
        b.y = r
        if (b.vy < 0) b.vy = -b.vy * e
      }
      const floor = height - r
      if (b.y >= floor) {
        b.y = floor
        if (b.vy > 0) b.vy = Math.abs(b.vy) < 40 ? 0 : -b.vy * e
        // No chão, com atrito, a bola rola: gira na medida do que anda.
        if (on('atrito')) {
          b.vx *= Math.exp(-FLOOR_GRIP * h)
          b.spin = b.vx / r
        }
      }
      // Giro com teto: a letra pode rolar, mas nunca rodar como pião.
      b.spin = Math.max(-MAX_SPIN, Math.min(MAX_SPIN, b.spin))
      b.angle += b.spin * h
    }
  }

  /* As batidas entre bolas: separa as que se sobrepõem e troca a velocidade
     na direção da batida, devolvendo só a parte que o quique deixa. */
  function collide(e) {
    for (let i = 0; i < balls.length; i++) {
      const a = balls[i]
      for (let j = i + 1; j < balls.length; j++) {
        const b = balls[j]
        const dx = b.x - a.x
        const dy = b.y - a.y
        const min = a.r + b.r
        const dist2 = dx * dx + dy * dy
        if (dist2 >= min * min || dist2 === 0) continue
        const dist = Math.sqrt(dist2)
        const nx = dx / dist
        const ny = dy / dist
        const overlap = min - dist
        const aHeld = a === drag?.ball
        const bHeld = b === drag?.ball
        const shareA = aHeld ? 0 : bHeld ? 1 : 0.5
        const shareB = 1 - shareA
        a.x -= nx * overlap * shareA
        a.y -= ny * overlap * shareA
        b.x += nx * overlap * shareB
        b.y += ny * overlap * shareB

        const vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny
        if (vn >= 0) continue
        const impulse = -(1 + e) * vn
        if (!aHeld) {
          a.vx -= nx * impulse * shareA
          a.vy -= ny * impulse * shareA
        }
        if (!bHeld) {
          b.vx += nx * impulse * shareB
          b.vy += ny * impulse * shareB
        }
        // Um raspão forte faz girar um pouco. Os toques pequenos de uma
        // pilha parada não contam, senão as letras giram sem motivo.
        const vt = (b.vx - a.vx) * -ny + (b.vy - a.vy) * nx
        if (Math.abs(vn) > 120) {
          a.spin -= (vt / a.r) * 0.03
          b.spin += (vt / b.r) * 0.03
        }
      }
    }
  }

  function tick(now) {
    frame = 0
    const dt = Math.min((now - last) / 1000, 1 / 30)
    last = now
    const h = dt / SUBSTEPS
    for (let i = 0; i < SUBSTEPS; i++) step(h)
    render()

    // Conta quantas bolas ainda se mexem; se nenhuma, a cena dorme.
    let moving = 0
    for (const b of balls) if (Math.hypot(b.vx, b.vy) > REST || Math.abs(b.spin) > 0.3) moving++
    quietFrames = moving || drag ? 0 : quietFrames + 1
    frames++
    awake = Math.max(awake, moving)
    if (now - statsAt > 500) {
      onStats({ awake, fps: Math.round((frames * 1000) / (now - statsAt)), asleep: false })
      frames = 0
      awake = 0
      statsAt = now
    }

    if (quietFrames > 40) {
      for (const b of balls) {
        b.vx = 0
        b.vy = 0
        b.spin = 0
      }
      onStats({ awake: 0, fps: 0, asleep: true })
      return
    }
    frame = requestAnimationFrame(tick)
  }

  function wake() {
    if (paused || frame || !balls.length) return
    quietFrames = 0
    last = performance.now()
    statsAt = last
    frames = 0
    frame = requestAnimationFrame(tick)
  }

  /* ---------- Arrastar e jogar ---------- */

  function pointerPosition(event) {
    const rect = arena.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }

  function onDown(event) {
    if (paused) return
    const el = event.target.closest('[data-ball]')
    if (!el) return
    const ball = balls[Number(el.dataset.ball)]
    const p = pointerPosition(event)
    drag = { ball, dx: ball.x - p.x, dy: ball.y - p.y, id: event.pointerId, samples: [{ ...p, t: performance.now() }] }
    ball.vx = ball.vy = 0
    // Prende o ponteiro à bola, para o arrasto não se perder se o dedo sair
    // de cima dela. Um toque simulado não pode ser preso: segue sem isso.
    try {
      el.setPointerCapture(event.pointerId)
    } catch {
      /* segue sem prender */
    }
    el.dataset.held = 'true'
    event.preventDefault()
    wake()
  }

  function onMove(event) {
    if (!drag || event.pointerId !== drag.id) return
    const p = pointerPosition(event)
    const b = drag.ball
    b.x = Math.min(width - b.r, Math.max(b.r, p.x + drag.dx))
    b.y = Math.min(height - b.r, Math.max(b.r, p.y + drag.dy))
    drag.samples.push({ ...p, t: performance.now() })
    if (drag.samples.length > 6) drag.samples.shift()
  }

  function onUp(event) {
    if (!drag || event.pointerId !== drag.id) return
    const b = drag.ball
    // A velocidade do arremesso é a do dedo nos últimos instantes.
    const s = drag.samples
    const first = s[0]
    const lastSample = s[s.length - 1]
    const span = Math.max((lastSample.t - first.t) / 1000, 0.016)
    const throwing = on('inercia') && performance.now() - lastSample.t < 80
    b.vx = throwing ? Math.max(-4000, Math.min(4000, (lastSample.x - first.x) / span)) : 0
    b.vy = throwing ? Math.max(-4000, Math.min(4000, (lastSample.y - first.y) / span)) : 0
    b.el.dataset.held = 'false'
    drag = null
    wake()
  }

  arena.addEventListener('pointerdown', onDown)
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
  window.addEventListener('pointercancel', onUp)

  const resize = new ResizeObserver(() => {
    layout()
    wake()
  })
  resize.observe(arena)

  return {
    setBalls(elements) {
      balls = elements.map((el) => ({
        el,
        word: Number(el.dataset.word),
        index: Number(el.dataset.index),
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        angle: 0,
        spin: 0,
        hx: 0,
        hy: 0,
        r: radius,
        placed: false,
      }))
      layout()
    },
    setSettings(next) {
      // Ao soltar as molas, cada letra leva um tranco pequeno e diferente,
      // senão as de cima pousariam perfeitamente equilibradas nas de baixo.
      const released = !settings.off.includes('mola') && next.off.includes('mola')
      settings = next
      if (released && !paused) {
        for (const b of balls) {
          b.vx += (Math.random() - 0.5) * 260
          b.vy -= Math.random() * 120
          b.spin += (Math.random() - 0.5) * 4
        }
      }
      wake()
    },
    setPaused(value) {
      paused = value
      if (paused) {
        cancelAnimationFrame(frame)
        frame = 0
        drag = null
        onStats({ awake: 0, fps: 0, asleep: true })
      } else wake()
    },
    /* Um empurrão para cada bola, para cima e para um lado qualquer. */
    shake() {
      for (const b of balls) {
        b.vx += (Math.random() - 0.5) * 1800
        b.vy -= 600 + Math.random() * 1000
        b.spin += (Math.random() - 0.5) * 6
      }
      wake()
    },
    /* Põe cada letra no lugar, sem movimento: a versão parada. */
    assemble() {
      for (const b of balls) {
        b.x = b.hx
        b.y = b.hy
        b.vx = b.vy = b.spin = b.angle = 0
      }
      render()
    },
    destroy() {
      cancelAnimationFrame(frame)
      resize.disconnect()
      arena.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    },
  }
}

export { EARTH }
