import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import styles from './pointer.module.css'

/* O que conta como "alvo de clique" e o que conta como "texto". */
const CLICKABLE = 'a, button, label, input, select, summary, [role="switch"]'
const TEXT = 'p, h1, h2, h3, li, dd, dt, blockquote'

/* A palavra do rótulo para cada tipo de alvo. */
function labelFor(el) {
  const own = el.closest('[data-cursor-label]')
  if (own) return own.dataset.cursorLabel
  if (el.matches('input[type="range"]')) return 'Arrastar'
  if (el.matches('a')) return 'Abrir'
  if (el.matches('[role="switch"]')) return 'Ligar'
  if (el.matches('label, input')) return 'Escolher'
  return 'Clicar'
}

/* Como o alvo aparece na leitura ao vivo do laboratório. */
function kindOf(el) {
  if (!el) return 'nada'
  if (el.matches('input[type="range"]')) return 'trilho'
  if (el.matches('a')) return 'link'
  if (el.matches('[role="switch"]')) return 'chave'
  if (el.matches('label, input')) return 'opção'
  return 'botão'
}

const TRAIL = 12
const lerp = (a, b, t) => a + (b - a) * t

/*
 * O cursor da página.
 *
 * Uma camada do tamanho da janela, acima de tudo (menu incluído), que não
 * recebe cliques. Ela vai para o fim do <body> para a lente conseguir
 * inverter as cores de tudo o que está embaixo.
 *
 * Um laço por quadro move o ponto, o anel, a lente, a lanterna, o rótulo, o
 * rastro e os botões com ímã escrevendo direto no estilo de cada peça. Assim
 * o React só redesenha quando o laboratório muda, não a cada movimento.
 */
