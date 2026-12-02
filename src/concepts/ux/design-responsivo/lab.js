import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ARRANGEMENTS, PRESETS, SQUEEZE_LAYOUT } from './data.js'

/*
 * O laboratório: a largura da folha.
 *
 * Há sempre duas larguras. A "da folha" é a que a pessoa escolhe; a "da
 * arrumação" é aquela para a qual o conteúdo se organiza.
 *
 *   Se adapta    as duas são iguais: a folha estreita e tudo muda de lugar.
 *   Só encolhe   a arrumação fica parada em 1200 px e é reduzida para caber.
 *
 * Quando a folha pedida não cabe na mesa (monitor num notebook, ou qualquer
 * coisa num celular de verdade), ela aparece inteira, em escala.
 */

const MIN = 280
const MAX_AUTO = 1440
const VARS = ['--dr-shown', '--dr-layout', '--dr-scale', '--dr-wdth']

const arrangementFor = (layout) => ARRANGEMENTS.find((a) => layout < a.below)

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function useSheet() {
  const deskRef = useRef(null)
  const place = useRef(null)
  const frame = useRef(0)
  const [room, setRoom] = useState(0) // quanto cabe na mesa
  const [chosen, setChosen] = useState(null) // null: a folha ocupa a mesa
  const [freehand, setFreehand] = useState(false) // puxada à mão, não escolhida
  const [mode, setMode] = useState('adapta')
  const [moving, setMoving] = useState(false)
  const [titleSize, setTitleSize] = useState(0)
  const [announcement, setAnnouncement] = useState('')

  const width = Math.round(chosen ?? Math.min(room, MAX_AUTO))
  const squeezed = mode === 'encolhe'
  const layout = squeezed ? Math.max(SQUEEZE_LAYOUT, width) : width
  const shown = Math.min(width, room)
  const scale = layout ? shown / layout : 1
  const arrangement = arrangementFor(layout)
  const device = arrangementFor(width)

  let menu = 'aberto'
  if (squeezed && scale < 0.75) menu = 'miniatura'
  else if (!squeezed && chosen && device.compact) menu = 'recolhido'

  useLayoutEffect(() => {
    const desk = deskRef.current
    const measure = () => {
      const style = getComputedStyle(desk)
      setRoom(Math.floor(desk.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(desk)
    return () => observer.disconnect()
  }, [])

  /* A altura da página muda muito com a largura. Antes de cada mudança
     guardamos o ponto que a pessoa está lendo, para voltar a ele. */
  const holdPlace = useCallback(() => {
    place.current = null
    if (window.scrollY < 60) return
    const line = window.innerHeight * 0.3
    const block = [...deskRef.current.querySelectorAll('article > *')].find((el) => {
      const box = el.getBoundingClientRect()
      return box.top <= line && box.bottom > line
    })
    if (!block) return
    const box = block.getBoundingClientRect()
    place.current = { block, line, part: (line - box.top) / box.height }
  }, [])

  useLayoutEffect(() => {
    if (!room) return
    const root = document.documentElement
    root.style.setProperty('--dr-shown', `${shown}px`)
    root.style.setProperty('--dr-layout', `${layout}px`)
    root.style.setProperty('--dr-scale', scale)
    // De 75% (celular) a 125% (monitor): a letra acompanha a folha.
    const stretch = 75 + 50 * Math.min(1, Math.max(0, (layout - 360) / 1000))
    root.style.setProperty('--dr-wdth', `${stretch.toFixed(1)}%`)
    // Durante o movimento o menu espera: se ele se recolhesse no meio, a mesa
    // andaria debaixo do dedo.
    if (!moving) root.dataset.drMenu = menu

    const kept = place.current
    if (kept) {
      const box = kept.block.getBoundingClientRect()
      window.scrollBy({ top: box.top + box.height * kept.part - kept.line, behavior: 'instant' })
    }
  }, [room, shown, layout, scale, menu, moving])

  // Parou de mexer: o ponto guardado perde a validade, para não puxar a rolagem
  // de volta quando a janela mudar de tamanho mais tarde.
  useEffect(() => {
    if (moving) return undefined
    const id = setTimeout(() => {
      place.current = null
    }, 500)
    return () => clearTimeout(id)
  }, [moving, chosen, mode])

  // Uma folha puxada à mão nunca passa da mesa. Sem isto, ao alargar, o menu
  // reabria, a mesa diminuía e a folha aparecia em escala sem ninguém pedir.
  useEffect(() => {
    if (freehand && !moving && chosen > room) setChosen(room)
  }, [freehand, moving, chosen, room])

  // O tamanho do título como se vê, já com a redução da folha. Lido no quadro
  // seguinte, quando a nova largura já valeu.
  useEffect(() => {
    if (!room) return undefined
    const id = requestAnimationFrame(() => {
      const title = deskRef.current.querySelector('h1')
      setTitleSize(Math.round(parseFloat(getComputedStyle(title).fontSize) * scale))
    })
    return () => cancelAnimationFrame(id)
  }, [room, layout, scale])

  // Ao sair da tela, as outras não herdam nada disto.
  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current)
      const root = document.documentElement
      VARS.forEach((name) => root.style.removeProperty(name))
      delete root.dataset.drMenu
    },
    [],
  )

  /* Leva a folha até uma largura passando pelas do meio: é no caminho que se
     vê cada peça trocar de lugar. */
  const travel = useCallback(
    (target) => {
      cancelAnimationFrame(frame.current)
      setFreehand(false)
      holdPlace()
      if (reducedMotion()) {
        setChosen(target)
        return
      }
      const from = Math.min(width, room)
      const start = performance.now()
      setMoving(true)
      const step = (now) => {
        const t = Math.min(1, Math.max(0, (now - start) / 650))
        const eased = t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2
        setChosen(from + (target - from) * eased)
        if (t < 1) frame.current = requestAnimationFrame(step)
        else setMoving(false)
      }
      frame.current = requestAnimationFrame(step)
    },
    [holdPlace, room, width],
  )

  // Num celular de verdade, a folha de celular é a própria tela, em tamanho
  // natural; as outras aparecem em miniatura.
  const presetWidth = useCallback(
    (preset) => (preset.id === 'celular' ? Math.min(preset.width, room) : preset.width),
    [room],
  )

  const choosePreset = useCallback(
    (id) => {
      const preset = PRESETS.find((p) => p.id === id)
      travel(presetWidth(preset))
      setAnnouncement(`Folha de ${preset.name}, ${presetWidth(preset)} px.`)
    },
    [presetWidth, travel],
  )

  const chooseMode = useCallback(
    (next) => {
      if (next === mode) return
      holdPlace()
      setMode(next)
      // Numa folha larga os dois jeitos quase empatam. Vamos direto para onde
      // a diferença aparece.
      const jump = next === 'encolhe' && width > 800
      if (jump) travel(presetWidth(PRESETS[0]))
      setAnnouncement(
        next === 'encolhe'
          ? `Só encolhe: a página de computador, reduzida${jump ? ' numa folha de celular' : ''}.`
          : 'Se adapta: a página se rearruma para a largura da folha.',
      )
    },
    [holdPlace, mode, presetWidth, travel, width],
  )

  // Arrastar e teclado param no que cabe na mesa.
  const resizeTo = useCallback(
    (value) => {
      setFreehand(true)
      setChosen(Math.max(Math.min(MIN, room), Math.min(room, value)))
    },
    [room],
  )

  const stop = useCallback(() => cancelAnimationFrame(frame.current), [])

  return {
    deskRef,
    min: MIN,
    room,
    width,
    shown,
    scale,
    mode,
    squeezed,
    arrangement,
    device,
    menu,
    titleSize,
    announcement,
    presetWidth,
    choosePreset,
    chooseMode,
    resizeTo,
    holdPlace,
    setMoving,
    stop,
  }
}
