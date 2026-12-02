import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useState } from 'react'
import { curveCss } from './curves.js'
import { findCurve } from './data.js'

/*
 * O laboratório: o ritmo da página inteira.
 *
 * A curva escolhida fica escrita no elemento raiz (data-rm-curva e a
 * variável --rm-ease), e tudo o que se move na tela parte dali, inclusive o
 * menu. A cada troca, "round" sobe: os blocos que estão à vista e o menu
 * entram de novo, já no ritmo novo, para a diferença aparecer na hora.
 */

// Quanto dura cada entrada da página. Longo de propósito, para a curva se ver.
export const ENTER_MS = 700

export const RhythmContext = createContext(null)

export function useRhythm() {
  return useContext(RhythmContext)
}

function prefersLessMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function useRhythmLab() {
  const [curve, setCurve] = useState('saida')
  const [round, setRound] = useState(0)
  const [announcement, setAnnouncement] = useState('')
  const [still, setStill] = useState(prefersLessMotion)

  // Acompanha a preferência do aparelho, se ela mudar com a página aberta.
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setStill(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  // Antes de pintar, para a página nunca aparecer no ritmo errado.
  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.rmCurva = curve
    root.style.setProperty('--rm-ease', curveCss(curve))
  }, [curve])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      delete document.documentElement.dataset.rmCurva
      document.documentElement.style.removeProperty('--rm-ease')
    },
    [],
  )

  const choose = useCallback((id) => {
    const item = findCurve(id)
    setCurve(id)
    setRound((r) => r + 1)
    setAnnouncement(`Ritmo da página: ${item.name}. ${item.says}`)
  }, [])

  // O menu entra de novo, item por item, no ritmo novo.
  useEffect(() => {
    if (round === 0 || still) return
    const easing = curveCss(curve)
    document.querySelectorAll('#menu li li').forEach((item, i) => {
      item.animate([{ transform: 'translateX(-2.5rem)', opacity: 0 }, { transform: 'none', opacity: 1 }], {
        duration: ENTER_MS,
        delay: i * 22,
        easing,
        fill: 'backwards',
      })
    })
  }, [round, curve, still])

  return { curve, item: findCurve(curve), round, still, announcement, choose }
}

/** Faz um elemento entrar com a curva da página. */
export function enter(node, { curve, from, delay = 0, duration = ENTER_MS }) {
  if (!node?.animate) return
  node.animate([{ ...from }, { transform: 'none', opacity: 1 }], {
    duration,
    delay,
    easing: curveCss(curve),
    fill: 'backwards',
  })
}

/** O elemento está, ao menos em parte, à vista? */
export function inView(node) {
  if (!node) return false
  const box = node.getBoundingClientRect()
  return box.bottom > 0 && box.top < window.innerHeight
}
