import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useState } from 'react'
import { findLevel } from './data.js'

/*
 * O laboratório e o motor das camadas.
 *
 * Toda peça da página marcada com data-depth é uma camada. O número é a
 * fração da rolagem que ela anda: 1 anda junto (o texto), 0,2 anda um quinto
 * (o fundo, que parece longe), 1,25 corre na frente (parece perto).
 *
 * O deslocamento é medido a partir de uma âncora (o bloco ao redor, marcado
 * com data-depth-anchor): no meio da janela, a camada está no lugar
 * desenhado; quanto mais longe do meio, mais ela se adianta ou se atrasa. A
 * abertura usa o topo da página como âncora, para tudo começar alinhado.
 *
 * A dose escolhida ("k") multiplica a diferença de velocidade. Com 0, todas
 * as camadas andam juntas: a página fica plana.
 */

export const DepthContext = createContext(null)

export function useDepth() {
  return useContext(DepthContext)
}

function prefersLessMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/* A velocidade de uma camada na dose escolhida, em porcentagem da rolagem. */
export function speedOf(depth, k) {
  return Math.round((1 - (1 - depth) * k) * 100)
}

export function useDepthLab() {
  // Quem pede menos movimento chega à página plana; pode mudar no seletor.
  const [level, setLevel] = useState(() => (prefersLessMotion() ? 'plano' : 'sutil'))
  const [show, setShow] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const item = findLevel(level)

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.pxNivel = level
    if (show) root.dataset.pxCamadas = ''
    else delete root.dataset.pxCamadas
  }, [level, show])

  useEffect(
    () => () => {
      const root = document.documentElement
      delete root.dataset.pxNivel
      delete root.dataset.pxCamadas
      root.style.removeProperty('--px-drift')
    },
    [],
  )

  useParallax(item.k)

  const choose = useCallback((id) => {
    const next = findLevel(id)
    setLevel(id)
    setAnnouncement(`Profundidade da página: ${next.name}. ${next.says}`)
  }, [])

  const toggleShow = useCallback(() => {
    setAnnouncement(show ? 'Camadas escondidas.' : 'Camadas à mostra: cada uma traz o nome e a velocidade.')
    setShow(!show)
  }, [show])

  return { level, item, show, announcement, choose, toggleShow }
}

/* O motor: a cada quadro de rolagem, desloca cada camada. */
function useParallax(k) {
  useEffect(() => {
    const root = document.documentElement
    const layers = [...document.querySelectorAll('[data-depth]')]

    // O rótulo que aparece com "Ver as camadas": nome e velocidade atual.
    layers.forEach((el) => {
      el.dataset.depthLabel = `${el.dataset.depthName} · ${speedOf(+el.dataset.depth, k)}%`
    })

    let frame = 0
    function update() {
      frame = 0
      const vh = window.innerHeight
      const rects = new Map()
      for (const el of layers) {
        const anchor = el.closest('[data-depth-anchor]') ?? el.parentElement
        let r = rects.get(anchor)
        if (!r) {
          r = anchor.getBoundingClientRect()
          rects.set(anchor, r)
        }
        // Longe da janela, não precisa mexer.
        if (r.bottom < -vh || r.top > vh * 2) continue
        const distance = anchor.dataset.depthAnchor === 'top' ? r.top : r.top + r.height / 2 - vh / 2
        let shift = -distance * (1 - +el.dataset.depth) * k
        // Limite do deslocamento, em px ou em alturas da própria peça ("0.4h").
        const limit = el.dataset.depthMax
        const max = limit?.endsWith('h') ? parseFloat(limit) * el.offsetHeight : +limit
        if (max) shift = Math.max(-max, Math.min(max, shift))
        // "translate" é separado de "transform": a camada pode ter o seu.
        el.style.translate = shift ? `0 ${shift.toFixed(1)}px` : ''
      }
      // O menu tem duas faixas que deslizam de lado, em velocidades diferentes.
      root.style.setProperty('--px-drift', `${(window.scrollY * 0.25 * k).toFixed(1)}px`)
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      layers.forEach((el) => (el.style.translate = ''))
    }
  }, [k])
}
