import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { createBodies } from './bodies.js'
import { createWorld } from './engine.js'
import { BOUNCE, PIECES, WORLDS } from './data.js'

/*
 * O estado do laboratório: o mundo (a gravidade), o quique, as peças
 * desligadas e se a cena está parada.
 *
 * O mundo fica escrito no elemento raiz (data-fi-world) para o theme.css
 * vestir a página e o menu. O resto vai para os dois motores: o do título
 * (engine.js) e o dos blocos da página (bodies.js).
 *
 * Quem pediu menos movimento no aparelho começa com tudo parado: o título
 * montado e os blocos no lugar.
 */

const prefersStill = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Uma caixinha para os números ao vivo: só quem os mostra redesenha. */
function createStatsStore() {
  let value = { awake: 0, fps: 0, asleep: true }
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

const bounceOf = (v) => 0.05 + (v / BOUNCE.max) * 0.88

export function useLab() {
  const [world, setWorldState] = useState(WORLDS[0].id)
  const [bounce, setBounceState] = useState(BOUNCE.start)
  const [off, setOff] = useState([])
  const [stillByDevice] = useState(prefersStill)
  const [paused, setPaused] = useState(stillByDevice)
  const [announcement, setAnnouncement] = useState('')
  const [stats] = useState(createStatsStore)

  const arenaRef = useRef(null)
  const pageRef = useRef(null)
  const engine = useRef(null)
  const bodies = useRef(null)

  useLayoutEffect(() => {
    document.documentElement.dataset.fiWorld = world
  }, [world])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(() => () => delete document.documentElement.dataset.fiWorld, [])

  const settings = useMemo(
    () => ({ g: WORLDS.find((w) => w.id === world).g, bounce: bounceOf(bounce), off }),
    [world, bounce, off],
  )

  /* Liga os dois motores uma vez. */
  useEffect(() => {
    const arena = arenaRef.current
    const page = pageRef.current
    if (!arena || !page) return undefined
    const w = createWorld({ arena, onStats: stats.set })
    w.setBalls([...arena.querySelectorAll('[data-ball]')])
    engine.current = w
    const b = createBodies(page)
    b.scan()
    bodies.current = b
    return () => {
      w.destroy()
      b.destroy()
      engine.current = null
      bodies.current = null
    }
  }, [stats])

  useEffect(() => {
    engine.current?.setSettings(settings)
    bodies.current?.setSettings(settings)
  }, [settings])

  useEffect(() => {
    const w = engine.current
    if (!w) return
    if (paused) w.assemble()
    w.setPaused(paused)
    bodies.current?.setEnabled(!paused)
  }, [paused])

  const setWorld = useCallback((id) => {
    const w = WORLDS.find((x) => x.id === id)
    setWorldState(id)
    setAnnouncement(`${w.name}: ${w.caption}.`)
    // Espera o mundo novo chegar aos motores antes do pulo.
    requestAnimationFrame(() => bodies.current?.jump())
  }, [])

  const setBounce = useCallback((v) => setBounceState(Number(v)), [])

  const togglePiece = useCallback(
    (id) => {
      const piece = PIECES.find((p) => p.id === id)
      const wasOff = off.includes(id)
      setOff(wasOff ? off.filter((x) => x !== id) : [...off, id])
      setAnnouncement(wasOff ? `${piece.name}: ligada de novo. ${piece.does}` : `${piece.name}: desligada. ${piece.off}`)
    },
    [off],
  )

  const shake = useCallback(() => {
    if (paused) {
      setAnnouncement('Com a cena parada, nada se mexe. Solte a física primeiro.')
      return
    }
    engine.current?.shake()
    setAnnouncement('As letras foram sacudidas.')
  }, [paused])

  const togglePause = useCallback(() => {
    setPaused(!paused)
    setAnnouncement(
      paused ? 'A física voltou.' : 'Tudo parado, com o título montado. É o que vê quem pediu menos movimento.',
    )
  }, [paused])

  const reset = useCallback(() => {
    setWorldState(WORLDS[0].id)
    setBounceState(BOUNCE.start)
    setOff([])
    setPaused(stillByDevice)
    setAnnouncement('A página voltou ao começo.')
  }, [stillByDevice])

  const pristine =
    world === WORLDS[0].id && bounce === BOUNCE.start && off.length === 0 && paused === stillByDevice

  return {
    world,
    bounce,
    off,
    paused,
    stillByDevice,
    pristine,
    announcement,
    stats,
    arenaRef,
    pageRef,
    setWorld,
    setBounce,
    togglePiece,
    togglePause,
    shake,
    reset,
  }
}
