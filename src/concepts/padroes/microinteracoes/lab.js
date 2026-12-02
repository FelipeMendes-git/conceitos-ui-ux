import { useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { DEFAULT_MODE, MODES, PARTS, SECTIONS } from './data.js'

/*
 * O estado da tela de Microinterações.
 *
 *   mode   nenhum | medida | exagerado   o retorno da página inteira
 *   show   gatilho | retorno | ciclo     a parte que a anatomia acende
 *   read   as seções marcadas como lidas, guardadas neste navegador
 *
 * Tudo vai para o elemento raiz (data-mi-feedback, data-mi-show); o
 * theme.css veste a página e o menu a partir disso.
 */

const STORE_KEY = 'conceitos:microinteracoes:lidas'

function loadRead() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || '[]')
    return new Set(saved.filter((id) => SECTIONS.some((s) => s.id === id)))
  } catch {
    return new Set()
  }
}

function saveRead(set) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify([...set]))
  } catch {
    // Sem armazenamento (navegação privada, por exemplo): a marca vale só
    // enquanto a página estiver aberta.
  }
}

const prefersLessMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useMicroLab() {
  const [mode, setModeState] = useState(DEFAULT_MODE)
  const [show, setShowState] = useState(null)
  const [read, setRead] = useState(loadRead)
  const [announcement, setAnnouncement] = useState('')

  // O que a página mostra como lido. Em "Nenhum" fica parado: a conta muda,
  // o desenho não. Ao voltar o retorno, aparece tudo o que foi feito.
  const [seen, setSeen] = useState(read)
  useEffect(() => {
    if (mode !== 'nenhum') setSeen(read)
  }, [mode, read])

  useLayoutEffect(() => {
    const root = document.documentElement.dataset
    root.miFeedback = mode
    if (show) root.miShow = show
    else delete root.miShow
  }, [mode, show])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement.dataset
      delete root.miFeedback
      delete root.miShow
      delete root.miShake
    },
    [],
  )

  // Exagerado: todo clique da janela, menu incluído, solta faíscas e faz a
  // página tremer. Quem pede menos movimento não recebe nada disso.
  useEffect(() => {
    if (mode !== 'exagerado') return undefined

    const layer = document.createElement('div')
    layer.setAttribute('aria-hidden', 'true')
    layer.className = 'mi-sparks'
    document.body.appendChild(layer)
    let shakeTimer

    const onPointerDown = (event) => {
      if (prefersLessMotion()) return
      if (!event.target.closest('button, a, label, input, select, summary')) return

      for (let i = 0; i < 12; i += 1) {
        const spark = document.createElement('span')
        const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.4
        const distance = 40 + Math.random() * 50
        spark.style.left = `${event.clientX}px`
        spark.style.top = `${event.clientY}px`
        spark.style.setProperty('--dx', `${Math.cos(angle) * distance}px`)
        spark.style.setProperty('--dy', `${Math.sin(angle) * distance}px`)
        spark.style.setProperty('--hue', i % 3)
        layer.appendChild(spark)
        setTimeout(() => spark.remove(), 700)
      }

      const root = document.documentElement.dataset
      delete root.miShake
      // Força o navegador a recomeçar o tremor a cada clique.
      void document.documentElement.offsetWidth
      root.miShake = 'on'
      clearTimeout(shakeTimer)
      shakeTimer = setTimeout(() => delete root.miShake, 420)
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      clearTimeout(shakeTimer)
      delete document.documentElement.dataset.miShake
      layer.remove()
    }
  }, [mode])

  const setMode = useCallback((next) => {
    setModeState(next)
    const m = MODES.find((x) => x.id === next)
    setAnnouncement(`Retorno da página: ${m.label}.`)
  }, [])

  const reset = useCallback(() => setMode(DEFAULT_MODE), [setMode])

  const toggleShow = useCallback((part) => {
    setShowState((current) => {
      const next = current === part ? null : part
      const p = PARTS.find((x) => x.id === part)
      setAnnouncement(next ? `${p.term} marcado na página.` : `${p.term} desmarcado.`)
      return next
    })
  }, [])

  const toggleRead = useCallback((id) => {
    setRead((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      saveRead(next)
      setAnnouncement(`${next.size} de ${SECTIONS.length} seções lidas.`)
      return next
    })
  }, [])

  return { mode, show, read, seen, announcement, setMode, reset, toggleShow, toggleRead, pristine: mode === DEFAULT_MODE }
}
