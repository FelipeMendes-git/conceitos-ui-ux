import { useCallback, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { LENS, PATHS, PIECES } from './data.js'

/*
 * O estado do laboratório: o trajeto, a lente, as peças desligadas e se a
 * câmera está parada (a versão em cortes).
 *
 * Quem pediu menos movimento no aparelho começa com a câmera parada.
 */

const prefersStill = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Uma caixinha para os números ao vivo (quadro, porcentagem do trajeto e
   quadros por segundo): só quem mostra os números redesenha, não a página. */
function createStatsStore() {
  let value = { frame: 0, percent: 0, fps: 0 }
  const listeners = new Set()
  return {
    get: () => value,
    set: (v) => {
      value = { ...value, ...v }
      listeners.forEach((l) => l())
    },
    subscribe: (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
  }
}

export function useStats(lab) {
  return useSyncExternalStore(lab.stats.subscribe, lab.stats.get, lab.stats.get)
}

export function useCamera() {
  const [path, setPathState] = useState(PATHS[0].id)
  const [lens, setLensState] = useState(LENS.start)
  const [off, setOff] = useState([])
  const [stillByDevice] = useState(prefersStill)
  const [paused, setPaused] = useState(stillByDevice)
  const [noWebGL, setNoWebGL] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const [stats] = useState(createStatsStore)
  const pageRef = useRef(null)
  const railRef = useRef(null)
  const stageRef = useRef(null)

  const settings = useMemo(() => ({ path, lens, off }), [path, lens, off])

  const setPath = useCallback((id) => {
    const p = PATHS.find((x) => x.id === id)
    setPathState(id)
    setAnnouncement(`Trajeto ${p.name}: ${p.caption}.`)
  }, [])

  const setLens = useCallback((v) => setLensState(Number(v)), [])

  const togglePiece = useCallback(
    (id) => {
      const piece = PIECES.find((p) => p.id === id)
      const wasOff = off.includes(id)
      setOff(wasOff ? off.filter((x) => x !== id) : [...off, id])
      setAnnouncement(wasOff ? `${piece.name}: ligada de novo.` : `${piece.name}: desligada. ${piece.off}`)
    },
    [off],
  )

  const togglePause = useCallback(() => {
    setPaused(!paused)
    setAnnouncement(
      paused ? 'A câmera voltou a viajar com a rolagem.' : 'A câmera parou. Agora ela troca de quadro por cortes.',
    )
  }, [paused])

  const onDegrade = useCallback(() => {
    setAnnouncement('O aparelho não acompanhou. A página baixou a nitidez da cena.')
  }, [])

  const reset = useCallback(() => {
    setPathState(PATHS[0].id)
    setLensState(LENS.start)
    setOff([])
    setPaused(stillByDevice)
    setAnnouncement('A câmera voltou ao jeito do começo.')
  }, [stillByDevice])

  const pristine = path === PATHS[0].id && lens === LENS.start && off.length === 0 && paused === stillByDevice

  /* Onde começa cada quadro (a abertura e as seis seções), em pixels da
     página, e a sobra à direita do texto, quando há. */
  const getStations = useCallback(() => {
    const page = pageRef.current
    if (!page) return { tops: [0], free: null }
    const blocks = page.querySelectorAll('[data-station]')
    const y = window.scrollY
    const tops = [...blocks].map((b, i) => (i === 0 ? 0 : b.firstElementChild.getBoundingClientRect().top + y))
    const col = blocks[1]?.getBoundingClientRect()
    const right = col ? col.right : 0
    const free = col && window.innerWidth - right > 320 ? { left: right, right: window.innerWidth } : null
    return { tops, free }
  }, [])

  return {
    path,
    lens,
    off,
    paused,
    stillByDevice,
    noWebGL,
    setNoWebGL,
    settings,
    pristine,
    announcement,
    stats,
    pageRef,
    railRef,
    stageRef,
    getStations,
    onDegrade,
    setPath,
    setLens,
    togglePiece,
    togglePause,
    reset,
  }
}
