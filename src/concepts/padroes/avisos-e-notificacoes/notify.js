import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NOISE_BANNER, VOLUMES } from './data.js'

/*
 * O estado do laboratório e dos avisos da página.
 *
 *   volume   'medida' (avisa quando a pessoa age), 'barulhenta' (avisa o
 *            tempo todo) ou 'muda' (não avisa nada)
 *   toasts   a fila de avisos que passam, no canto da tela
 *   banner   a faixa no topo da página (uma de cada vez, como pedem os
 *            sistemas de design)
 *   inline   o aviso no lugar do bloco "Os quatro avisos"
 *   badge    o número no item desta tela, no menu
 *   count    quantos avisos a página deu nesta visita
 *   ignored  quantas vezes a pessoa agiu e a página muda não respondeu
 *
 * O volume e o contador ficam escritos no elemento raiz (data-nn-volume e
 * --nn-badge): o menu está fora da tela, e é o theme.css que desenha os
 * contadores nele.
 */
let nextId = 1

export function useNotify() {
  const [volume, setVolumeState] = useState('medida')
  const [toasts, setToasts] = useState([])
  const [banner, setBanner] = useState(null)
  const [inline, setInline] = useState(null)
  const [badge, setBadge] = useState(0)
  const [count, setCount] = useState(0)
  const [ignored, setIgnored] = useState(0)
  const volumeRef = useRef(volume)
  volumeRef.current = volume

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.nnVolume = volume
    if (badge > 0) root.style.setProperty('--nn-badge', `"${badge > 9 ? '9+' : badge}"`)
    else root.style.removeProperty('--nn-badge')
  }, [volume, badge])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement
      delete root.dataset.nnVolume
      root.style.removeProperty('--nn-badge')
    },
    [],
  )

  /* Toda ação da pessoa passa por aqui. Na página muda, ela não tem resposta. */
  const heard = useCallback(() => {
    if (volumeRef.current === 'muda') {
      setIgnored((n) => n + 1)
      return false
    }
    setCount((n) => n + 1)
    return true
  }, [])

  const toast = useCallback(
    (t) => {
      if (!heard()) return
      const id = nextId++
      // A página barulhenta empilha; a na medida mostra no máximo três.
      const max = volumeRef.current === 'barulhenta' ? 5 : 3
      setToasts((list) => [...list, { ...t, id }].slice(-max))
    },
    [heard],
  )

  const dismiss = useCallback((id) => setToasts((list) => list.filter((t) => t.id !== id)), [])

  const showBanner = useCallback(
    (b) => {
      if (heard()) setBanner(b)
    },
    [heard],
  )

  const showInline = useCallback(
    (i) => {
      if (heard()) setInline(i)
    },
    [heard],
  )

  const bumpBadge = useCallback(() => {
    if (heard()) setBadge((n) => n + 1)
  }, [heard])

  const setVolume = useCallback((v) => {
    setVolumeState(v)
    setIgnored(0)
    if (v === 'barulhenta') {
      setBanner({ tone: 'info', text: NOISE_BANNER, noise: true })
      setBadge((n) => Math.max(n, 3))
      setCount((n) => n + 2)
    } else {
      setBanner((b) => (b?.noise ? null : b))
      if (v === 'muda') {
        setToasts([])
        setBanner(null)
        setInline(null)
        setBadge(0)
      }
    }
  }, [])

  return {
    volume,
    volumeName: VOLUMES.find((v) => v.id === volume).name,
    noisy: volume === 'barulhenta',
    toasts,
    banner,
    inline,
    badge,
    count,
    ignored,
    toast,
    dismiss,
    showBanner,
    closeBanner: () => setBanner(null),
    showInline,
    closeInline: () => setInline(null),
    bumpBadge,
    clearBadge: () => setBadge(0),
    setVolume,
    // A página barulhenta conta os próprios avisos, que ninguém pediu.
    noise: () => setCount((n) => n + 1),
  }
}