export default function Pointer({ lab }) {
  const refs = {
    dot: useRef(null),
    ring: useRef(null),
    lens: useRef(null),
    lantern: useRef(null),
    label: useRef(null),
    trail: useRef(null),
    tap: useRef(null),
  }

  useEffect(() => {
    const root = document.documentElement
    const el = Object.fromEntries(Object.entries(refs).map(([k, r]) => [k, r.current]))
    const dots = [...el.trail.children]

    // A mão (o que o mouse diz) e as peças que a seguem com atraso.
    const hand = { x: innerWidth / 2, y: innerHeight * 0.4, seen: false, touch: false }
    const ring = { x: hand.x, y: hand.y, w: 36, h: 36, r: 18 }
    const lens = { x: hand.x, y: hand.y, s: 96 }
    const lamp = { x: hand.x, y: hand.y, r: 170 }
    const history = Array.from({ length: TRAIL }, () => ({ x: hand.x, y: hand.y }))
    let target = null
    let overText = false
    let lastReadout = ''
    let frame = 0

    function onMove(e) {
      hand.x = e.clientX
      hand.y = e.clientY
      hand.touch = e.pointerType === 'touch'
      if (!hand.seen) {
        // Na primeira vez, tudo nasce já no lugar, sem atravessar a tela.
        Object.assign(ring, { x: hand.x, y: hand.y })
        Object.assign(lens, { x: hand.x, y: hand.y })
        Object.assign(lamp, { x: hand.x, y: hand.y })
        history.forEach((p) => Object.assign(p, { x: hand.x, y: hand.y }))
      }
      hand.seen = true
      const under = e.target instanceof Element ? e.target : null
      target = under?.closest(CLICKABLE) ?? null
      // O título grande não conta como texto: lá o anel fica inteiro.
      overText = !target && !!under?.closest(TEXT) && !under.closest('[aria-hidden="true"]')
      root.style.setProperty('--cu-x', `${hand.x}px`)
      root.style.setProperty('--cu-y', `${hand.y}px`)
    }

    // No toque não há cursor: o anel aparece no ponto tocado e some.
    function onDown(e) {
      onMove(e)
      if (e.pointerType !== 'touch') return
      const t = el.tap
      t.style.translate = `${e.clientX}px ${e.clientY}px`
      t.classList.remove(styles.tapGo)
      void t.offsetWidth
      t.classList.add(styles.tapGo)
    }

    function onLeave() {
      hand.seen = false
      target = null
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    // O ímã empurra o botão com a propriedade "translate", separada da
    // "transform" que o botão usa ao ser apertado. Cada botão guarda o
    // próprio deslocamento para a conta não contar com ele.
    const pulled = new Map()

    function magnets(on) {
      const els = document.querySelectorAll('[data-magnet]')
      for (const m of els) {
        const now = pulled.get(m) ?? { x: 0, y: 0 }
        let tx = 0
        let ty = 0
        if (on) {
          const r = m.getBoundingClientRect()
          const cx = r.left + r.width / 2 - now.x
          const cy = r.top + r.height / 2 - now.y
          const dx = hand.x - cx
          const dy = hand.y - cy
          // Só puxa quando a mão está em cima ou bem perto, e no máximo 12 px:
          // o botão se inclina para a mão, não sai do lugar.
          const reach = Math.hypot(r.width / 2, r.height / 2) + 20
          if (Math.hypot(dx, dy) < reach) {
            tx = Math.max(-12, Math.min(12, dx * 0.25))
            ty = Math.max(-12, Math.min(12, dy * 0.25))
          }
        }
        now.x = lerp(now.x, tx, 0.2)
        now.y = lerp(now.y, ty, 0.2)
        if (Math.abs(now.x) < 0.05 && Math.abs(now.y) < 0.05) {
          now.x = 0
          now.y = 0
        }
        pulled.set(m, now)
        m.style.translate = now.x || now.y ? `${now.x.toFixed(2)}px ${now.y.toFixed(2)}px` : ''
      }
    }

    function tick() {
      frame = requestAnimationFrame(tick)
      const { mode, off, reducedMotion, finePointer } = lab.live.current
      const on = (id) => !off.includes(id)
      const smooth = on('suavidade') && !reducedMotion
      const k = smooth ? 0.16 : 1
      const showCursor = hand.seen && !hand.touch && finePointer

      // O anel: abraça o alvo, encolhe sobre o texto ou é um círculo.
      let w = 36
      let h = 36
      let r = 18
      let x = hand.x
      let y = hand.y
      if (target && on('forma')) {
        const b = target.getBoundingClientRect()
        const pad = 6
        w = b.width + pad * 2
        h = b.height + pad * 2
        x = b.left + b.width / 2
        y = b.top + b.height / 2
        const radius = parseFloat(getComputedStyle(target).borderTopLeftRadius) || 0
        r = Math.min(radius + pad, h / 2)
      } else if (overText) {
        w = h = 14
        r = 7
      }
      ring.x = lerp(ring.x, x, k)
      ring.y = lerp(ring.y, y, k)
      ring.w = lerp(ring.w, w, smooth ? 0.22 : 1)
      ring.h = lerp(ring.h, h, smooth ? 0.22 : 1)
      ring.r = lerp(ring.r, r, smooth ? 0.22 : 1)

      el.dot.style.translate = `${hand.x}px ${hand.y}px`
      el.ring.style.translate = `${ring.x - ring.w / 2}px ${ring.y - ring.h / 2}px`
      el.ring.style.width = `${ring.w}px`
      el.ring.style.height = `${ring.h}px`
      el.ring.style.borderRadius = `${ring.r}px`

      // A lente cresce sobre o que se clica e encolhe sobre o texto.
      const lensSize = target && on('forma') ? 150 : overText ? 70 : 120
      lens.x = lerp(lens.x, hand.x, k)
      lens.y = lerp(lens.y, hand.y, k)
      lens.s = lerp(lens.s, lensSize, smooth ? 0.2 : 1)
      el.lens.style.translate = `${lens.x - lens.s / 2}px ${lens.y - lens.s / 2}px`
      el.lens.style.width = el.lens.style.height = `${lens.s}px`

      // A lanterna abre mais sobre o que se clica.
      lamp.x = lerp(lamp.x, hand.x, k)
      lamp.y = lerp(lamp.y, hand.y, k)
      lamp.r = lerp(lamp.r, target && on('forma') ? 230 : 170, smooth ? 0.15 : 1)
      el.lantern.style.setProperty('--lx', `${lamp.x}px`)
      el.lantern.style.setProperty('--ly', `${lamp.y}px`)
      el.lantern.style.setProperty('--lr', `${lamp.r}px`)

      // O rótulo, logo abaixo e à direita da mão.
      const word = target && on('rotulo') && showCursor ? labelFor(target) : ''
      if (el.label.textContent !== word) el.label.textContent = word
      el.label.dataset.show = String(!!word)
      el.label.style.translate = `${hand.x + 22}px ${hand.y + 20}px`

      // O rastro: cada ponto vai para onde o anterior estava.
      const trailOn = on('rastro') && !reducedMotion && showCursor
      el.trail.dataset.show = String(trailOn)
      if (trailOn) {
        history[0].x = hand.x
        history[0].y = hand.y
        for (let i = TRAIL - 1; i > 0; i--) {
          history[i].x = lerp(history[i].x, history[i - 1].x, 0.45)
          history[i].y = lerp(history[i].y, history[i - 1].y, 0.45)
        }
        dots.forEach((d, i) => {
          d.style.translate = `${history[i].x}px ${history[i].y}px`
        })
      }

      el.dot.dataset.show = String(showCursor && mode === 'ponto')
      el.ring.dataset.show = String(showCursor && mode === 'ponto')
      // Lente e lanterna também valem no toque: vão para onde o dedo tocou.
      el.lens.dataset.show = String(hand.seen && mode === 'lente')
      el.lantern.dataset.show = String(mode === 'lanterna')

      magnets(on('ima') && !reducedMotion && showCursor)

      // A leitura ao vivo do laboratório.
      const out = lab.readoutRef.current
      if (out) {
        const text = !finePointer
          ? 'sem mouse neste aparelho'
          : hand.seen
            ? `x ${Math.round(hand.x)} · y ${Math.round(hand.y)} · embaixo: ${target ? kindOf(target) : overText ? 'texto' : 'fundo'}`
            : 'mexa o mouse'
        if (text !== lastReadout) {
          out.textContent = text
          lastReadout = text
        }
      }
    }
    frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerleave', onLeave)
      root.style.removeProperty('--cu-x')
      root.style.removeProperty('--cu-y')
      for (const m of pulled.keys()) m.style.translate = ''
    }
    // As refs e o lab.live não mudam de identidade.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return createPortal(
    <div className={styles.layer} aria-hidden="true" data-cursor-layer="">
      <div ref={refs.lantern} className={styles.lantern} data-show="false" />
      <div ref={refs.trail} className={styles.trail} data-show="false">
        {Array.from({ length: TRAIL }, (_, i) => (
          <span key={i} style={{ '--i': i }} />
        ))}
      </div>
      <div ref={refs.ring} className={styles.ring} data-show="false" />
      <div ref={refs.dot} className={styles.dot} data-show="false" />
      <div ref={refs.lens} className={styles.lens} data-show="false" />
      <div ref={refs.label} className={styles.label} data-show="false" />
      <div ref={refs.tap} className={styles.tap} />
    </div>,
    document.body,
  )
}
