import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { MATTERS, PIECES, SCALE, SPEED } from './data.js'

/*
 * O estado do laboratório: a matéria, a escala, a velocidade, as peças
 * desligadas e se a textura está parada.
 *
 * A matéria fica escrita no elemento raiz (data-sh-matter) para o theme.css
 * vestir a página e o menu. Se a placa de vídeo não estiver disponível, o
 * elemento raiz recebe data-sh-gl="off" e o CSS mostra um fundo fixo.
 *
 * Quem pediu menos movimento no aparelho começa com a textura parada.
 */

const prefersStill = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Uma caixinha para os números ao vivo: só quem mostra os números redesenha
   a cada segundo, não a página toda. */
function createStatsStore() {
  let value = { pixels: 0, fps: 0 }
  const listeners = new Set()
  return {
    get: () => value,
    set: (v) => {
      value = v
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

/* A escala do laboratório (1 a 20) vira o tamanho do desenho: quanto mais
   "ampla", menos unidades de ruído cabem na altura da janela. */
export const scaleUnits = (s) => 5.4 - (s - 1) * 0.2
export const speedFactor = (s) => s / 7

export function useShader() {
  const [matter, setMatterState] = useState(MATTERS[0].id)
  const [scale, setScaleState] = useState(SCALE.start)
  const [speed, setSpeedState] = useState(SPEED.start)
  const [off, setOff] = useState([])
  const [stillByDevice] = useState(prefersStill)
  const [paused, setPaused] = useState(stillByDevice)
  const [gl, setGl] = useState(true)
  const [announcement, setAnnouncement] = useState('')
  const [stats] = useState(createStatsStore)
  const stageRef = useRef(null)
  const heroRef = useRef(null)
  const titleRef = useRef(null)

  useLayoutEffect(() => {
    document.documentElement.dataset.shMatter = matter
  }, [matter])

  useLayoutEffect(() => {
    document.documentElement.dataset.shGl = gl ? 'on' : 'off'
  }, [gl])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      delete document.documentElement.dataset.shMatter
      delete document.documentElement.dataset.shGl
    },
    [],
  )

  const settings = useMemo(
    () => ({
      matter: MATTERS.find((m) => m.id === matter).gl,
      scale: scaleUnits(scale),
      speed: speedFactor(speed),
      off,
    }),
    [matter, scale, speed, off],
  )

  const setMatter = useCallback((id) => {
    const m = MATTERS.find((x) => x.id === id)
    setMatterState(id)
    setAnnouncement(`${m.name}: ${m.caption}. A página inteira mudou.`)
  }, [])

  const setScale = useCallback((v) => setScaleState(Number(v)), [])
  const setSpeed = useCallback((v) => setSpeedState(Number(v)), [])

  const togglePiece = useCallback(
    (id) => {
      const piece = PIECES.find((p) => p.id === id)
      const wasOff = off.includes(id)
      setOff((now) => (now.includes(id) ? now.filter((x) => x !== id) : [...now, id]))
      setAnnouncement(wasOff ? `${piece.name}: ligada de novo.` : `${piece.name}: desligada. ${piece.off}`)
    },
    [off],
  )

  const togglePause = useCallback(() => {
    setPaused(!paused)
    setAnnouncement(paused ? 'A textura voltou a se mexer.' : 'A textura parou. Esta é a versão parada.')
  }, [paused])

  const onDegrade = useCallback(() => {
    setAnnouncement('O aparelho não acompanhou. A página baixou a nitidez da textura.')
  }, [])

  const onLost = useCallback(() => setGl(false), [])

  const reset = useCallback(() => {
    setMatterState(MATTERS[0].id)
    setScaleState(SCALE.start)
    setSpeedState(SPEED.start)
    setOff([])
    setPaused(stillByDevice)
    setAnnouncement('A página voltou à textura do começo.')
  }, [stillByDevice])

  const pristine =
    matter === MATTERS[0].id &&
    scale === SCALE.start &&
    speed === SPEED.start &&
    off.length === 0 &&
    paused === stillByDevice

  return {
    matter,
    scale,
    speed,
    off,
    paused,
    stillByDevice,
    gl,
    settings,
    pristine,
    announcement,
    stats,
    stageRef,
    heroRef,
    titleRef,
    onDegrade,
    onLost,
    setGl,
    setMatter,
    setScale,
    setSpeed,
    togglePiece,
    togglePause,
    reset,
  }
}
