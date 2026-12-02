import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { INDICATORS, WAITS, recommended } from './data.js'

/*
 * O estado do laboratório: quanto a página demora, qual indicador ela usa,
 * os quatro cuidados e o carregamento em andamento.
 *
 * Um carregamento ("run") sabe tudo de antemão: quando começa, quando o
 * indicador aparece (ou se nem chega a aparecer) e quando termina. As peças
 * que se mexem durante a espera (a barra, a porcentagem, o ponteiro da régua)
 * leem esse plano com o relógio de useClock.
 *
 * No elemento raiz ficam:
 *   data-ld-busy    presente enquanto a página carrega
 *   data-ld-show    o indicador que está à vista (giro, topo, porcento)
 *   data-ld-finish  presente no meio segundo em que o indicador se despede
 *   data-ld-block   tudo | parte  (o que fica travado durante a espera)
 *   data-ld-label   on | off      (o indicador diz o que está fazendo)
 * O theme.css desenha a espera a partir deles, menu incluído.
 */

const DELAY = 300 // a espera antes de o indicador aparecer
const MIN_SHOWN = 500 // o tempo mínimo na tela depois de aparecer
const FAREWELL = 450 // a barra completa e some

export function useLoading() {
  const [wait, setWait] = useState('media')
  const [indicator, setIndicator] = useState('auto')
  const [cares, setCares] = useState({ atraso: true, minimo: true, texto: true, parte: true })
  const [run, setRun] = useState(null) // o carregamento em andamento
  const [visible, setVisible] = useState(false)
  const [finishing, setFinishing] = useState(false)
  const [result, setResult] = useState(null) // como foi o último
  const [announcement, setAnnouncement] = useState('')
  const timers = useRef([])
  const caresRef = useRef(cares)
  caresRef.current = cares

  const clear = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  useEffect(() => clear, [])

  /** Carrega a página. Sem argumentos, usa a espera e o indicador escolhidos. */
  const load = useCallback(
    (opts = {}) => {
      clear()
      const ms = opts.ms ?? WAITS.find((w) => w.id === (opts.wait ?? wait)).ms
      const chosen = opts.indicator ?? indicator
      const ind = chosen === 'auto' ? recommended(ms) : chosen
      const c = caresRef.current
      const from = ind === 'nada' ? null : c.atraso ? DELAY : 0
      const shown = from != null && from < ms
      const end = shown && c.minimo ? Math.max(ms, from + MIN_SHOWN) : ms
      const plan = { key: Date.now(), ms, ind, from: shown ? from : null, end, start: performance.now() }

      setRun(plan)
      setVisible(false)
      setFinishing(false)
      setAnnouncement(ind === 'nada' ? '' : 'Carregando a página.')

      if (shown) timers.current.push(setTimeout(() => setVisible(true), from))
      timers.current.push(
        setTimeout(() => {
          setFinishing(true)
          setResult({ ms, ind, shownFor: shown ? end - from : 0, end })
          setAnnouncement('A página chegou.')
          timers.current.push(
            setTimeout(() => {
              setRun(null)
              setVisible(false)
              setFinishing(false)
            }, FAREWELL),
          )
        }, end),
      )
    },
    [wait, indicator],
  )

  const chooseWait = useCallback((id) => {
    setWait(id)
    setResult(null)
  }, [])

  const chooseIndicator = useCallback((id) => {
    setIndicator(id)
    setResult(null)
  }, [])

  const toggleCare = useCallback((id) => {
    setCares((c) => {
      const next = { ...c, [id]: !c[id] }
      caresRef.current = next
      return next
    })
    setResult(null)
  }, [])

  /* Escolhe a espera e o indicador e já carrega. */
  const loadWith = useCallback(
    ({ wait: w, ms, indicator: ind = 'auto' }) => {
      if (w) setWait(w)
      setIndicator(ind)
      load({ wait: w, ms, indicator: ind })
    },
    [load],
  )

  const reset = useCallback(() => {
    clear()
    setWait('media')
    setIndicator('auto')
    const fresh = { atraso: true, minimo: true, texto: true, parte: true }
    caresRef.current = fresh
    setCares(fresh)
    setRun(null)
    setVisible(false)
    setFinishing(false)
    setResult(null)
    setAnnouncement('O laboratório voltou ao começo.')
  }, [])

  const busy = run != null && !finishing

  useLayoutEffect(() => {
    const root = document.documentElement.dataset
    if (busy) root.ldBusy = ''
    else delete root.ldBusy
    if (run && (visible || finishing) && run.from != null) root.ldShow = run.ind
    else delete root.ldShow
    if (finishing) root.ldFinish = ''
    else delete root.ldFinish
    root.ldBlock = cares.parte ? 'parte' : 'tudo'
    root.ldLabel = cares.texto ? 'on' : 'off'
  }, [busy, run, visible, finishing, cares])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      const root = document.documentElement.dataset
      delete root.ldBusy
      delete root.ldShow
      delete root.ldFinish
      delete root.ldBlock
      delete root.ldLabel
    },
    [],
  )

  const pristine =
    wait === 'media' && indicator === 'auto' && Object.values(cares).every(Boolean) && !run && !result

  const ms = WAITS.find((w) => w.id === wait).ms
  const resolved = indicator === 'auto' ? recommended(ms) : indicator

  return {
    wait,
    indicator,
    resolved,
    cares,
    run,
    visible,
    finishing,
    busy,
    result,
    pristine,
    announcement,
    indicatorName: (id) => INDICATORS.find((i) => i.id === id)?.name,
    load,
    loadWith,
    chooseWait,
    chooseIndicator,
    toggleCare,
    reset,
  }
}

/** Um relógio que anda a cada 50 ms enquanto "active" for verdadeiro. */
export function useClock(active) {
  const [now, setNow] = useState(() => performance.now())
  useEffect(() => {
    if (!active) return
    setNow(performance.now())
    const id = setInterval(() => setNow(performance.now()), 50)
    return () => clearInterval(id)
  }, [active])
  return now
}

/**
 * Quanto a barra mostra, de 0 a 1.
 * Porcentagem: a conta exata. Barra contínua: corre rápido no começo e vai
 * freando perto dos 90%, porque não sabe quanto falta; completa no fim.
 */
export function progressOf(run, now, finishing) {
  if (!run) return 0
  if (finishing) return 1
  const t = Math.max(0, now - run.start)
  if (run.ind === 'porcento') return Math.min(1, t / run.end)
  return 0.9 * (1 - Math.exp(-t / 1600))
}
