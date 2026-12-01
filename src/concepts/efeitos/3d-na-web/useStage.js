import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { DEPTH, LIGHTS, MATERIALS, PIECES } from './data.js'

/*
 * O estado do laboratório: o material, a luz, a profundidade das letras, as
 * peças desligadas e se a cena está parada.
 *
 * A luz fica escrita no elemento raiz (data-td-light) para o theme.css vestir
 * a página e o menu junto com a cena. O resto vai para o palco (stage.js)
 * pelo objeto "settings".
 *
 * Quem pediu menos movimento no aparelho começa com a cena parada.
 */

const prefersStill = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Uma caixinha para os números ao vivo (triângulos e quadros por segundo):
   só quem mostra os números redesenha a cada segundo, não a página toda. */
function createStatsStore() {
  let value = { triangles: 0, fps: 0 }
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

export function useStage() {
  const [material, setMaterialState] = useState(MATERIALS[1].id)
  const [light, setLightState] = useState(LIGHTS[0].id)
  const [depth, setDepthState] = useState(DEPTH.start)
  const [off, setOff] = useState([])
  const [stillByDevice] = useState(prefersStill)
  const [paused, setPaused] = useState(stillByDevice)
  const [noWebGL, setNoWebGL] = useState(false)
  const [announcement, setAnnouncement] = useState('')
  const [stats] = useState(createStatsStore)
  const anchorRef = useRef(null)
  const stageRef = useRef(null)

  useLayoutEffect(() => {
    document.documentElement.dataset.tdLight = light
  }, [light])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(() => () => delete document.documentElement.dataset.tdLight, [])

  const settings = useMemo(
    () => ({ material, depth, off, light: LIGHTS.find((l) => l.id === light) }),
    [material, depth, off, light],
  )

  const setMaterial = useCallback((id) => {
    const m = MATERIALS.find((x) => x.id === id)
    setMaterialState(id)
    setAnnouncement(`Material ${m.name}: ${m.caption}.`)
  }, [])

  const setLight = useCallback((id) => {
    const l = LIGHTS.find((x) => x.id === id)
    setLightState(id)
    setAnnouncement(`Luz de ${l.name}: ${l.caption}. A página inteira mudou de cor.`)
  }, [])

  const setDepth = useCallback((v) => setDepthState(Number(v)), [])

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
    setAnnouncement(paused ? 'A cena voltou a se mexer.' : 'A cena parou. Esta é a versão parada.')
  }, [paused])

  const onDegrade = useCallback(() => {
    setAnnouncement('O aparelho não acompanhou. A página baixou a nitidez e a sombra.')
  }, [])

  const reset = useCallback(() => {
    setMaterialState(MATERIALS[1].id)
    setLightState(LIGHTS[0].id)
    setDepthState(DEPTH.start)
    setOff([])
    setPaused(stillByDevice)
    setAnnouncement('A página voltou à cena do começo.')
  }, [stillByDevice])

  const pristine =
    material === MATERIALS[1].id &&
    light === LIGHTS[0].id &&
    depth === DEPTH.start &&
    off.length === 0 &&
    paused === stillByDevice

  return {
    material,
    light,
    depth,
    off,
    paused,
    stillByDevice,
    noWebGL,
    setNoWebGL,
    settings,
    pristine,
    announcement,
    stats,
    anchorRef,
    stageRef,
    onDegrade,
    setMaterial,
    setLight,
    setDepth,
    togglePiece,
    togglePause,
    reset,
  }
}
