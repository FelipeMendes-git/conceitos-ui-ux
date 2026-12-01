import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'
import { AMOUNT, MODES, OFF_AT_START, PALETTES, PIECES, SPEED } from './data.js'

/*
 * O estado do laboratório: o movimento, a paleta, a quantidade, a
 * velocidade, as peças desligadas e se a cena está parada.
 *
 * A paleta fica escrita no elemento raiz (data-pt-palette) para o theme.css
 * vestir a página e o menu. O resto vai para os dois motores (engine.js) pelo
 * objeto "settings".
 *
 * Quem pediu menos movimento no aparelho começa com a cena parada.
 */

const prefersStill = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Uma caixinha para os números ao vivo (partículas e quadros por segundo):
   só quem mostra os números redesenha a cada segundo, não a página toda. */
function createStatsStore() {
  let value = { count: 0, fps: 0 }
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

export function useParticles() {
  const [mode, setModeState] = useState(MODES[0].id)
  const [palette, setPaletteState] = useState(PALETTES[0].id)
  const [amount, setAmountState] = useState(AMOUNT.start)
  const [speed, setSpeedState] = useState(SPEED.start)
  const [off, setOff] = useState(OFF_AT_START)
  const [stillByDevice] = useState(prefersStill)
  const [paused, setPaused] = useState(stillByDevice)
  const [announcement, setAnnouncement] = useState('')
  const [stats] = useState(createStatsStore)
  const fieldRef = useRef(null)

  useLayoutEffect(() => {
    document.documentElement.dataset.ptPalette = palette
  }, [palette])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(() => () => delete document.documentElement.dataset.ptPalette, [])

  const settings = useMemo(
    () => ({ mode, amount, speed, off, palette: PALETTES.find((p) => p.id === palette) }),
    [mode, amount, speed, off, palette],
  )

  const setMode = useCallback((id) => {
    const m = MODES.find((x) => x.id === id)
    setModeState(id)
    setAnnouncement(`${m.name}: as partículas ${m.caption}.`)
  }, [])

  const setPalette = useCallback((id) => {
    setPaletteState(id)
    setAnnouncement(`Paleta ${PALETTES.find((p) => p.id === id).name}.`)
  }, [])

  const setAmount = useCallback((v) => setAmountState(Number(v)), [])
  const setSpeed = useCallback((v) => setSpeedState(Number(v)), [])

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
    setAnnouncement(paused ? 'As partículas voltaram a se mexer.' : 'As partículas pararam. Esta é a versão parada.')
  }, [paused])

  /* Confete saindo do botão. Com a cena parada, vira só uma frase. */
  const celebrate = useCallback(
    (event) => {
      if (paused || !fieldRef.current) {
        setAnnouncement('Com a cena parada, a comemoração fica só nesta frase: deu certo!')
        return false
      }
      const r = event.currentTarget.getBoundingClientRect()
      fieldRef.current.burst(r.left + r.width / 2, r.top + r.height / 2)
      setAnnouncement('Confete! Deu certo.')
      return true
    },
    [paused],
  )

  const onDegrade = useCallback((count) => {
    setAnnouncement(`O aparelho não acompanhou. A página baixou para ${count} partículas.`)
  }, [])

  const reset = useCallback(() => {
    setModeState(MODES[0].id)
    setPaletteState(PALETTES[0].id)
    setAmountState(AMOUNT.start)
    setSpeedState(SPEED.start)
    setOff(OFF_AT_START)
    setPaused(stillByDevice)
    setAnnouncement('A página voltou à cena do começo.')
  }, [stillByDevice])

  const pristine =
    mode === MODES[0].id &&
    palette === PALETTES[0].id &&
    amount === AMOUNT.start &&
    speed === SPEED.start &&
    off.join() === OFF_AT_START.join() &&
    paused === stillByDevice

  return {
    mode,
    palette,
    amount,
    speed,
    off,
    paused,
    stillByDevice,
    settings,
    pristine,
    announcement,
    stats,
    fieldRef,
    onDegrade,
    setMode,
    setPalette,
    setAmount,
    setSpeed,
    togglePiece,
    togglePause,
    celebrate,
    reset,
  }
}
