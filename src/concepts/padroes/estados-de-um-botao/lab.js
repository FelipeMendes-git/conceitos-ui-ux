import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { STATES } from './data.js'

/*
 * O estado do laboratório.
 *
 *   force  'vivos' (cada botão reage a você) ou um dos nove estados, que
 *          todos os botões da página mostram ao mesmo tempo, menu incluído
 *   mode   'com' ou 'sem' estados: sem, nenhum botão muda, nem no clique
 *
 * As escolhas ficam escritas no elemento raiz (data-bt-force, data-bt-mode);
 * o theme.css desenha os estados a partir delas.
 */
export function useButtonLab() {
  const [force, setForceState] = useState('vivos')
  const [mode, setModeState] = useState('com')
  const [announcement, setAnnouncement] = useState('')

  useLayoutEffect(() => {
    const root = document.documentElement.dataset
    if (force === 'vivos') delete root.btForce
    else root.btForce = force
    root.btMode = mode
  }, [force, mode])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement.dataset
      delete root.btForce
      delete root.btMode
    },
    [],
  )

  const setForce = useCallback((id) => {
    setForceState(id)
    setModeState('com')
    if (id === 'vivos') setAnnouncement('Botões vivos: cada um reage a você.')
    else setAnnouncement(`Botões da página em: ${STATES.find((s) => s.id === id).name}. Os exemplos mantêm os seus estados.`)
  }, [])

  const setMode = useCallback((m) => {
    setModeState(m)
    setForceState('vivos')
    setAnnouncement(
      m === 'sem'
        ? 'Sem estados: nenhum botão da página muda, nem quando você clica.'
        : 'Com estados: os botões voltam a responder.',
    )
  }, [])

  const reset = useCallback(() => {
    setForceState('vivos')
    setModeState('com')
    setAnnouncement('O laboratório voltou ao começo.')
  }, [])

  return {
    force,
    mode,
    silent: mode === 'sem',
    forced: force !== 'vivos',
    pristine: force === 'vivos' && mode === 'com',
    announcement,
    announce: setAnnouncement,
    setForce,
    setMode,
    reset,
  }
}

/*
 * Uma ação de verdade num botão: carregando por um tempo e depois concluído
 * (ou erro), voltando ao normal sozinho. Cliques no meio do caminho são
 * ignorados, como num site bem feito. Sem estados, nada muda: só a conta dos
 * cliques sobe.
 */
export function useAction({ lab, wait = 1400, hold = 2200, outcome = () => 'done' }) {
  const [phase, setPhase] = useState('idle') // idle | loading | done | error
  const [ignored, setIgnored] = useState(0)
  const [silentClicks, setSilentClicks] = useState(0)
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  // Trocar o modo começa do zero.
  useEffect(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setPhase('idle')
    setIgnored(0)
    setSilentClicks(0)
  }, [lab.mode])

  const run = useCallback(() => {
    if (lab.silent) {
      setSilentClicks((n) => n + 1)
      return
    }
    if (phase === 'loading') {
      setIgnored((n) => n + 1)
      return
    }
    timers.current.forEach(clearTimeout)
    setIgnored(0)
    setPhase('loading')
    timers.current = [
      setTimeout(() => {
        setPhase(outcome())
        timers.current.push(setTimeout(() => setPhase('idle'), hold))
      }, wait),
    ]
  }, [lab.silent, phase, wait, hold, outcome])

  return { phase, run, ignored, silentClicks, state: phase === 'idle' ? undefined : phase }
}
