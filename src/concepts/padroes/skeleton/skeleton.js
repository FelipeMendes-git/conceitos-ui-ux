import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { MOTIONS, PARTS, PIECES, WAITS } from './data.js'

/*
 * O estado do laboratório: com ou sem esqueleto, quanto a página demora,
 * como o esqueleto se mexe, as peças desligadas e quais partes já chegaram.
 *
 * As escolhas ficam escritas no elemento raiz (data-sk-mode, data-sk-motion,
 * data-sk-off, data-sk-busy); cada parte da página diz se já chegou com
 * data-sk="wait" ou "ok". O theme.css desenha o esqueleto a partir daí.
 */
export function useSkeleton() {
  const [mode, setModeState] = useState('com')
  const [wait, setWaitState] = useState('normal')
  const [motion, setMotionState] = useState(MOTIONS[0].id)
  const [off, setOff] = useState([])
  const [arrived, setArrived] = useState(0) // quantas partes já chegaram, de cima para baixo
  const [cycle, setCycle] = useState(0) // cada recarga é um ciclo novo
  const [announcement, setAnnouncement] = useState('')
  const timers = useRef([])
  const stateRef = useRef({ wait, off })
  stateRef.current = { wait, off }

  // A cada recarga: tudo volta a esperar e as partes chegam no tempo certo.
  useEffect(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setArrived(0)
    const { wait: w, off: o } = stateRef.current
    const ms = WAITS.find((x) => x.id === w).ms
    if (ms == null) return
    const inParts = !o.includes('partes')
    for (let i = 0; i < PARTS; i++) {
      const at = inParts ? ms * (0.4 + (0.6 * i) / (PARTS - 1)) : ms
      timers.current.push(
        setTimeout(() => {
          setArrived((n) => Math.max(n, i + 1))
          if (i === PARTS - 1) setAnnouncement('A página chegou.')
        }, at),
      )
    }
    return () => timers.current.forEach(clearTimeout)
  }, [cycle])

  const busy = arrived < PARTS

  useLayoutEffect(() => {
    const root = document.documentElement.dataset
    root.skMode = mode
    root.skMotion = motion
    if (off.length) root.skOff = off.join(' ')
    else delete root.skOff
    if (busy) root.skBusy = ''
    else delete root.skBusy
  }, [mode, motion, off, busy])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement.dataset
      delete root.skMode
      delete root.skMotion
      delete root.skOff
      delete root.skBusy
    },
    [],
  )

  const reload = useCallback((note = 'Carregando a página de novo.') => {
    setCycle((c) => c + 1)
    setAnnouncement(note)
  }, [])

  const setMode = useCallback(
    (m) => {
      setModeState(m)
      reload(m === 'com' ? 'Com esqueleto. Carregando de novo.' : 'Sem esqueleto: a página fica em branco até chegar.')
    },
    [reload],
  )

  const setWait = useCallback(
    (id) => {
      setWaitState(id)
      stateRef.current = { ...stateRef.current, wait: id }
      const w = WAITS.find((x) => x.id === id)
      reload(id === 'parada' ? 'A página para no esqueleto.' : `Espera ${w.name.toLowerCase()}, ${w.caption}.`)
    },
    [reload],
  )

  const setMotion = useCallback((id) => {
    setMotionState(id)
    setAnnouncement(`Movimento: ${MOTIONS.find((m) => m.id === id).name}.`)
  }, [])

  const togglePiece = useCallback(
    (id) => {
      const piece = PIECES.find((p) => p.id === id)
      const wasOff = off.includes(id)
      const next = wasOff ? off.filter((x) => x !== id) : [...off, id]
      setOff(next)
      stateRef.current = { ...stateRef.current, off: next }
      // Recarrega para a mudança aparecer na hora.
      reload(wasOff ? `${piece.name}: ligada de novo.` : `${piece.name}: desligada. ${piece.off}`)
    },
    [off, reload],
  )

  const setAll = useCallback(
    (on) => {
      const next = on ? [] : PIECES.map((p) => p.id)
      setOff(next)
      stateRef.current = { ...stateRef.current, off: next }
      reload(on ? 'As seis peças ligadas.' : 'As seis peças desligadas: um esqueleto mal feito.')
    },
    [reload],
  )

  const reset = useCallback(() => {
    setModeState('com')
    setWaitState('normal')
    setMotionState(MOTIONS[0].id)
    setOff([])
    stateRef.current = { wait: 'normal', off: [] }
    reload('A página voltou ao começo.')
  }, [reload])

  const pristine = mode === 'com' && wait === 'normal' && motion === MOTIONS[0].id && !off.length

  /** "wait" ou "ok" para a parte i (0 é a abertura). */
  const part = useCallback((i) => (i < arrived ? 'ok' : 'wait'), [arrived])

  return {
    mode,
    wait,
    motion,
    off,
    arrived,
    busy,
    pristine,
    announcement,
    part,
    reload,
    setMode,
    setWait,
    setMotion,
    togglePiece,
    setAll,
    reset,
  }
}
