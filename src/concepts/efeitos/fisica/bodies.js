/*
 * Os blocos da página também obedecem à física do laboratório.
 *
 * Todo elemento marcado com data-body é um corpo que só se move na vertical.
 * Na primeira vez que aparece na janela, ele cai de um pouco acima do lugar
 * dele e quica no "chão" (o próprio lugar) com a gravidade e o quique do
 * mundo escolhido. Quando o mundo muda, os blocos à vista levam um empurrão
 * para cima e caem de novo, agora com o peso novo: na Lua sobem alto e
 * descem devagar; em Júpiter mal saem do chão.
 *
 * Sem gravidade (Órbita), uma mola fraca traz o bloco de volta, senão ele
 * flutuaria para sempre. Depois de pousar, o bloco fica parado: o texto
 * nunca se mexe enquanto alguém lê.
 */

import { EARTH } from './engine.js'

const DROP = 90 // de quantos pixels acima do lugar o bloco cai
const KICK = 420 // o empurrão quando o mundo muda, em pixels por segundo
const FLOAT_SPRING = 28 // a mola que traz o bloco de volta sem gravidade
const FLOAT_DAMP = 2.4

export function createBodies(root) {
  const bodies = new Map()
  let settings = { g: 1, bounce: 0.5, off: [] }
  let enabled = true
  let frame = 0
  let last = 0

  const on = (id) => !settings.off.includes(id)

  function gravity() {
    return on('gravidade') ? settings.g * EARTH : 0
  }

  function apply(body) {
    body.el.style.transform = body.y ? `translate3d(0, ${body.y.toFixed(1)}px, 0)` : ''
  }

  function tick(now) {
    frame = 0
    const dt = Math.min((now - last) / 1000, 1 / 30)
    last = now
    const g = gravity()
    const e = on('quique') ? settings.bounce : 0
    let moving = 0

    for (const body of bodies.values()) {
      if (!body.active) continue
      if (body.delay > 0) {
        body.delay -= dt
        moving++
        continue
      }
      if (g) {
        body.vy += g * dt
      } else {
        body.vy += (-FLOAT_SPRING * body.y - FLOAT_DAMP * body.vy) * dt
      }
      body.y += body.vy * dt
      // O chão é o lugar do bloco (y = 0); para cima é negativo.
      if (body.y >= 0 && body.vy > 0) {
        body.y = 0
        body.vy = Math.abs(body.vy) < 60 || !g ? 0 : -body.vy * e
      }
      if (!g && Math.abs(body.y) < 0.5 && Math.abs(body.vy) < 4) {
        body.y = 0
        body.vy = 0
      }
      if (body.y === 0 && body.vy === 0) body.active = false
      else moving++
      apply(body)
    }

    if (moving) frame = requestAnimationFrame(tick)
  }

  function run() {
    if (frame) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }

  /* Na primeira vez que o bloco aparece, ele cai no lugar. */
  const watcher = new IntersectionObserver(
    (entries) => {
      let order = 0
      for (const entry of entries) {
        const body = bodies.get(entry.target)
        if (!body) continue
        body.visible = entry.isIntersecting
        if (!entry.isIntersecting || body.landed) continue
        body.landed = true
        if (!enabled) continue
        body.active = true
        body.y = -DROP
        body.vy = 0
        body.delay = order++ * 0.07
        apply(body)
        run()
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  )

  return {
    /* Procura os corpos da página. Chamado depois de cada desenho. */
    scan() {
      root.querySelectorAll('[data-body]').forEach((el) => {
        if (bodies.has(el)) return
        bodies.set(el, { el, y: 0, vy: 0, delay: 0, active: false, landed: false, visible: false })
        watcher.observe(el)
      })
    },
    setSettings(next) {
      settings = next
    },
    setEnabled(value) {
      enabled = value
      if (!value) {
        cancelAnimationFrame(frame)
        frame = 0
        for (const body of bodies.values()) {
          body.active = false
          body.y = body.vy = 0
          apply(body)
        }
      }
    },
    /* O mundo mudou: os blocos à vista pulam e caem com o peso novo. */
    jump() {
      if (!enabled) return
      let order = 0
      for (const body of bodies.values()) {
        if (!body.visible || !body.landed) continue
        body.active = true
        body.vy = -KICK
        body.delay = order++ * 0.05
      }
      run()
    },
    destroy() {
      cancelAnimationFrame(frame)
      watcher.disconnect()
    },
  }
}
