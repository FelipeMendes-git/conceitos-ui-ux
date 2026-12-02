import { useCallback, useEffect, useLayoutEffect, useState, useSyncExternalStore } from 'react'
import { EFFECTS, STRENGTH } from './data.js'
import { EFFECT_INDEX, pulse, redrawAll, setSettings, statsStore } from './engine.js'

/*
 * O estado do laboratório: o efeito, a força e se as fotos estão paradas.
 *
 * O efeito fica escrito no elemento raiz (data-id-effect) para o theme.css
 * trocar a cor de destaque da página e do menu junto com as fotos. O resto
 * vai para o motor (engine.js), que serve todas as fotos de uma vez.
 *
 * Quem pediu menos movimento no aparelho começa com as fotos paradas.
 */

const prefersStill = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useLiveStats() {
  return useSyncExternalStore(statsStore.subscribe, statsStore.get, statsStore.get)
}

export function useDistort() {
  const [effect, setEffectState] = useState(EFFECTS[0].id)
  const [strength, setStrengthState] = useState(STRENGTH.start)
  const [stillByDevice] = useState(prefersStill)
  const [paused, setPaused] = useState(stillByDevice)
  const [announcement, setAnnouncement] = useState('')

  useLayoutEffect(() => {
    document.documentElement.dataset.idEffect = effect
  }, [effect])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(() => () => delete document.documentElement.dataset.idEffect, [])

  useEffect(() => {
    setSettings({ mode: EFFECT_INDEX[effect], amount: strength / 100, paused })
    if (paused) requestAnimationFrame(redrawAll)
  }, [effect, strength, paused])

  const setEffect = useCallback((id) => {
    const e = EFFECTS.find((x) => x.id === id)
    setEffectState(id)
    setAnnouncement(`${e.name}: todas as fotos da página agora ${e.caption}.`)
  }, [])

  const setStrength = useCallback((v) => setStrengthState(Number(v)), [])

  const togglePause = useCallback(() => {
    setPaused((p) => {
      setAnnouncement(p ? 'As fotos voltaram a se mexer.' : 'As fotos pararam. Nenhuma se distorce agora.')
      return !p
    })
  }, [])

  const reset = useCallback(() => {
    setEffectState(EFFECTS[0].id)
    setStrengthState(STRENGTH.start)
    setPaused(stillByDevice)
    setAnnouncement('O laboratório voltou ao começo.')
    pulse()
  }, [stillByDevice])

  const pristine = effect === EFFECTS[0].id && strength === STRENGTH.start && paused === stillByDevice

  return {
    effect,
    setEffect,
    strength,
    setStrength,
    paused,
    togglePause,
    stillByDevice,
    reset,
    pristine,
    announcement,
  }
}
