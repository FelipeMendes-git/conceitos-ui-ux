import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { MODES } from './data.js'

/*
 * O estado do laboratório: quem está usando a página (mode) e se ela foi bem
 * ou mal feita (bad). Os dois ficam no elemento raiz, e o theme.css veste a
 * página e o menu a partir deles:
 *
 *   data-ac-mode   normal, embacada, campo, dobro, teclado ou leitor
 *   data-ac-made   bem ou mal
 *   --ac-x/--ac-y  o ponto para onde a pessoa de campo estreito está olhando
 *
 * A página mal feita é mal feita de verdade: os componentes trocam títulos por
 * texto comum e links por texto que só o mouse aciona, e aqui somem o idioma
 * da página e o atalho "Pular para o conteúdo".
 */
export function useAccess() {
  const [mode, setModeState] = useState('normal')
  const [bad, setBadState] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const [blocked, setBlocked] = useState(false)

  const apply = useCallback((nextMode, nextBad) => {
    const item = MODES.find((m) => m.id === nextMode)
    setModeState(nextMode)
    setBadState(nextBad)
    setBlocked(false)
    setAnnouncement(
      `${item.name}, página ${nextBad ? `mal feita. ${item.mal}` : `bem feita. ${item.bem}`} Esc volta ao normal.`,
    )
  }, [])

  const setMode = useCallback((id) => apply(id, bad), [apply, bad])
  const setBad = useCallback((value) => apply(mode, value), [apply, mode])
  const reset = useCallback(() => {
    setModeState('normal')
    setBadState(false)
    setBlocked(false)
    setAnnouncement('De volta ao normal: página bem feita, do seu jeito.')
  }, [])

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.acMode = mode
    root.dataset.acMade = bad ? 'mal' : 'bem'
  }, [mode, bad])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement
      delete root.dataset.acMode
      delete root.dataset.acMade
      root.style.removeProperty('--ac-x')
      root.style.removeProperty('--ac-y')
    },
    [],
  )

  // Antes de pintar, para o leitor de tela já encontrar a página sem eles.
  useLayoutEffect(() => {
    if (!bad) return
    const root = document.documentElement
    const skip = document.querySelector('a[href="#conteudo"]')
    const { lang } = root
    root.removeAttribute('lang')
    if (skip) skip.hidden = true
    return () => {
      root.lang = lang
      if (skip) skip.hidden = false
    }
  }, [bad])

  // Esc volta ao normal de qualquer estado.
  useEffect(() => {
    if (mode === 'normal' && !bad) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') reset()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mode, bad, reset])

  // Campo estreito: o buraco segue a seta, o dedo e, na página bem feita, o
  // foco do teclado.
  useEffect(() => {
    if (mode !== 'campo') return
    const root = document.documentElement
    const look = (x, y) => {
      root.style.setProperty('--ac-x', `${x}px`)
      root.style.setProperty('--ac-y', `${y}px`)
    }
    const onPointer = (event) => look(event.clientX, event.clientY)
    const onFocus = (event) => {
      if (bad || event.target.closest('[data-ac-portal]') || !event.target.matches(':focus-visible')) return
      const box = event.target.getBoundingClientRect()
      look(box.left + Math.min(box.width / 2, 120), box.top + box.height / 2)
    }
    window.addEventListener('pointermove', onPointer)
    window.addEventListener('pointerdown', onPointer)
    document.addEventListener('focusin', onFocus)
    return () => {
      window.removeEventListener('pointermove', onPointer)
      window.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('focusin', onFocus)
    }
  }, [mode, bad])

  // Só teclado: clique e toque na página não valem. O controle fixo continua
  // aceitando os dois, e Enter chega aqui como clique sem toque (detail 0).
  useEffect(() => {
    if (mode !== 'teclado') return
    const stop = (event) => {
      if (event.target.closest?.('[data-ac-portal]')) return
      if (event.type === 'click' && event.detail === 0) return
      event.preventDefault()
      event.stopPropagation()
      setBlocked(true)
    }
    const types = ['mousedown', 'click']
    types.forEach((type) => document.addEventListener(type, stop, true))
    return () => types.forEach((type) => document.removeEventListener(type, stop, true))
  }, [mode])

  return { mode, bad, announcement, blocked, setMode, setBad, feel: apply, reset }
}

/* ---------- As paradas do teclado ---------- */

/** Tudo em que a tecla Tab para, na ordem, fora o controle do laboratório. */
export function tabStops() {
  const list = document.querySelectorAll('#root a[href], #root button, #root input, #root select')
  return [...list].filter((el) => {
    if (el.tabIndex < 0 || el.disabled || (el.type === 'radio' && !el.checked)) return false
    return el.checkVisibility({ visibilityProperty: true })
  })
}
